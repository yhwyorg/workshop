import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/literata/opsz.css';
import '@fontsource-variable/literata/opsz-italic.css';
import './index.css';
import App from './App.tsx';
import { prepareReading, supported } from './lib/offline';

// The menu checks the actual cache and offers recovery. A rejected install
// should never keep the online reader from starting.
if (supported) void prepareReading().catch(() => {});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
