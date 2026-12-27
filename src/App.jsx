import { lazy, Suspense, useEffect, useState } from 'react';
import { useLanyard } from './hooks/useLanyard.js';

const Experience = lazy(() => import('./components/Experience.jsx'));

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

function LaptopFallback({ lidOpen, pcOn, onPower }) {
  return (
    <div className="laptop-fallback">
      <div className={'fallback-machine ' + (lidOpen ? 'is-open' : '')}>
        <div className="fallback-lid">
          <div className="fallback-screen">
            {pcOn ? <div className="fallback-screen-copy"><b>Nyxieepieee</b><span>Meowmeow</span></div> : <button onClick={onPower}>Power on</button>}
          </div>
        </div>
        <div className="fallback-base"><div className="fallback-keys" /><div className="fallback-trackpad" /></div>
      </div>
    </div>
  );
}

export default function App({ browserState }) {
  const discord = useLanyard();
  const [lidOpen, setLidOpen] = useState(false);
  const [pcOn, setPcOn] = useState(true);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setWebgl(webglAvailable());
    const timer = window.setTimeout(() => setLidOpen(true), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="app-shell laptop-only">
      <div className="laptop-stage">
        {webgl ? (
          <Suspense fallback={<div className="laptop-loading" />}>
            <Experience lidOpen={lidOpen} pcOn={pcOn} onPower={() => setPcOn(value => !value)} discord={discord} browserState={browserState} />
          </Suspense>
        ) : (
          <LaptopFallback lidOpen={lidOpen} pcOn={pcOn} onPower={() => setPcOn(value => !value)} />
        )}
      </div>
      <button className="laptop-toggle" onClick={() => setLidOpen(value => !value)}>{lidOpen ? 'Close laptop' : 'Open laptop'}</button>
    </main>
  );
}
