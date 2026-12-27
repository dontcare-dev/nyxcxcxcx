import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Lightbulb, Power, RotateCcw, MousePointer2 } from 'lucide-react';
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

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.setState({ failed: true });
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function FallbackDesk({ pcOn, setPcOn, lampOn, setLampOn, discord }) {
  return (
    <main className="fallback-scene">
      <div className="fallback-wall">
        <div className="fallback-shelf">
          <div className="fallback-laptop">
            <div className="fallback-screen">
              {pcOn ? <div className="fallback-os"><span>n.</span><h1>Nyxieepieee</h1><p>Meowmeow</p><button onClick={() => setPcOn(false)}>Power off</button></div> : <button onClick={() => setPcOn(true)}>Power on</button>}
            </div>
            <div className="fallback-base" />
          </div>
          <button className={'fallback-orb ' + (lampOn ? 'lit' : '')} onClick={() => setLampOn(value => !value)} aria-label="Toggle lamp" />
          <div className="fallback-plush pika" />
          <div className="fallback-plush penguin" />
        </div>
        <div className="fallback-copy"><span>Nyxieepieee · Meowmeow</span><span>{discord.username || 'Discord presence'}</span></div>
      </div>
      <div className="fallback-controls">
        <button onClick={() => setPcOn(value => !value)}><Power size={16} /> {pcOn ? 'Turn PC off' : 'Turn PC on'}</button>
        <button onClick={() => setLampOn(value => !value)}><Lightbulb size={16} /> {lampOn ? 'Turn lamp off' : 'Turn lamp on'}</button>
      </div>
    </main>
  );
}

export default function App({ browserState }) {
  const discord = useLanyard();
  const [pcOn, setPcOn] = useState(true);
  const [lampOn, setLampOn] = useState(true);
  const [lampHue, setLampHue] = useState(276);
  const [mascotLine, setMascotLine] = useState(null);
  const [visible, setVisible] = useState(!document.hidden);
  const [webgl, setWebgl] = useState(true);
  const [cameraReset, setCameraReset] = useState(0);
  const [quality, setQuality] = useState('auto');
  const [isMobile, setIsMobile] = useState(window.matchMedia('(max-width: 760px)').matches);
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
    const timer = setInterval(() => setLampHue(value => (value + 8) % 360), 850);
    return () => clearInterval(timer);
  }, [lampOn, reducedMotion]);

  const effectiveQuality = useMemo(() => {
    if (quality !== 'auto') return quality;
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    if (isMobile || memory <= 4 || cores <= 4) return 'low';
    if (memory >= 8 && cores >= 8) return 'high';
    return 'medium';
  }, [quality, isMobile]);

  const showMascot = useCallback((name, line, tone) => {
    setMascotLine({ name, line });
    playChirp(tone || 0);
    window.clearTimeout(showMascot.timer);
    showMascot.timer = window.setTimeout(() => setMascotLine(null), 2600);
  }, []);

  const switchPc = useCallback(() => {
    setPcOn(value => !value);
    setMascotLine(null);
  }, []);

  const switchLamp = useCallback(() => {
    setLampOn(value => !value);
    setLampHue(value => (value + 45) % 360);
  }, []);

  const fallback = <FallbackDesk pcOn={pcOn} setPcOn={setPcOn} lampOn={lampOn} setLampOn={setLampOn} discord={discord} />;

  return (
    <div className="app-shell">
      <div className="scene-frame">
        {webgl ? (
          <ErrorBoundary fallback={fallback}>
            <Suspense fallback={<div className="scene-loading"><div className="loading-mark">n.</div><span>Loading desk</span></div>}>
              <Experience
                pcOn={pcOn}
                onPower={switchPc}
                lampOn={lampOn}
                lampHue={lampHue}
                onLamp={switchLamp}
                discord={discord}
                browserState={browserState}
                quality={effectiveQuality}
                visible={visible}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                mascotLine={mascotLine}
                onMascot={showMascot}
                cameraReset={cameraReset}
              />
            </Suspense>
          </ErrorBoundary>
        ) : fallback}
      </div>
      <div className="scene-tools" aria-label="Desk controls">
        <button onClick={switchPc} aria-label={pcOn ? 'Turn PC off' : 'Turn PC on'} title={pcOn ? 'Power off' : 'Power on'}><Power size={15} /></button>
        <button onClick={switchLamp} aria-label={lampOn ? 'Turn lamp off' : 'Turn lamp on'} title={lampOn ? 'Lamp off' : 'Lamp on'}><Lightbulb size={15} /></button>
        <button onClick={() => setCameraReset(value => value + 1)} aria-label="Reset camera" title="Reset view"><RotateCcw size={15} /></button>
        <span className="scene-tools-separator" />
        <span className="scene-tools-label"><MousePointer2 size={13} /> drag to look</span>
      </div>
      <div className="scene-status">
        <span className={'status-light ' + (discord.status || 'offline')} />
        <span>{discord.username || 'Nyxieepieee'}</span><span className="status-divider">/</span>
        <span>{discord.loading ? 'connecting' : discord.status || 'offline'}</span>
      </div>
      {mascotLine && <div className="mascot-toast"><span>{mascotLine.name}</span>{mascotLine.line}</div>}
      <div className="corner-brand"><span>n.</span><span>Meowmeow</span></div>
      <div className="quality-menu">
        <label htmlFor="quality-select">Quality</label>
        <select id="quality-select" value={quality} onChange={event => setQuality(event.target.value)}>
          <option value="auto">Auto</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
      </div>
    </div>
  );
}