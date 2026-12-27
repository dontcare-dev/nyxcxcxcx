import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowUpRight, BatteryCharging, Bluetooth, Check, ChevronDown, Circle,
  Code2, Command, Cpu, ExternalLink, FileText, Folder, Globe, Headphones,
  LayoutGrid, Lightbulb, Mail, Maximize2, Menu, Minus, Monitor, Music2,
  Power, Search, Send, Settings2, Terminal as TerminalIcon, UserRound, Wifi, X
} from 'lucide-react';
import { siDiscord, siGithub, siInstagram } from 'simple-icons';
import { apps, profile, projects, skills } from '../data/portfolio.js';

const iconMap = {
  about: UserRound,
  projects: Folder,
  skills: Code2,
  contact: Mail,
  music: Music2,
  discord: Activity,
  terminal: TerminalIcon,
  system: Cpu
};

function AppIcon({ id, size = 18 }) {
  const Icon = iconMap[id] || Monitor;
  return <Icon size={size} strokeWidth={1.7} />;
}

function BrandIcon({ icon, size = 16 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={icon.path} /></svg>;
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="os-clock">{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>;
}

function SpotifyProgress({ spotify }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (!spotify?.timestamps?.start || !spotify?.timestamps?.end) return null;
  const start = spotify.timestamps.start;
  const end = spotify.timestamps.end;
  const progress = Math.max(0, Math.min(100, ((now - start) / Math.max(1, end - start)) * 100));
  const format = value => {
    const seconds = Math.max(0, Math.floor(value / 1000));
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  };
  return (
    <div className="spotify-progress">
      <div className="spotify-track"><span style={{ width: progress + '%' }} /></div>
      <div className="spotify-time"><span>{format(now - start)}</span><span>{format(end - start)}</span></div>
    </div>
  );
}

function ContributionGraph() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(null);
  useEffect(() => {
    let active = true;
    fetch('https://github-contributions-api.jogruber.de/v4/dontcare-dev?y=last')
      .then(response => {
        if (!response.ok) throw new Error('Contribution data unavailable');
        return response.json();
      })
      .then(payload => {
        if (!active || !Array.isArray(payload.contributions)) return;
        const days = payload.contributions.slice(-91);
        setItems(days);
        setTotal(days.reduce((sum, day) => sum + (day.count || 0), 0));
      })
      .catch(() => {
        if (active) {
          setItems([]);
          setTotal(null);
        }
      });
    return () => { active = false; };
  }, []);
  if (!items.length && total === null) return null;
  return (
    <div className="contribution-block">
      <div className="contribution-heading"><span>GITHUB · LAST 13 WEEKS</span>{total === null ? <span>loading</span> : <b>{total.toLocaleString()} contributions</b>}</div>
      <div className="contribution-grid">
        {items.map(day => <i key={day.date} data-level={Math.min(4, day.level || (day.count ? 1 : 0))} title={day.date + ' · ' + day.count + ' contributions'} />)}
      </div>
    </div>
  );
}

function AboutApp({ discord }) {
  return (
    <div className="about-content">
      <div className="about-heading">
        {discord.avatar ? <img className="profile-image" src={discord.avatar} alt="" /> : <div className="profile-fallback">n.</div>}
        <div><h2>{profile.name}</h2><p>{profile.tagline}</p></div>
      </div>
      <p className="about-copy">{profile.description}</p>
      <div className="about-meta"><span><i />{discord.status || 'offline'}</span><span>github · dontcare-dev</span></div>
      <div className="about-links">
        <a href={profile.github} target="_blank" rel="noreferrer"><BrandIcon icon={siGithub} size={15} /> GitHub <ArrowUpRight size={13} /></a>
        <a href={profile.instagram} target="_blank" rel="noreferrer"><BrandIcon icon={siInstagram} size={15} /> Instagram <ArrowUpRight size={13} /></a>
        <a href={profile.discord} target="_blank" rel="noreferrer"><BrandIcon icon={siDiscord} size={15} /> Discord <ArrowUpRight size={13} /></a>
      </div>
      <ContributionGraph />
    </div>
  );
}

function ProjectsApp() {
  return (
    <div className="projects-content">
      {projects.map((project, index) => (
        <article className="project-row" key={project.name}>
          <div className="project-index">{String(index + 1).padStart(2, '0')}</div>
          <div className="project-main">
            <div className="project-title">{project.name}</div>
            <p>{project.description}</p>
            <span>{project.detail}</span>
          </div>
          <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={project.action}><ArrowUpRight size={17} /></a>
        </article>
      ))}
    </div>
  );
}

function SkillsApp() {
  return (
    <div className="skills-content">
      <p className="muted-copy">Languages shown in the current portfolio.</p>
      <div className="skill-tags">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
    </div>
  );
}

function ContactApp() {
  const items = [
    { label: 'GitHub', handle: '@dontcare-dev', href: profile.github, icon: siGithub },
    { label: 'Instagram', handle: '@deathyyyyynya', href: profile.instagram, icon: siInstagram },
    { label: 'Discord', handle: '1429093326505640016', href: profile.discord, icon: siDiscord }
  ];
  return (
    <div className="contact-content">
      {items.map(item => {
        return <a className="contact-row" key={item.label} href={item.href} target="_blank" rel="noreferrer"><BrandIcon icon={item.icon} size={18} /><span><b>{item.label}</b><small>{item.handle}</small></span><ArrowUpRight size={15} /></a>;
      })}
      <a className="contact-mail" href={profile.github} target="_blank" rel="noreferrer"><Send size={14} /> Open GitHub profile</a>
    </div>
  );
}

function MusicApp({ discord }) {
  const spotify = discord.spotify;
  return (
    <div className="music-content">
      <div className="music-now">
        {spotify?.album_art_url ? <img src={spotify.album_art_url} alt="" /> : <div className="music-art-placeholder"><Headphones size={30} /></div>}
        <div className="music-text">
          <small>NOW PLAYING</small>
          <h3>{spotify?.song || 'nothing playin rn'}</h3>
          {spotify?.artist && <p>{spotify.artist.replace(/;/g, ', ')}{spotify.album ? ' · ' + spotify.album : ''}</p>}
          {spotify && <span className="music-state">via Discord activity</span>}
        </div>
      </div>
      {spotify && <SpotifyProgress spotify={spotify} />}
      <div className="music-divider" />
      <div className="youtube-heading"><span>PLAYER</span><a href={'https://music.youtube.com/watch?v=' + profile.youtubeVideo} target="_blank" rel="noreferrer">Open on YouTube <ArrowUpRight size={13} /></a></div>
      <div className="youtube-frame"><iframe title="Music player" src={'https://www.youtube.com/embed/' + profile.youtubeVideo + '?playsinline=1&rel=0'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
    </div>
  );
}

function DiscordApp({ discord }) {
  const status = discord.status || 'offline';
  return (
    <div className="discord-content">
      <div className="discord-profile">
        {discord.avatar ? <img src={discord.avatar} alt="" /> : <div className="discord-avatar-fallback">n.</div>}
        <div><h3>{discord.username || 'Discord presence'}</h3><span>@{discord.handle || 'connecting'}</span></div>
        <i className={'presence-dot ' + status} />
      </div>
      <div className="presence-line"><span className={'presence-pill ' + status}>{status}</span>{discord.connected ? 'Live Lanyard presence' : 'Presence unavailable'}</div>
      {discord.customStatus && <div className="custom-status">{discord.customStatus}</div>}
      <div className="activity-list">
        {discord.activities.length ? discord.activities.map((activity, index) => (
          <div className="activity-row" key={activity.id || activity.name + index}>
            <div className="activity-icon"><Activity size={15} /></div>
            <div><b>{activity.name}</b><span>{[activity.details, activity.state].filter(Boolean).join(' · ') || 'Active'}</span></div>
          </div>
        )) : <p className="muted-copy">No other activity.</p>}
      </div>
    </div>
  );
}

function TerminalApp({ onOpen }) {
  const [command, setCommand] = useState('');
  const [lines, setLines] = useState(['nyx@desktop:~$ help', 'help   about   projects   skills   contact   open <app>   clear']);
  const endRef = useRef(null);
  const submit = event => {
    event.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const [verb, ...rest] = raw.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    let output = '';
    if (verb === 'clear') {
      setLines([]);
      setCommand('');
      return;
    }
    if (verb === 'help') output = 'help · about · projects · skills · contact · open <app> · clear';
    else if (verb === 'about') output = profile.name + ' — ' + profile.description;
    else if (verb === 'projects') output = projects.map(item => item.name).join('  /  ');
    else if (verb === 'skills') output = skills.join('  /  ');
    else if (verb === 'contact') output = 'github.com/dontcare-dev · instagram.com/deathyyyyynya';
    else if (verb === 'open') {
      const match = apps.find(app => app.id === arg || app.label.toLowerCase() === arg);
      if (match) {
        onOpen(match.id);
        output = 'Opening ' + match.label + '.';
      } else output = 'App not found. Try: ' + apps.map(app => app.id).join(', ');
    } else output = 'Command not found: ' + verb;
    setLines(current => [...current, 'nyx@desktop:~$ ' + raw, output]);
    setCommand('');
  };
  useEffect(() => endRef.current?.scrollIntoView({ block: 'nearest' }), [lines]);
  return (
    <div className="terminal-content">
      <div className="terminal-lines">{lines.map((line, index) => <div key={index}>{line}</div>)}<div ref={endRef} /></div>
      <form className="terminal-form" onSubmit={submit}><span>~$</span><input value={command} onChange={event => setCommand(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Terminal command" /><button type="submit" aria-label="Run command"><ArrowUpRight size={15} /></button></form>
    </div>
  );
}

function SystemApp({ browserState, quality }) {
  const [weather, setWeather] = useState('loading');
  useEffect(() => {
    let active = true;
    const conditions = { 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Fog', 51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle', 61: 'Rain', 63: 'Rain', 65: 'Heavy rain', 80: 'Showers', 81: 'Showers', 82: 'Heavy showers', 95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm' };
    fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,weather_code', { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error('Weather unavailable');
        return response.json();
      })
      .then(payload => {
        if (!active || !payload.current) return;
        const current = payload.current;
        setWeather(Math.round(current.temperature_2m) + '°C · ' + (conditions[current.weather_code] || 'Cloudy'));
      })
      .catch(() => active && setWeather('unavailable'));
    return () => { active = false; };
  }, []);
  const rows = [
    ['Environment', 'WebGL · React · Three.js'],
    ['Rendering', quality + ' quality'],
    ['Viewport', window.innerWidth + ' × ' + window.innerHeight],
    ['CPU threads', navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : 'not reported'],
    ['Device memory', navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'not reported'],
    ['Weather · Delhi', weather],
    ['Connection', navigator.onLine ? 'online' : 'offline'],
    ['Browser check', browserState.webdriver || browserState.nested ? 'restricted context detected' : 'passed']
  ];
  return (
    <div className="system-content">
      <div className="system-summary"><div><Monitor size={20} /></div><span><b>Nyx desktop</b><small>WebGL environment</small></span></div>
      {rows.map(([label, value]) => <div className="system-row" key={label}><span>{label}</span><b>{value}</b></div>)}
    </div>
  );
}

function WindowContent({ id, discord, browserState, quality, onOpen }) {
  if (id === 'about') return <AboutApp discord={discord} />;
  if (id === 'projects') return <ProjectsApp />;
  if (id === 'skills') return <SkillsApp />;
  if (id === 'contact') return <ContactApp />;
  if (id === 'music') return <MusicApp discord={discord} />;
  if (id === 'discord') return <DiscordApp discord={discord} />;
  if (id === 'terminal') return <TerminalApp onOpen={onOpen} />;
  return <SystemApp browserState={browserState} quality={quality} />;
}

function WindowFrame({ item, workspaceRef, onFocus, onClose, onMinimize, onMaximize, onMove, onResize, children, title }) {
  const drag = useRef(null);
  const resize = useRef(null);
  const pointerDown = (event, type) => {
    if (event.button !== 0) return;
    event.stopPropagation();
    onFocus(item.id);
    const rect = workspaceRef.current.getBoundingClientRect();
    const factorX = 1024 / Math.max(1, rect.width);
    const factorY = 660 / Math.max(1, rect.height);
    if (type === 'move') drag.current = { x: event.clientX, y: event.clientY, left: item.x, top: item.y, factorX, factorY };
    else resize.current = { x: event.clientX, y: event.clientY, width: item.w, height: item.h, factorX, factorY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const pointerMove = event => {
    if (drag.current) {
      const current = drag.current;
      onMove(item.id, current.left + (event.clientX - current.x) * current.factorX, current.top + (event.clientY - current.y) * current.factorY);
    }
    if (resize.current) {
      const current = resize.current;
      onResize(item.id, current.width + (event.clientX - current.x) * current.factorX, current.height + (event.clientY - current.y) * current.factorY);
    }
  };
  const pointerUp = () => {
    drag.current = null;
    resize.current = null;
  };
  if (item.minimized) return null;
  return (
    <section
      className={'os-window ' + (item.maximized ? 'maximized' : '')}
      style={item.maximized ? { zIndex: item.z } : { left: item.x, top: item.y, width: item.w, height: item.h, zIndex: item.z }}
      onPointerDown={() => onFocus(item.id)}
    >
      <header className="window-titlebar" onPointerDown={event => pointerDown(event, 'move')} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
        <span className="window-app-icon"><AppIcon id={item.id} size={15} /></span>
        <b>{title}</b>
        <div className="window-controls">
          <button onPointerDown={event => event.stopPropagation()} onClick={() => onMinimize(item.id)} aria-label="Minimize"><Minus size={14} /></button>
          <button onPointerDown={event => event.stopPropagation()} onClick={() => onMaximize(item.id)} aria-label={item.maximized ? 'Restore' : 'Maximize'}><Maximize2 size={12} /></button>
          <button className="close-window" onPointerDown={event => event.stopPropagation()} onClick={() => onClose(item.id)} aria-label="Close"><X size={14} /></button>
        </div>
      </header>
      <div className="window-content">{children}</div>
      {!item.maximized && <div className="window-resize" onPointerDown={event => pointerDown(event, 'resize')} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} />}
    </section>
  );
}

export default function PortfolioOS({ discord, browserState, quality, onPower }) {
  const workspaceRef = useRef(null);
  const [windows, setWindows] = useState([{ id: 'about', x: 158, y: 64, w: 680, h: 470, minimized: false, maximized: false, z: 2 }]);
  const [front, setFront] = useState(2);
  const [online, setOnline] = useState(navigator.onLine);
  const [showLauncher, setShowLauncher] = useState(false);
  const openApp = id => {
    const app = apps.find(item => item.id === id);
    if (!app) return;
    const nextZ = front + 1;
    setFront(nextZ);
    setWindows(current => {
      const existing = current.find(item => item.id === id);
      if (existing) return current.map(item => item.id === id ? { ...item, minimized: false, z: nextZ } : item);
      const offset = (current.length % 5) * 24;
      return [...current, { id, x: 120 + offset, y: 64 + offset, w: id === 'music' ? 600 : id === 'projects' ? 560 : 500, h: id === 'music' ? 480 : id === 'terminal' ? 330 : 355, minimized: false, maximized: false, z: nextZ }];
    });
    setShowLauncher(false);
  };
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  const focus = id => {
    const z = front + 1;
    setFront(z);
    setWindows(current => current.map(item => item.id === id ? { ...item, z } : item));
  };
  const move = (id, x, y) => {
    setWindows(current => current.map(item => item.id === id ? { ...item, x: Math.min(1024 - item.w, Math.max(0, x)), y: Math.min(590, Math.max(0, y)) } : item));
  };
  const resize = (id, width, height) => {
    setWindows(current => current.map(item => item.id === id ? { ...item, w: Math.min(900, Math.max(320, width)), h: Math.min(550, Math.max(220, height)) } : item));
  };
  const close = id => setWindows(current => current.filter(item => item.id !== id));
  const minimize = id => setWindows(current => current.map(item => item.id === id ? { ...item, minimized: true } : item));
  const maximize = id => setWindows(current => current.map(item => item.id === id ? { ...item, maximized: !item.maximized } : item));
  const titleFor = id => apps.find(item => item.id === id)?.label || id;
  const taskbarApps = windows.filter(item => !item.minimized);
  const openInTerminal = id => openApp(id);

  return (
    <div className="portfolio-os">
      <header className="os-menubar">
        <div className="os-menu-left"><button className="os-logo" onClick={() => setShowLauncher(value => !value)}>n.</button><span className="os-user">{profile.name}</span><span className="os-menu-sep" /><span>Meowmeow</span></div>
        <div className="os-menu-right"><span className="os-online"><i className={online ? 'online' : 'offline'} />{online ? 'online' : 'offline'}</span><Wifi size={14} /><Bluetooth size={13} /><Clock /></div>
      </header>
      <main className="os-workspace" ref={workspaceRef} onPointerDown={() => setShowLauncher(false)}>
        <div className="os-wallpaper">
          <div className="wallpaper-glow wallpaper-glow-a" />
          <div className="wallpaper-glow wallpaper-glow-b" />
          <div className="wallpaper-grid" />
        </div>
        <div className="desktop-identity"><span className="desktop-monogram">n.</span><div><b>{profile.name}</b><small>{profile.tagline}</small></div></div>
        <div className="desktop-icons">
          {apps.map(app => (
            <button className="desktop-icon" key={app.id} onClick={() => openApp(app.id)}>
              <span><AppIcon id={app.id} size={21} /></span><small>{app.label}</small>
            </button>
          ))}
        </div>
        {windows.map(item => (
          <WindowFrame key={item.id} item={item} title={titleFor(item.id)} workspaceRef={workspaceRef} onFocus={focus} onClose={close} onMinimize={minimize} onMaximize={maximize} onMove={move} onResize={resize}>
            <WindowContent id={item.id} discord={discord} browserState={browserState} quality={quality} onOpen={openInTerminal} />
          </WindowFrame>
        ))}
        {showLauncher && (
          <div className="launcher-panel">
            <div className="launcher-top"><span>Applications</span><button onClick={() => setShowLauncher(false)}><X size={14} /></button></div>
            <div className="launcher-grid">{apps.map(app => <button key={app.id} onClick={() => openApp(app.id)}><span><AppIcon id={app.id} size={20} /></span>{app.label}</button>)}</div>
          </div>
        )}
        <nav className="os-dock" aria-label="Applications">
          <button className="dock-launch" onClick={() => setShowLauncher(value => !value)} aria-label="Open applications"><LayoutGrid size={19} /></button>
          <div className="dock-divider" />
          {apps.map(app => {
            const active = windows.some(item => item.id === app.id && !item.minimized);
            return <button className={'dock-app ' + (active ? 'active' : '')} key={app.id} onClick={() => openApp(app.id)} title={app.label}><AppIcon id={app.id} size={19} /><i /></button>;
          })}
          <div className="dock-divider" />
          <button className="dock-power" onClick={onPower} aria-label="Shut down computer" title="Power off"><Power size={17} /></button>
        </nav>
      </main>
    </div>
  );
}