import { useEffect, useState } from 'react';
import { useLanyard } from './hooks/useLanyard.js';
import Experience from './components/Experience.jsx';

export default function App({ browserState }) {
  const discord = useLanyard();
  const [lidOpen, setLidOpen] = useState(false);
  const [pcOn, setPcOn] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLidOpen(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="app-shell">
      <Experience
        lidOpen={lidOpen}
        pcOn={pcOn}
        onPower={() => setPcOn(value => !value)}
        onToggleLid={() => setLidOpen(value => !value)}
        discord={discord}
        browserState={browserState}
      />
      <button className="lid-control" onClick={() => setLidOpen(value => !value)} aria-label={lidOpen ? 'Close laptop' : 'Open laptop'}>
        {lidOpen ? 'close' : 'open'}
      </button>
    </main>
  );
}
