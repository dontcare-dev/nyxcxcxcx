import { useState } from 'react';
import { profile, projects, skills } from '../data/portfolio.js';

const sections = [
  { id: 'about', label: 'about' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'contact', label: 'contact' },
  { id: 'music', label: 'music' },
  { id: 'discord', label: 'discord' }
];

function About({ discord }) {
  return (
    <section className="mini-about">
      <div className="mini-profile">
        {discord.avatar && <img src={discord.avatar} alt="" />}
        <div><h1>{profile.name}</h1><span>{profile.tagline}</span></div>
      </div>
      <p>{profile.description}</p>
      <div className="mini-links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>
        <a href={profile.discord} target="_blank" rel="noreferrer">Discord ↗</a>
      </div>
      <div className="mini-presence">
        <i className={discord.status || 'offline'} />
        <span>{discord.username || 'Discord'}</span>
        <small>{discord.customStatus || discord.status || 'offline'}</small>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="mini-list">
      {projects.map(project => (
        <a key={project.name} href={project.href} target="_blank" rel="noreferrer" className="mini-project">
          <span><b>{project.name}</b><small>{project.description}</small></span>
          <i>↗</i>
        </a>
      ))}
    </section>
  );
}

function Skills() {
  return <section className="mini-skills">{skills.map(skill => <span key={skill}>{skill}</span>)}</section>;
}

function Contact() {
  return (
    <section className="mini-list">
      <a className="mini-project" href={profile.github} target="_blank" rel="noreferrer"><span><b>GitHub</b><small>@dontcare-dev</small></span><i>↗</i></a>
      <a className="mini-project" href={profile.instagram} target="_blank" rel="noreferrer"><span><b>Instagram</b><small>@deathyyyyynya</small></span><i>↗</i></a>
      <a className="mini-project" href={profile.discord} target="_blank" rel="noreferrer"><span><b>Discord</b><small>Open profile</small></span><i>↗</i></a>
    </section>
  );
}

function Music({ discord }) {
  const spotify = discord.spotify;
  return (
    <section className="mini-music">
      {spotify?.album_art_url && <img src={spotify.album_art_url} alt="" />}
      <div>
        <b>{spotify?.song || 'nothing playin rn'}</b>
        {spotify?.artist && <span>{spotify.artist.replace(/;/g, ', ')}</span>}
        {spotify?.album && <small>{spotify.album}</small>}
      </div>
    </section>
  );
}

function Discord({ discord }) {
  return (
    <section className="mini-discord">
      {discord.avatar && <img src={discord.avatar} alt="" />}
      <div><b>{discord.username || 'Discord'}</b><span>{discord.customStatus || discord.status || 'offline'}</span></div>
      <i className={discord.status || 'offline'} />
    </section>
  );
}

export default function LaptopOS({ discord }) {
  const [active, setActive] = useState('about');
  return (
    <div className="mini-os">
      <header className="mini-topbar">
        <span className="mini-mark">n.</span>
        <span className="mini-owner">{profile.name}</span>
        <nav>
          {sections.map(section => (
            <button key={section.id} className={active === section.id ? 'active' : ''} onClick={() => setActive(section.id)}>{section.label}</button>
          ))}
        </nav>
        <span className="mini-clock">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </header>
      <main className="mini-content">
        {active === 'about' && <About discord={discord} />}
        {active === 'projects' && <Projects />}
        {active === 'skills' && <Skills />}
        {active === 'contact' && <Contact />}
        {active === 'music' && <Music discord={discord} />}
        {active === 'discord' && <Discord discord={discord} />}
      </main>
    </div>
  );
}
