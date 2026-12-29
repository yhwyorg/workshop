import { useEffect, useState } from 'react';
import { checkReading, supported, useOnline } from '../lib/offline';

export default function Offline() {
  const online = useOnline();
  const [state, setState] = useState<'checking' | 'ready' | 'failed'>('checking');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!supported) return;
    let live = true;
    setState('checking');
    checkReading(attempt > 0).catch(() => false).then(ok => {
      if (live) setState(ok ? 'ready' : 'failed');
    });
    return () => { live = false; };
  }, [attempt]);

  if (!supported) return <p className="menu-note">Offline reading is unavailable in this browser.</p>;
  return (
    <>
      <p className="menu-note" aria-live="polite">
        {state === 'checking' ? 'Preparing offline reading…' : state === 'ready' ? (
          <><strong>Ready offline</strong><br />All 66 books and cross-references. Back up your studies separately.</>
        ) : (
          <><strong>Offline copy incomplete</strong><br />Connect to the internet and check available storage, then try again.</>
        )}
      </p>
      {state === 'failed' && <button type="button" disabled={!online} onClick={() => setAttempt(n => n + 1)}>Try again</button>}
    </>
  );
}
