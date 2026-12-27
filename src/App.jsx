import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Lightbulb, Monitor, Power, RotateCcw, Mouse, Keyboard, CircleHelp } from 'lucide-react';
import { useLanyard } from './hooks/useLanyard.js';
import { playChirp } from './lib/sound.js';

const Experience = lazy(() => import('./components/Experience.jsx'));

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function FallbackDesk({ pcOn, onPower, lampOn, onLamp, discord, focusMode, onFocusMode }) {
  return (
    <main className="fallback-scene">
      <div className="fallback-room">
        <div className="fallback-wall-panels" />
        <div className="fallback-shelf">
          <div className="fallback-laptop">
            <div className="fallback-screen">
              {pcOn ? <div className="fallback-os"><span>n.</span><h1>Nyxieepieee</h1><p>Meowmeow</p><button onClick={() => onFocusMode(true)}>Open desktop</button></div> : <button onClick={onPower}>Power on</button>}
            </div>
            <div className="fallback-base" />
          </div>
          <div className="fallback-racket"><i /><span /></div>
          <div className="fallback-plush yellow" />
          <div className="fallback-plush penguin" />
        </div>
        <div className="fallback-floor" />
        <div className="fallback-meta"><span>Nyxieepieee · Meowmeow</span><span>{discord.username || 'Discord'}</span></div>
      </div>
      <div className="fallback-controls">
        <button onClick={onPower}><Power size={15} /> {pcOn ? 'Power off' : 'Power on'}</button>
        <button onClick={onLamp}><Lightbulb size={15} /> {lampOn ? 'Lamp off' : 'Lamp on'}</button>
        {pcOn && <button onClick={() => onFocusMode(!focusMode)}><Monitor size={15} /> {focusMode ? 'Back to room' : 'Open laptop'}</button>}
      </div>
    </main>
  );
}

export default function App({ browserState }) {
  const discord = useLanyard();
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [pcOn, setPcOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [orbOn, setOrbOn] = useState(true);
  const [lampHue, setLampHue] = useState(276);
  const [mascotLine, setMascotLine] = useState(null);
  const [visible, setVisible] = useState(!document.hidden);
  const [webgl, setWebgl] = useState(true);
  const [focusMode, setFocusMode] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [cameraReset, setCameraReset] = useState(0);
  const [quality, setQuality] = useState('auto');
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  useEffect(() => {
    setWebgl(webglAvailable());
    const visibility = () => setVisible(!document.hidden);
    const resize = () => setIsMobile(window.matchMedia('(max-width: 760px)').matches);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    if (!lampOn || reducedMotion) return;
    const timer = window.setInterval(() => setLampHue(value => (value + 5) % 360), 600);
    return () => window.clearInterval(timer);
  }, [lampOn, reducedMotion]);

  const effectiveQuality = useMemo(() => {
    if (quality !== 'auto') return quality;
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    if (isMobile || memory <= 4 || cores <= 4) return 'low';
    if (memory >= 8 && cores >= 8) return 'high';
    return 'medium';
  }, [quality, isMobile]);

  const showMessage = useCallback((name, line, tone = 0) => {
    setMascotLine({ name, line });
    playChirp(tone);
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => setMascotLine(null), 2400);
  }, []);

  const switchPc = useCallback(() => {
    setPcOn(value => !value);
    setMascotLine(null);
  }, []);

  const switchLamp = useCallback(() => {
    setLampOn(value => !value);
    setLampHue(value => (value + 55) % 360);
  }, []);

  const switchOrb = useCallback(() => {
    setOrbOn(value => !value);
    showMessage('Orb', orbOn ? 'lights out' : 'glow time', 1);
  }, [orbOn, showMessage]);

  const fallback = <FallbackDesk pcOn={pcOn} onPower={switchPc} lampOn={lampOn} onLamp={switchLamp} discord={discord} focusMode={focusMode} onFocusMode={setFocusMode} />;

  return (
    <div className="app-shell">
      <div className="scene-frame">
        {webgl ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={<div className="scene-loading"><div className="loading-mark">n.</div><span>Loading desk</span></div>}>
              <Experience
                pcOn={pcOn}
                onPower={switchPc}
                lampOn={lampOn}
                lampHue={lampHue}
                onLamp={switchLamp}
                orbOn={orbOn}
                onOrb={switchOrb}
                discord={discord}
                browserState={browserState}
                quality={effectiveQuality}
                visible={visible}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                focusMode={focusMode}
                onFocusMode={setFocusMode}
                onMascot={showMessage}
                onMouse={() => showMessage('Mouse', 'click!', 1)}
                onKeyboard={() => showMessage('Keyboard', 'clickety clack', 0)}
                onChair={() => showMessage('Chair', 'wheee', 1)}
                cameraReset={cameraReset}
              />
            </Suspense>
          </SceneBoundary>
        ) : fallback}
      </div>

      <header className="scene-header">
        <a className="brand-mark" href="https://github.com/dontcare-dev" target="_blank" rel="noreferrer" aria-label="GitHub profile">n.</a>
        <div className="brand-copy"><b>Nyxieepieee</b><span>Meowmeow</span></div>
        <span className="header-divider" />
        <span className="presence-inline"><i className={'status-light ' + (discord.status || 'offline')} />{discord.username || 'discord'} <span>{discord.loading ? 'connecting' : discord.status || 'offline'}</span></span>
      </header>

      <div className="scene-controls">
        <button className="scene-control" onClick={() => setFocusMode(value => !value)} aria-label={focusMode ? 'Return to room view' : 'Focus laptop'} title={focusMode ? 'Back to room' : 'Focus laptop'}>
          {focusMode ? <ArrowLeft size={16} /> : <Monitor size={16} />}
          <span>{focusMode ? 'Desk view' : 'Open laptop'}</span>
        </button>
        <span className="control-divider" />
        <button className={'scene-control icon-only ' + (!pcOn ? 'is-off' : '')} onClick={switchPc} aria-label={pcOn ? 'Turn computer off' : 'Turn computer on'} title={pcOn ? 'Power off' : 'Power on'}><Power size={16} /></button>
        <button className={'scene-control icon-only ' + (!lampOn ? 'is-off' : '')} onClick={switchLamp} aria-label={lampOn ? 'Turn rainbow lamp off' : 'Turn rainbow lamp on'} title={lampOn ? 'Lamp off' : 'Lamp on'}><Lightbulb size={16} /></button>
        <button className="scene-control icon-only" onClick={() => setCameraReset(value => value + 1)} aria-label="Reset camera" title="Reset camera"><RotateCcw size={15} /></button>
      </div>

      <div className="scene-footer">
        <span><Mouse size={13} /> drag to look</span>
        <span><Keyboard size={13} /> tap the desk objects</span>
      </div>

      <div className="quality-menu">
        <label htmlFor="quality-select">Quality</label>
        <select id="quality-select" value={quality} onChange={event => setQuality(event.target.value)}>
          <option value="auto">Auto</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
      </div>

      {mascotLine && <div className="mascot-toast"><span>{mascotLine.name}</span>{mascotLine.line}</div>}
      {!pcOn && <button className="screen-off-tip" onClick={switchPc}><Power size={14} /> computer is off · turn on</button>}
    </div>
  );
}
