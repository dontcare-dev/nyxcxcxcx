import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Instagram, Mail, Music2, Power, Radio, Code2, ExternalLink } from 'lucide-react';
import { profile, projects, skills } from '../data/portfolio.js';

const nav = [
  ['about', 'about'],
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['music', 'music'],
  ['contact', 'contact']
];

function Presence({ discord }) {
  const activity = discord.activities?.[0];
  return (
    <div className="presence-line">
      <span className={'presence-dot ' + (discord.status || 'offline')} />
      <span>{discord.username || 'Discord'}</span>
      <span className="presence-separator">/</span>
      <span>{discord.customStatus || activity?.name || discord.status || 'offline'}</span>
    </div>
  );
}

function MusicPanel({ discord }) {
  const spotify = discord.spotify;
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!spotify?.timestamps?.start || !spotify?.timestamps?.end) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [spotify?.timestamps?.start, spotify?.timestamps?.end]);
  const progress = useMemo(() => {
    const start = spotify?.timestamps?.start;
    const end = spotify?.timestamps?.end;
    if (!start || !end || end <= start) return 0;
    return Math.max(0, Math.min(100, ((now - start) / (end - start)) * 100));
  }, [spotify, now]);
  return (
    <div className="music-panel">
      {spotify?.album_art_url ? <img src={spotify.album_art_url} alt="" /> : <div className="music-empty"><Music2 size={22} /></div>}
      <div className="music-copy">
        <span className="eyebrow"><Music2 size={12} /> now playing</span>
        <strong>{spotify?.song || 'nothing playin rn'}</strong>
        {spotify?.artist && <span>{spotify.artist.replace(/;/g, ', ')}</span>}
        {spotify?.album && <small>{spotify.album}</small>}
        {spotify?.timestamps?.start && spotify?.timestamps?.end && <div className="track-progress"><i style={{ width: progress + '%' }} /></div>}
      </div>
    </div>
  );
}

export default function Portfolio({ discord, onPowerOff }) {
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = id => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-22% 0px -58% 0px', threshold: [0, .15, .35, .6] });
    nav.forEach(([id]) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-screen">
      <header className="site-header">
        <a className="site-logo" href="#top" onClick={event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>nyx<span>.</span></a>
        <nav className={menuOpen ? 'site-nav nav-open' : 'site-nav'}>
          {nav.map(([id, label]) => <button key={id} className={active === id ? 'selected' : ''} onClick={() => goTo(id)}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <a className="header-github" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <button className="power-exit" onClick={onPowerOff} aria-label="Power off laptop" title="Power off"><Power size={15} /></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(value => !value)} aria-label="Toggle navigation">{menuOpen ? 'close' : 'menu'}</button>
        </div>
      </header>

      <main className="site-main" id="top">
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <span className="eyebrow"><span className="hero-status" /> available in my corner of the internet</span>
            <h1>Nyxieepieee<span>.</span></h1>
            <p className="hero-tagline">Meowmeow.</p>
            <p className="hero-description">{profile.description}</p>
            <div className="hero-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={14} /></a>
              <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram <ArrowUpRight size={14} /></a>
              <a href={profile.discord} target="_blank" rel="noreferrer"><Radio size={15} /> Discord <ArrowUpRight size={14} /></a>
            </div>
            <Presence discord={discord} />
          </div>
          <button className="scroll-cue" onClick={() => goTo('projects')} aria-label="Scroll to projects"><ArrowDown size={16} /></button>
          <div className="hero-index">01 / 05</div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-heading"><span className="eyebrow">selected work</span><h2>Projects<span>.</span></h2></div>
          <div className="project-list">
            {projects.map((project, index) => (
              <a className="project-row" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
                <span className="project-index">0{index + 1}</span>
                <span className="project-info"><strong>{project.name}</strong><small>{project.description}</small></span>
                <span className="project-meta">{project.detail}</span>
                <ArrowUpRight className="project-arrow" size={19} />
              </a>
            ))}
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-heading"><span className="eyebrow">tools i use</span><h2>Skills<span>.</span></h2></div>
          <div className="skill-list">{skills.map(skill => <span key={skill}><Code2 size={14} />{skill}</span>)}</div>
        </section>

        <section className="content-section music-section" id="music">
          <div className="section-heading"><span className="eyebrow">currently</span><h2>Music<span>.</span></h2></div>
          <MusicPanel discord={discord} />
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="section-heading"><span className="eyebrow">find me elsewhere</span><h2>Contact<span>.</span></h2></div>
          <div className="contact-list">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /><span><b>GitHub</b><small>dontcare-dev</small></span><ExternalLink size={15} /></a>
            <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /><span><b>Instagram</b><small>deathyyyyynya</small></span><ExternalLink size={15} /></a>
            <a href={profile.discord} target="_blank" rel="noreferrer"><Radio size={17} /><span><b>Discord</b><small>{discord.username || 'Open profile'}</small></span><ExternalLink size={15} /></a>
            <a href="mailto:" onClick={event => event.preventDefault()}><Mail size={17} /><span><b>Direct message</b><small>Use Discord or Instagram</small></span><ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer"><span>Nyxieepieee · Meowmeow</span><span>© 2026</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>back to top ↑</button></footer>
    </div>
  );
}
