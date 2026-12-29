import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { projects, projectCategories, skills } from './data';
import './styles.css';

const asset = path => import.meta.env.BASE_URL + path;

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    external: <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    file: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 13h6M9 17h6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a12 12 0 0 0-6.2 0C6.3 3 5.3 3.3 5.3 3.3a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4 9.9c0 4.7 2.8 5.7 5.5 6a2.8 2.8 0 0 0-.8 2.2v3.2"/>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></>,
    moon: <path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z"/>,
    pause: <><path d="M9 5v14M15 5v14"/></>,
    play: <path d="m8 5 11 7-11 7z"/>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Header({ theme, onToggleTheme }) {
  return <header className="site-header">
    <div className="container header-inner">
      <div className="header-identity">
        <a className="brand" href="#home" aria-label="Qi Dang, home">
          <span className="brand-mark">QD<span>.</span></span>
          <span className="brand-name">Qi Dang</span>
        </a>
        <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={theme === 'dark'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={onToggleTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20}/></button>
      </div>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
      </nav>
      <div className="header-actions">
        <a className="icon-link" href="https://github.com/QI-D" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" size={19}/></a>
        <a className="icon-link" href="https://www.linkedin.com/in/qi-dang/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" size={19}/></a>
        <a className="resume-link" href={asset('files/Qi_Dang_Resume.pdf')} target="_blank" rel="noreferrer" aria-label="Resume"><Icon name="file" size={17}/> <span>Resume</span><Icon name="external" size={15}/></a>
      </div>
    </div>
  </header>;
}

const roles = ['Software Engineer', 'Full Stack Engineer', 'Cloud Engineer'];

function AnimatedRole() {
  const [frame, setFrame] = useState({ role: 0, length: roles[0].length, deleting: false });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (paused || reducedMotion) return;
    const word = roles[frame.role];
    const complete = frame.length === word.length;
    const delay = frame.deleting ? 42 : complete ? 2200 : 85;
    const timer = window.setTimeout(() => {
      if (!frame.deleting && complete) {
        setFrame({ ...frame, deleting: true });
      } else if (frame.deleting && frame.length === 0) {
        setFrame({ role: (frame.role + 1) % roles.length, length: 0, deleting: false });
      } else {
        setFrame({ ...frame, length: frame.length + (frame.deleting ? -1 : 1) });
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [frame, paused, reducedMotion]);
  return <div className="eyebrow role-heading">
    <span className="eyebrow-line" aria-hidden="true"/>
    <span className="role-text" aria-hidden="true">{reducedMotion ? roles[0] : roles[frame.role].slice(0, frame.length)}{!reducedMotion && <span className={paused ? 'role-caret paused' : 'role-caret'} />}</span>
    <span className="sr-only">Software Engineer</span>
    {!reducedMotion && <button className="animation-toggle" type="button" aria-label={paused ? 'Resume title animation' : 'Pause title animation'} title={paused ? 'Resume animation' : 'Pause animation'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} size={14}/></button>}
  </div>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="container hero-grid">
      <div className="hero-copy">
        <AnimatedRole/>
        <h1>Hi, I’m Qi Dang<span className="accent">.</span></h1>
        <p className="hero-lead">I build reliable software and cloud systems.</p>
        <p className="hero-description">Vancouver-based engineer with 5+ years of experience in cloud-native applications, backend development, and infrastructure automation.</p>
        <div className="hero-actions">
          <a className="button primary" href="#work">Explore my work <Icon name="arrow"/></a>
          <a className="button secondary" href="mailto:qid14@outlook.com"><Icon name="mail"/> Get in touch</a>
        </div>
      </div>
      <figure className="portrait">
        <img src={asset('images/qd.jpg')} alt="Qi Dang standing by the water with a dog"/>
        <figcaption><span><Icon name="pin" size={17}/> Vancouver, BC</span><span className="caption-index">01 / PROFILE</span></figcaption>
      </figure>
    </div>
    <div className="container focus-strip">
      <span className="focus-label">Focus areas</span>
      <span>Cloud infrastructure</span><span>Backend systems</span><span>Full-stack development</span>
    </div>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);
  return <dialog ref={dialog} className="project-dialog" onClose={onClose} onClick={event => {
    if (event.target === event.currentTarget) {
      const box = event.currentTarget.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.currentTarget.close();
    }
  }} aria-labelledby="dialog-title">
    <div className="dialog-inner">
      <div className="dialog-close-bar"><button className="close-button" onClick={() => dialog.current.close()} aria-label="Close project details"><Icon name="close"/></button></div>
      <div className="dialog-image"><img src={asset('images/' + project.image)} alt=""/></div>
      <div className="dialog-content">
        <div className="eyebrow">{project.categories.join(' · ')}</div>
        <h2 id="dialog-title">{project.title}</h2>
        <p>{project.description}</p>
        <h3>Project highlights</h3>
        <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="button primary" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel || 'View repository'} <Icon name="external"/></a>
      </div>
    </div>
  </dialog>;
}

function Work() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const lastTrigger = useRef(null);
  const filters = ['All', ...projectCategories];
  const visible = projects.filter(project => filter === 'All' || project.categories.includes(filter));
  function closeDetails() {
    setSelected(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }
  return <section className="work section" id="work">
    <div className="container">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-line"/> PROJECTS</div><h2>Selected work<span className="accent">.</span></h2></div>
        <p>A selection of cloud, backend, and full-stack projects.</p>
      </div>
      <div className="filters" aria-label="Filter projects">
        {filters.map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="project-grid">
        {visible.map(project => <article className="project-card" key={project.title}>
          <div className="project-image"><img src={asset('images/' + project.image)} alt="" loading="lazy"/></div>
          <div className="card-body">
            <div className="card-category">{project.categories.join(' · ')}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">{project.tags.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div>
            <button className="details-button" aria-label={'Project details for ' + project.title} onClick={event => { lastTrigger.current = event.currentTarget; setSelected(project); }}>Project details <Icon name="arrow" size={17}/></button>
          </div>
        </article>)}
      </div>
    </div>
    {selected && <ProjectDialog project={selected} onClose={closeDetails}/>}
  </section>;
}

function Skills() {
  return <section className="skills section" id="skills">
    <div className="container">
      <div className="eyebrow"><span className="eyebrow-line"/> TECHNOLOGY</div>
      <h2>Technical toolkit<span className="accent">.</span></h2>
      <div className="skills-grid">{skills.map((skill, index) => <article className="skill-card" key={skill.title}>
        <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
        <h3>{skill.title}</h3>
        <div className="tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div>
      </article>)}</div>
    </div>
  </section>;
}

function About() {
  return <section className="about section" id="about">
      <div className="container about-grid">
        <div><div className="eyebrow"><span className="eyebrow-line"/> ABOUT</div><h2>Behind the work<span className="accent">.</span></h2></div>
        <div className="about-copy">
          <p>I’m a software engineer based in Vancouver, BC. My experience spans building and maintaining cloud-native applications, backend systems, and infrastructure across AWS, Azure, and Google Cloud.</p>
          <p>I work with Python, JavaScript, TypeScript, and Java, and have hands-on experience with Terraform, Kubernetes, CI/CD, and cloud infrastructure management. My work includes modernizing enterprise systems, implementing secure authentication, and automating deployments to improve production reliability.</p>
        </div>
      </div>
    </section>;
}

function Footer() { return <footer className="footer"><div className="container">© {new Date().getFullYear()} Qi Dang</div></footer>; }

function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#141c2a' : '#f6f5f0');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);
  return <><a className="skip-link" href="#main">Skip to content</a><Header theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')}/><main id="main"><Hero/><Work/><Skills/><About/></main><Footer/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
