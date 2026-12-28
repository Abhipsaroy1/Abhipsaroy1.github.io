import { createContext, useContext, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { profile, projects, type Project } from './content';
import { interactiveCopy, localizedContent, ui, type Language } from './i18n';
import './styles.css';

const projectHref = (id: string) => `./${id}.html`;
const currentProjectId = projects.find(project => window.location.pathname.endsWith(`/${project.id}.html`))?.id;
const homeHref = (id: string) => `${currentProjectId ? './index.html' : ''}#${id}`;
const LanguageContext = createContext<Language>('en');
const useLanguage = () => useContext(LanguageContext);
const useCopy = () => ui[useLanguage()];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4.5 15.5 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function SocialIcon({ kind }: { kind: 'github' | 'linkedin' | 'mail' }) {
  if (kind === 'github') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 3.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg>;
  if (kind === 'linkedin') return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2" /><path d="M7 10v7m0-10h.01M11 17v-7h3v1a3 3 0 0 1 5 2.5V17" /></svg>;
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>;
}

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

function ProjectArtwork({ project }: { project: Project }) {
  const kind = project.visual;
  if (project.cardImage) return <div className={`card-artwork artwork-${kind}`}><img src={project.cardImage.src} alt={project.cardImage.alt} loading="lazy" /></div>;
  return <div className={`card-artwork artwork-${kind}`} aria-hidden="true"><svg viewBox="0 0 600 350" fill="none">
    {kind === 'syspilot' && <g className="art-stack">
      <rect x="131" y="41" width="350" height="235" rx="12" fill="#c3c9be" stroke="#92998b" transform="rotate(9 306 158)" />
      <rect x="109" y="54" width="350" height="235" rx="12" fill="#eef0e8" stroke="#b6bdac" transform="rotate(-5 284 171)" />
      <g className="art-window"><rect x="125" y="63" width="350" height="235" rx="12" fill="#1b211e" stroke="#455045" /><path d="M125 100H475" stroke="#455045" />
        {[146,160,174].map(x => <circle key={x} cx={x} cy="82" r="3" fill="#7c8975" />)}
        {[0,1,2,3,4,5].map(i => <g key={i}><rect x={151+(i%3)*16} y={126+i*23} width={65+(i%3)*43} height="5" rx="2" fill={i%2 ? '#727f71' : '#c5e69a'} /><rect x={235+(i%3)*31} y={126+i*23} width={46+(i%2)*29} height="5" rx="2" fill="#465345" /></g>)}
        <circle cx="449" cy="271" r="25" fill="#d1ed9c" /><path d="M438 271H460M449 260V282M442 264L456 278M456 264L442 278" stroke="#273322" strokeWidth="1.5" />
      </g>
    </g>}
    {kind === 'ais' && <g>
      {Array.from({length:12},(_,i)=><path key={i} d={`M-20 ${30+i*29} Q120 ${-45+i*36} 285 ${50+i*24} T630 ${35+i*29}`} stroke="#a6b9b7" strokeOpacity=".45" />)}
      <path className="art-route" d="M94 255C171 244 144 160 252 185S367 79 481 104" stroke="#385f58" strokeWidth="3" strokeDasharray="7 7" />
      {[[94,255],[252,185],[481,104]].map(([x,y],i)=><g key={x}><circle cx={x} cy={y} r={i===1?30:21} fill="#dbe6df" stroke="#668b7b" /><circle cx={x} cy={y} r="7" fill="#355c50" /><circle cx={x} cy={y} r="38" stroke="#819e91" strokeOpacity=".4" /></g>)}
      <g className="art-boat"><path d="M321 127L343 160L321 152L301 162Z" fill="#263e38" /><path d="M321 134V152" stroke="#d2edc7" /></g>
    </g>}
    {kind === 'stl' && <g className="art-mesh" transform="translate(300 175)">
      {Array.from({length:15},(_,i)=><ellipse key={i} rx={95+Math.sin(i*.24)*20} ry="49" transform={`translate(0 ${-100+i*14}) rotate(-24)`} stroke={i%3===0?'#6e5143':'#987965'} strokeWidth="1.3" />)}
      {Array.from({length:12},(_,i)=>{const x=Math.cos(i*Math.PI/6)*105;const y=Math.sin(i*Math.PI/6)*44;return <path key={i} d={`M${x} ${y-90} Q${x*1.4} ${y} ${x} ${y+93}`} stroke="#87614c" strokeOpacity=".6" />;})}
    </g>}
    {kind === 'network' && <g className="art-nodes">
      {[150,300,450].map(x=><g key={x}>{[90,230,370,510].map(b=><path key={b} d={`M${x} 95L${b} 247`} stroke="#b1aac4" strokeWidth="1" />)}</g>)}
      <path className="art-route" d="M90 247L300 95L510 247" stroke="#504565" strokeWidth="3" strokeDasharray="8 5" />
      {[150,300,450].map(x=><g key={x}><rect x={x-29} y="66" width="58" height="58" rx="10" fill="#e9e4ed" stroke="#8a809b" /><rect x={x-10} y="85" width="20" height="20" rx="4" fill="#6b5c80" /></g>)}
      {[90,230,370,510].map(x=><g key={x}><circle cx={x} cy="247" r="20" fill="#e9e4ed" stroke="#8a809b" /><circle cx={x} cy="247" r="5" fill="#6b5c80" /></g>)}
    </g>}
  </svg></div>;
}

function AisArt() {
  const t = useCopy();
  return <svg viewBox="0 0 720 420" role="img" aria-label={t.aisDiagramAlt}>
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">{t.aisDiagramTitle}</text>
    <path d="M78 301c62-44 68-153 178-156 99-3 114 172 222 113 48-26 75-125 160-130" fill="none" stroke="#68d2c7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M78 301c80-9 148 45 239 19 89-26 197-98 321-192" fill="none" stroke="#b7d7d3" strokeOpacity=".46" strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
    <g className="port"><circle cx="78" cy="301" r="15" /><circle cx="78" cy="301" r="5" /><text x="45" y="344">{t.port} A</text></g>
    <g className="port"><circle cx="256" cy="145" r="15" /><circle cx="256" cy="145" r="5" /><text x="224" y="115">{t.port} B</text></g>
    <g className="port"><circle cx="478" cy="258" r="15" /><circle cx="478" cy="258" r="5" /><text x="446" y="299">{t.port} C</text></g>
    <g className="port"><circle cx="638" cy="128" r="15" /><circle cx="638" cy="128" r="5" /><text x="606" y="97">{t.port} D</text></g>
    <rect x="29" y="64" width="177" height="41" rx="20" className="diagram-pill" /><text x="49" y="90" className="diagram-stat">{t.aisMessages}</text>
    <rect x="509" y="340" width="176" height="41" rx="20" className="diagram-pill" /><text x="531" y="366" className="diagram-stat">{t.vesselIds}</text>
    <text x="33" y="389" className="diagram-footer">{t.aisDiagramFooter}</text>
  </svg>;
}

function StlArt() {
  const t = useCopy();
  return <svg viewBox="0 0 720 420" role="img" aria-label={t.stlDiagramAlt}>
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">{t.stlDiagramTitle}</text>
    <g className="stl-step"><rect x="37" y="152" width="132" height="100" rx="12" /><text x="55" y="187" className="diagram-small">01 / {t.describe}</text><text x="55" y="221" className="diagram-title">Prompt</text></g>
    <path d="M180 202h41" className="diagram-arrow" /><g className="stl-step"><rect x="229" y="152" width="145" height="100" rx="12" /><text x="246" y="187" className="diagram-small">02 / {t.structure}</text><text x="246" y="221" className="diagram-title">{t.featuresLabel}</text></g>
    <path d="M385 202h40" className="diagram-arrow" /><g className="stl-step"><rect x="433" y="152" width="111" height="100" rx="12" /><text x="451" y="187" className="diagram-small">03 / {t.run}</text><text x="451" y="221" className="diagram-title">Python</text></g>
    <path d="M555 202h28" className="diagram-arrow" />
    <g className="mesh" transform="translate(583 139)"><path d="M43 0 84 23v60L43 107 0 83V23Z M43 0v55m0 52V55M0 23l43 32 41-32M0 83l43-28 41 28M0 23l84 60M84 23 0 83" /><text x="42" y="141" textAnchor="middle" className="diagram-note">STL</text></g>
    <text x="37" y="367" className="diagram-footer">AZURE OPENAI · FASTAPI · CELERY · REDIS · SUPABASE</text>
    <text x="37" y="391" className="diagram-footer muted">{t.stlDiagramFooter}</text>
  </svg>;
}

function NetworkArt() {
  const t = useCopy();
  const top = [180, 540]; const middle = [90, 270, 450, 630]; const bottom = [48, 133, 227, 312, 408, 493, 587, 672];
  return <svg viewBox="0 0 720 420" role="img" aria-label={t.networkDiagramAlt}>
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">{t.networkDiagramTitle}</text>
    <g className="network-edges">{middle.map((x, i) => <g key={x}><path d={`M${top[i < 2 ? 0 : 1]} 113 ${x} 208`} /><path d={`M${top[i < 2 ? 1 : 0]} 113 ${x} 208`} /></g>)}{bottom.map((x, i) => <path key={x} d={`M${middle[Math.floor(i / 2)]} 208 ${x} 305`} />)}</g>
    <path className="network-route route-one" d="M48 305 90 208 180 113 450 208 408 305" />
    <path className="network-route route-two" d="M48 305 90 208 540 113 450 208 408 305" />
    <g className="network-node">{top.map(x => <circle key={x} cx={x} cy="113" r="16" />)}{middle.map(x => <circle key={x} cx={x} cy="208" r="14" />)}{bottom.map(x => <circle key={x} cx={x} cy="305" r="10" />)}</g>
    <text x="36" y="379" className="diagram-footer">RYU · OPENFLOW 1.3 · MININET · ECMP</text>
    <text x="591" y="379" className="diagram-footer">{t.schematic}</text>
  </svg>;
}

function ProjectVisual({ kind, activeStep = 0, onHotspotSelect }: { kind: Project['visual']; activeStep?: number; onHotspotSelect?: (step: number) => void }) {
  const t = useCopy();
  const language = useLanguage();
  if (kind === 'syspilot') return <div className="project-visual visual-syspilot"><img src="./images/Syspilot.png" width="3164" height="1898" alt={t.sysPilotAlt} loading="lazy" />{onHotspotSelect && interactiveCopy[language].syspilot.map((item, index) => <button key={item.title} className={`visual-hotspot hotspot-${index}${activeStep === index ? ' selected' : ''}`} type="button" aria-label={item.title} aria-pressed={activeStep === index} onClick={() => onHotspotSelect(index)}><span>{index + 1}</span></button>)}</div>;
  if (kind === 'unsupervised') return <div className="project-visual visual-unsupervised" role="region" aria-label={t.analysisRegion} tabIndex={0}><img src={language === 'de' ? './images/unsupervised-overview-de.svg' : './images/unsupervised-overview.svg'} width="720" height="420" alt={t.unsupervisedAlt} loading="lazy" /></div>;
  return <div className={`project-visual visual-${kind} explore-step-${activeStep}`} role="region" aria-label={t.diagramRegion} tabIndex={0}>
    {kind === 'ais' && <AisArt />}
    {kind === 'stl' && <StlArt />}
    {kind === 'network' && <NetworkArt />}
  </div>;
}

function Header({ onLanguageChange }: { onLanguageChange: (language: Language) => void }) {
  const language = useLanguage();
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(currentProjectId ? 'work' : 'top');
  const [scrolled, setScrolled] = useState(Boolean(currentProjectId) || window.scrollY > 64);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#131a18' : '#f2f1eb');
    try { window.localStorage.setItem('portfolio-theme', theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);
  useEffect(() => {
    if (currentProjectId) return;
    const update = () => setScrolled(window.scrollY > 64);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (currentProjectId) return;
    const update = () => {
      const sections = ['top', 'work', 'about', 'experience', 'contact'];
      let current = 'top';
      for (const id of sections) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180) current = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10) current = 'contact';
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  return <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
    <div className="header-inner container">
      <a className="brand" href={homeHref('top')} onClick={close} aria-label={`${profile.name}, ${language === 'de' ? 'Startseite' : 'home'}`}><Mark /><span>Abhipsa <span className="brand-surname">Roy Choudhury</span></span></a>
      <nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label={language === 'de' ? 'Hauptnavigation' : 'Primary navigation'}>
        <a href={homeHref('work')} onClick={close} aria-current={active === 'work' ? 'location' : undefined}>{t.work}</a><a href={homeHref('about')} onClick={close} aria-current={active === 'about' ? 'location' : undefined}>{t.about}</a><a href={homeHref('experience')} onClick={close} aria-current={active === 'experience' ? 'location' : undefined}>{t.experience}</a><a href="#contact" onClick={close} aria-current={active === 'contact' ? 'location' : undefined}>{t.contact}</a>
        <a className="nav-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.linkedinAria}><span>in</span><ArrowIcon diagonal /></a>
      </nav>
      <div className="language-switch" role="group" aria-label={t.languageLabel}><button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => onLanguageChange('en')}>EN</button><button type="button" lang="de" aria-label="Deutsch" aria-pressed={language === 'de'} onClick={() => onLanguageChange('de')}>DE</button></div>
      <button className="theme-toggle" type="button" aria-label={theme === 'light' ? t.darkMode : t.lightMode} aria-pressed={theme === 'dark'} title={theme === 'light' ? t.darkMode : t.lightMode} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20 15.3A8.5 8.5 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>}
      </button>
      <button ref={menuButtonRef} className="menu-button" aria-label={open ? t.closeMenu : t.openMenu} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span /><span /></button>
    </div>
  </header>;
}

function Hero() {
  const t = useCopy();
  const language = useLanguage();
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitBoundsRef = useRef<DOMRect | null>(null);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const [typedRole, setTypedRole] = useState('');
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number;
    let length = 0;
    let deleting = false;
    const tick = () => {
      length += deleting ? -1 : 1;
      setTypedRole(t.heroRole.slice(0, length));
      if (length === t.heroRole.length) {
        deleting = true;
        timer = window.setTimeout(tick, 2200);
      } else if (length === 0) {
        deleting = false;
        timer = window.setTimeout(tick, 500);
      } else {
        timer = window.setTimeout(tick, deleting ? 28 : 55);
      }
    };
    const start = () => {
      window.clearTimeout(timer);
      length = 0;
      deleting = false;
      setTypedRole(reducedMotion.matches ? t.heroRole : '');
      if (!reducedMotion.matches) timer = window.setTimeout(tick, 350);
    };
    start();
    reducedMotion.addEventListener('change', start);
    return () => { window.clearTimeout(timer); reducedMotion.removeEventListener('change', start); };
  }, [t.heroRole]);
  useEffect(() => {
    const update = () => setShowScrollCue(window.scrollY < 120);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const movePortrait = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const element = portraitRef.current;
    if (!element) return;
    const bounds = portraitBoundsRef.current ?? element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    element.style.setProperty('--portrait-rotate-x', `${(-y * 14).toFixed(2)}deg`);
    element.style.setProperty('--portrait-rotate-y', `${(x * 14).toFixed(2)}deg`);
    element.style.setProperty('--portrait-shift-x', `${(x * 18).toFixed(1)}px`);
    element.style.setProperty('--portrait-shift-y', `${(y * 18).toFixed(1)}px`);
  };
  const resetPortrait = () => {
    portraitBoundsRef.current = null;
    portraitRef.current?.style.setProperty('--portrait-rotate-x', '0deg');
    portraitRef.current?.style.setProperty('--portrait-rotate-y', '0deg');
    portraitRef.current?.style.setProperty('--portrait-shift-x', '0px');
    portraitRef.current?.style.setProperty('--portrait-shift-y', '0px');
  };
  return <section className="hero" id="top" aria-labelledby="hero-heading">
    <div className="hero-inner container">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />{t.heroEyebrow}</div>
        <h1 id="hero-heading">Abhipsa <em>Roy Choudhury</em><span className="period">.</span></h1>
        <p className="hero-role" aria-label={t.heroRole}><span className="hero-role-placeholder" aria-hidden="true">{t.heroRole}</span><span className="hero-role-typed" aria-hidden="true">{typedRole}</span></p>
        <p className="hero-intro">{t.heroIntro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">{t.viewProjects} <ArrowIcon /></a>
          <a className="button button-outline" href="./Abhipsa_Roy_Choudhury_Resume.pdf" download="Abhipsa_Roy_Choudhury_Resume.pdf">{t.downloadResume} <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M10 3v9m-4-4 4 4 4-4M4 13v4h12v-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="hero-contact" href="#contact">{t.contactMe} <ArrowIcon diagonal /></a>
        </div>
        <p className="hero-location"><span className="location-dot" /><span>{t.location}</span><span className="hero-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={t.githubAria} title="GitHub"><SocialIcon kind="github" /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.linkedinAria} title="LinkedIn"><SocialIcon kind="linkedin" /></a><a href={`mailto:${profile.email}`} aria-label={t.emailMe} title={t.emailMe}><SocialIcon kind="mail" /></a></span></p>
      </div>
      <div ref={portraitRef} className="hero-portrait" onPointerEnter={event => { if (event.pointerType === 'mouse') portraitBoundsRef.current = event.currentTarget.getBoundingClientRect(); }} onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
        <img src="./images/abhipsa-roy-choudhury.png" alt="Abhipsa Roy Choudhury" width="1254" height="1254" fetchPriority="high" />
        <p className="portrait-badge">{t.availability}</p>
      </div>
    </div>
    <a className={`hero-scroll-cue${showScrollCue ? '' : ' is-hidden'}`} href="#work" aria-label={interactiveCopy[language].scrollCue}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 3v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
  </section>;
}

function SectionHeading({ id, overline, title, intro }: { id?: string; overline: string; title: string; intro?: string }) {
  return <div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />{overline}</span><h2 id={id}>{title}</h2>{intro && <p>{intro}</p>}</div>;
}

function ProjectIndex() {
  const language = useLanguage();
  const t = useCopy();
  const { projects: shownProjects } = localizedContent[language];
  return <section className="work-index section-pad" id="work" aria-labelledby="work-heading">
    <div className="container">
      <div className="work-header"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />{t.selectedWork} / {String(shownProjects.length).padStart(2, '0')} {t.projectsPlural}</span><h2 id="work-heading">{t.workTitleA}<br /><em>{t.workTitleB}</em></h2></div><p className="work-lede reveal">{t.workLede}</p></div>
      <div className="project-grid">{shownProjects.map((project) => <a className={`project-card card-${project.visual} reveal`} key={project.id} href={projectHref(project.id)} aria-label={`${t.readCaseStudy} ${project.title}`}>
        <div className="card-top"><span>{project.number} / {String(shownProjects.length).padStart(2, '0')}</span><ArrowIcon diagonal /></div>
        <ProjectArtwork project={project} />
        <div className="card-copy"><span className="card-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><ul className="card-tags" aria-label={language === 'de' ? 'Technologien' : 'Technologies'}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><span className="card-action">{t.exploreCaseStudy} <ArrowIcon /></span></div>
      </a>)}</div>
    </div>
  </section>;
}

function Detail({ label, value, id }: { label: string; value: string; id: string }) {
  return <div className="detail story-detail" id={id}><h4>{label}</h4><p>{value}</p></div>;
}

function CaseStudy({ project }: { project: Project }) {
  const t = useCopy();
  const language = useLanguage();
  const c = interactiveCopy[language];
  const [activeVisualStep, setActiveVisualStep] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const storyIds = ['problem', 'architecture', 'features', 'challenge', 'solution'].map(step => `${project.id}-${step}`);
  const visualSteps = project.visual === 'unsupervised' ? null : c[project.visual];
  useEffect(() => {
    const update = () => {
      let current = 0;
      storyIds.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * .58) current = index;
      });
      setActiveStory(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [project.id]);
  return <article className="case-study" id={project.id} aria-labelledby={`${project.id}-title`}>
    <div className="case-study-top reveal"><div><span className="case-number">{t.caseStudy} {project.number} / {String(projects.length).padStart(2, '0')}</span><h1 id={`${project.id}-title`}>{project.title}</h1><p>{project.summary}</p></div><div className="case-tags" aria-label={language === 'de' ? 'Technologien' : 'Technologies'}>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    <figure className={`case-figure reveal${project.visual === 'unsupervised' ? ' case-figure-unsupervised' : project.visual === 'syspilot' ? ' case-figure-syspilot' : ''}`}><ProjectVisual kind={project.visual} activeStep={activeVisualStep} onHotspotSelect={project.visual === 'syspilot' ? setActiveVisualStep : undefined} /><figcaption>{project.visual === 'syspilot' ? t.sysPilotCaption : project.visual === 'unsupervised' ? t.unsupervisedCaption : `${t.diagramCaption} · ${project.visual === 'network' ? t.topologyCaption : t.notScreenshot}`}{project.visual !== 'syspilot' && <span className="mobile-hint"> · {t.diagramHint}</span>}</figcaption>{visualSteps && <div className="visual-explorer"><div className="visual-explorer-heading"><strong>{c.exploreVisual}</strong><span>{project.visual === 'syspilot' ? c.screenshotHint : c.diagramHint}</span></div><div className="visual-step-buttons" role="group" aria-label={c.exploreVisual}>{visualSteps.map((step, index) => <button key={step.title} type="button" className={activeVisualStep === index ? 'selected' : ''} aria-pressed={activeVisualStep === index} onClick={() => setActiveVisualStep(index)}><span>0{index + 1}</span>{step.title}</button>)}</div><p className="visual-step-description" aria-live="polite">{visualSteps[activeVisualStep].description}</p></div>}</figure>
    <div className="case-body reveal"><div className="case-sticky"><span className="case-label">{t.story}</span><p>{t.storyA}<br />{t.storyB}<span>.</span></p><nav className="story-nav" aria-label={t.story}>{c.storySteps.map((step, index) => <button key={step} type="button" className={activeStory === index ? 'selected' : ''} aria-current={activeStory === index ? 'step' : undefined} onClick={() => { setActiveStory(index); document.getElementById(storyIds[index])?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }}><span>0{index + 1}</span>{step}</button>)}</nav>{project.link && <a className="text-link" href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label}<ArrowIcon diagonal /></a>}</div><div className="detail-grid"><div className="detail detail-intro"><p>{project.overview}</p></div><Detail id={storyIds[0]} label={t.problem} value={project.problem} /><Detail id={storyIds[1]} label={t.architecture} value={project.architecture} /><div className="detail detail-features story-detail" id={storyIds[2]}><h4>{t.keyFeatures}</h4><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><Detail id={storyIds[3]} label={t.challenge} value={project.challenge} /><Detail id={storyIds[4]} label={t.solution} value={project.solution} /></div></div>
    {project.visual === 'ais' && <figure className="evidence-figure reveal"><div className="chart-scroll" role="region" aria-label={t.voyageRegion} tabIndex={0}><img src="./images/voyage-reconstructed-legs.jpg" width="1043" height="563" alt={t.voyageAlt} loading="lazy" /></div><figcaption>{t.voyageCaption}<span className="mobile-hint"> {t.tableHint}</span></figcaption></figure>}
    {project.visual === 'unsupervised' && <figure className="evidence-figure cluster-figure reveal"><div className="chart-scroll" role="region" aria-label={t.clusterRegion} tabIndex={0}><img src="./images/unsupervised-clusters.png" width="840" height="840" alt={t.clusterAlt} loading="lazy" /></div><figcaption>{t.clusterCaption}<span className="mobile-hint"> {t.plotHint}</span></figcaption></figure>}
    {project.visual === 'network' && <figure className="evidence-figure reveal"><div className="chart-scroll" role="region" aria-label={t.networkRegion} tabIndex={0}><img src="./images/network-routing-throughput.png" width="1800" height="960" alt={t.networkAlt} loading="lazy" /></div><figcaption>{t.networkCaptionA} <a href="https://github.com/Abhipsaroy1/Advanced-Networked-System/blob/main/lab2/results/ANS%20Lab2.pdf" target="_blank" rel="noopener noreferrer">{t.networkCaptionLink}</a>. {t.networkCaptionB}<span className="mobile-hint"> {t.chartHint}</span></figcaption></figure>}
  </article>;
}

