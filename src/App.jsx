import { useEffect, useState } from 'react';
import { useLanyard } from './hooks/useLanyard.js';
import Experience from './components/Experience.jsx';
import Portfolio from './components/Portfolio.jsx';

export default function App({ browserState }) {
  const discord = useLanyard();
  const [lidOpen, setLidOpen] = useState(false);
  const [pcOn, setPcOn] = useState(false);
  const [booting, setBooting] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLidOpen(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const powerOn = () => {
    if (pcOn || booting) return;
    setBooting(true);
    window.setTimeout(() => {
      setPcOn(true);
      setBooting(false);
    }, 850);
  };

  const powerOff = () => {
    setPcOn(false);
    setBooting(false);
    setLidOpen(true);
  };

  return (
    <main className="app-shell">
      <Experience
        lidOpen={lidOpen}
        pcOn={pcOn || booting}
        booting={booting}
        onPower={powerOn}
        onToggleLid={() => setLidOpen(value => !value)}
        discord={discord}
      />
      {pcOn && <Portfolio discord={discord} onPowerOff={powerOff} />}
      {booting && <div className="boot-flash" aria-hidden="true" />}
      {!pcOn && (
        <button className="lid-control" onClick={() => setLidOpen(value => !value)} aria-label={lidOpen ? 'Close laptop' : 'Open laptop'}>
          {lidOpen ? 'close lid' : 'open lid'}
        </button>
      )}
    </main>
  );
}
