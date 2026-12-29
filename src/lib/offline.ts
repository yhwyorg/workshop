import { useEffect, useState } from 'react';

export function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    addEventListener('online', update);
    addEventListener('offline', update);
    return () => {
      removeEventListener('online', update);
      removeEventListener('offline', update);
    };
  }, []);
  return online;
}

export const supported = import.meta.env.PROD && 'serviceWorker' in navigator && 'caches' in window;

let installing: Promise<ServiceWorker> | undefined;

async function install(): Promise<ServiceWorker> {
  const registration = await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' });
  // ready alone waits forever if the first install runs out of space or is interrupted.
  const worker = registration.active ?? registration.installing ?? registration.waiting;
  if (!worker) throw new Error('Offline installation failed');
  return new Promise((resolve, reject) => {
    const check = () => {
      if (worker.state === 'activated' || worker.state === 'redundant') {
        worker.removeEventListener('statechange', check);
        if (worker.state === 'activated') resolve(worker);
        else reject(new Error('Offline installation failed'));
      }
    };
    worker.addEventListener('statechange', check);
    check();
  });
}

export function prepareReading() {
  // An offline launch must not wait for a network update check.
  if (navigator.serviceWorker.controller) return Promise.resolve(navigator.serviceWorker.controller);
  installing ??= install().finally(() => { installing = undefined; });
  return installing;
}

export async function checkReading(repair: boolean) {
  const worker = await prepareReading();
  return new Promise<boolean>((resolve) => {
    const channel = new MessageChannel();
    const finish = (ok: boolean) => {
      clearTimeout(timeout);
      channel.port1.close();
      resolve(ok);
    };
    const timeout = setTimeout(() => finish(false), repair ? 90_000 : 5000);
    channel.port1.onmessage = event => finish(event.data === true);
    worker.postMessage(repair ? 'repair' : 'check', [channel.port2]);
  });
}