function ProjectPage({ project }: { project: Project }) {
  const t = useCopy();
  const language = useLanguage();
  const shownProjects = localizedContent[language].projects;
  const nextProject = shownProjects[(shownProjects.indexOf(project) + 1) % shownProjects.length];
  return <section className="project-page case-studies" id="top" aria-labelledby={`${project.id}-title`}>
    <div className="container">
      <nav className="project-breadcrumb" aria-label={language === 'de' ? 'Brotkrumennavigation' : 'Breadcrumb'}><a href={homeHref('work')}><span aria-hidden="true">←</span> {t.backToProjects}</a><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
      <CaseStudy project={project} />
      <nav className="project-pagination" aria-label={language === 'de' ? 'Projektnavigation' : 'Project navigation'}>
        <a className="text-link" href={homeHref('work')}><span aria-hidden="true">←</span> {t.backToProjects}</a>
        <a className="next-project" href={projectHref(nextProject.id)}><span>{t.nextProject}</span><strong>{nextProject.title}</strong><ArrowIcon /></a>
      </nav>
    </div>
  </section>;
}

function About() {
  const t = useCopy();
  return <section className="about-section section-pad" id="about" aria-labelledby="about-heading"><div className="container about-layout"><SectionHeading id="about-heading" overline={t.aboutOverline} title={t.aboutTitle} /><div className="about-copy reveal"><p className="about-lead">{t.aboutLead}</p><p>{t.aboutBody}</p><div className="about-note"><span>{t.aboutNoteLabel}</span><p>{t.aboutNote}</p></div></div></div></section>;
}

function Experience() {
  const t = useCopy();
  const { experience } = localizedContent[useLanguage()];
  return <section className="experience-section section-pad" id="experience" aria-labelledby="experience-heading"><div className="container"><div className="experience-intro"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />{t.experienceOverline}</span><h2 id="experience-heading">{t.experienceTitleA}<br /><em>{t.experienceTitleB}</em></h2></div><p className="reveal">{t.experienceIntro}</p></div><div className="timeline">{experience.map((item, index) => <div className="timeline-item reveal" key={`${item.company}-${item.role}`}><div className="timeline-index">0{index + 1}</div><div className="timeline-main"><span>{item.company}</span><h3>{item.role}</h3><p>{item.description}</p></div><div className="timeline-date">{item.date}</div></div>)}</div></div></section>;
}

function Skills() {
  const t = useCopy();
  const language = useLanguage();
  const c = interactiveCopy[language];
  const { skillGroups, projects: shownProjects } = localizedContent[language];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const evidenceBySkill: Record<string, { kind: 'project'; id: string } | { kind: 'practice' }> = {
    '0-0': { kind: 'project', id: 'ais' }, '0-1': { kind: 'practice' }, '0-2': { kind: 'practice' },
    '1-1': { kind: 'project', id: 'ais' },
    '2-1': { kind: 'project', id: 'syspilot' }, '2-2': { kind: 'project', id: 'syspilot' },
    '3-0': { kind: 'project', id: 'networked-systems' }, '3-1': { kind: 'project', id: 'networked-systems' },
    '3-2': { kind: 'project', id: 'networked-systems' }, '3-4': { kind: 'project', id: 'networked-systems' },
    '3-5': { kind: 'project', id: 'networked-systems' },
  };
  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % skillGroups.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + skillGroups.length) % skillGroups.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = skillGroups.length - 1;
    else return;
    event.preventDefault();
    setSelectedIndex(nextIndex);
    setSelectedSkill(null);
    tabRefs.current[nextIndex]?.focus();
  };
  const selectedGroup = skillGroups[selectedIndex];
  const selectedEvidence = selectedSkill ? evidenceBySkill[selectedSkill] : null;
  const evidenceProject = selectedEvidence?.kind === 'project' ? shownProjects.find(project => project.id === selectedEvidence.id) : null;
  return <section className="skills-section section-pad" id="skills" aria-labelledby="skills-heading"><div className="container">
    <div className="skills-intro reveal"><span className="eyebrow"><span className="eyebrow-line" />{t.skillsOverline}</span><h2 id="skills-heading">{t.skillsTitleA} <em>{t.skillsTitleB}</em></h2><p>{t.skillsIntro}</p></div>
    <div className="skill-tabs" role="tablist" aria-label={t.skillsTabsLabel}>{skillGroups.map((group, index) => <button key={group.title} ref={node => { tabRefs.current[index] = node; }} type="button" id={`skill-tab-${index}`} role="tab" aria-selected={selectedIndex === index} aria-controls="skill-panel" tabIndex={selectedIndex === index ? 0 : -1} onClick={() => { setSelectedIndex(index); setSelectedSkill(null); }} onKeyDown={event => onTabKeyDown(event, index)}>{group.title}</button>)}</div>
    <div className="skill-cards" id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${selectedIndex}`} tabIndex={0}>{selectedGroup.skills.map((skill, index) => { const key = `${selectedIndex}-${index}`; const content = <><span className="skill-card-icon" aria-hidden="true">{selectedIndex === 0 ? '</>' : selectedIndex === 1 ? '{ }' : selectedIndex === 2 ? '✦' : '⌘'}</span><span className="skill-card-name">{skill}</span><span className="skill-card-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span></>; return evidenceBySkill[key] ? <button className={`skill-card skill-card-action${selectedSkill === key ? ' selected' : ''}`} key={key} type="button" aria-pressed={selectedSkill === key} onClick={() => setSelectedSkill(key)}>{content}</button> : <div className="skill-card" key={key}>{content}</div>; })}</div>
    <div className="skill-evidence" aria-live="polite">{selectedEvidence ? <><span className="skill-evidence-label">{selectedEvidence.kind === 'practice' ? c.codingPractice : c.appliedWork}</span><strong>{selectedEvidence.kind === 'practice' ? selectedGroup.skills[Number(selectedSkill?.split('-')[1])] : evidenceProject?.title}</strong><a href={selectedEvidence.kind === 'practice' ? profile.hackerrank : projectHref(evidenceProject?.id ?? '')} target={selectedEvidence.kind === 'practice' ? '_blank' : undefined} rel={selectedEvidence.kind === 'practice' ? 'noopener noreferrer' : undefined}>{selectedEvidence.kind === 'practice' ? c.viewProfile : c.seeCaseStudy}<ArrowIcon diagonal /></a></> : <p>{c.skillPrompt}</p>}</div>
    <div className="coding-practice reveal"><div><span className="eyebrow"><span className="eyebrow-line" />HACKERRANK</span><h3>{c.practiceTitle}</h3><p>{c.practiceIntro}</p><a className="text-link" href={profile.hackerrank} target="_blank" rel="noopener noreferrer">{c.viewProfile}<ArrowIcon diagonal /></a></div><div className="practice-badges">{['Java', 'SQL'].map(skill => <a key={skill} href={profile.hackerrank} target="_blank" rel="noopener noreferrer" aria-label={`${skill} ${c.badge} — ${c.viewProfile}`}><span className="practice-badge-icon" aria-hidden="true">{skill === 'Java' ? '{ }' : '⌁'}</span><strong>{skill}</strong><span>{c.badge}</span><ArrowIcon diagonal /></a>)}</div></div>
  </div></section>;
}

function Education() {
  const t = useCopy();
  return <section className="education-section section-pad" aria-labelledby="education-heading"><div className="container"><SectionHeading id="education-heading" overline={t.educationOverline} title={t.educationTitle} /><div className="education-grid"><div className="education-card reveal"><span className="education-type">{t.currentStudies}</span><h3>{t.mastersDegree}</h3><p>{t.mastersUniversity}</p><span className="education-date">{t.mastersStart}</span></div><div className="education-card reveal"><span className="education-type">{t.foundation}</span><h3>{t.bachelorsDegree}</h3><p>{t.bachelorsUniversity}</p><span className="education-date">2018–2022</span></div><div className="education-card leadership-card reveal"><span className="education-type">{t.leadership}</span><h3>{t.vicePresident}</h3><p>Indische Studierenden Gesellschaft</p><span className="education-date">{t.studentLeadership}</span></div></div></div></section>;
}

function Footer() {
  const t = useCopy();
  const links = [
    { label: t.footerHome, href: homeHref('top') },
    { label: t.about, href: homeHref('about') },
    { label: t.footerSkills, href: homeHref('skills') },
    { label: t.footerProjects, href: homeHref('work') },
    { label: t.experience, href: homeHref('experience') },
    { label: t.contact, href: '#contact' },
  ];
  return <footer className="site-footer" id="contact"><div className="container">
    <div className="footer-inner">
      <div className="footer-about"><a className="footer-brand" href={homeHref('top')}>{profile.name}</a><p>{t.footerBio}</p></div>
      <nav className="footer-links" aria-label={t.footerQuickLinks}><h2>{t.footerQuickLinks}</h2>{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <div className="footer-social"><h2>{t.footerSocial}</h2><div className="footer-social-links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={t.githubAria}><SocialIcon kind="github" /></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.linkedinAria}><SocialIcon kind="linkedin" /></a>
        <a href={`mailto:${profile.email}`} aria-label={t.emailMe}><SocialIcon kind="mail" /></a>
        <a className="footer-hackerrank" href={profile.hackerrank} target="_blank" rel="noopener noreferrer" aria-label="HackerRank profile">HR</a>
      </div></div>
    </div>
    <div className="footer-bottom">© {new Date().getFullYear()} {profile.name}. {t.footerRights}</div>
  </div></footer>;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [language, setLanguage] = useState<Language>(() => {
    try { return window.localStorage.getItem('portfolio-language') === 'de' ? 'de' : 'en'; } catch { return 'en'; }
  });
  const currentProject = localizedContent[language].projects.find(project => project.id === currentProjectId);

  useEffect(() => {
    if (currentProjectId) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setIsLoading(false), 2000);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isLoading]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = currentProject ? `${currentProject.title} | ${profile.name}` : ui[language].homeMeta;
    document.querySelector('meta[name="description"]')?.setAttribute('content', currentProject ? currentProject.summary : ui[language].homeDescription);
    try { window.localStorage.setItem('portfolio-language', language); } catch { /* Storage may be unavailable. */ }
  }, [language, currentProject]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const navigation = window.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const reloadingHome = !currentProjectId && navigation?.type === 'reload';
    const id = reloadingHome ? '' : decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      if (!id && currentProjectId) return;
      if (reloadingHome && window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
      const previous = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      if (!id) {
        window.scrollTo(0, 0);
        document.documentElement.style.scrollBehavior = previous;
        return;
      }
      const target = document.getElementById(id);
      if (!target) {
        document.documentElement.style.scrollBehavior = previous;
        return;
      }
      document.querySelectorAll<HTMLElement>('.reveal').forEach(element => element.classList.add('visible'));
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previous;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isLoading]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('has-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px 32px 0px' });
    elements.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); document.documentElement.classList.remove('has-reveal'); };
  }, []);

  return <LanguageContext.Provider value={language}>
    {isLoading && <div className="loading-screen" role="status" aria-live="polite"><div className="loading-content"><Mark /><span className="loading-name">Abhipsa Roy Choudhury</span><span className="loading-label">{ui[language].loading}</span><span className="loading-track" aria-hidden="true"><span /></span></div></div>}
    <div className={`site-shell${isLoading ? ' is-loading' : ''}`} aria-hidden={isLoading} inert={isLoading}>
      <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div><a className="skip-link" href="#main">{ui[language].skip}</a><Header onLanguageChange={setLanguage} /><main id="main">{currentProject ? <ProjectPage project={currentProject} /> : <><Hero /><ProjectIndex /><About /><Experience /><Skills /><Education /></>}</main><Footer />
    </div>
  </LanguageContext.Provider>;
}
