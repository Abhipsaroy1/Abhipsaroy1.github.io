import { useEffect, useRef, useState } from 'react';
import { experience, profile, projects, skillGroups, type Project } from './content';
import './styles.css';

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4.5 15.5 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

function NetworkGraphic() {
  return (
    <svg className="hero-graphic" viewBox="0 0 560 560" role="img" aria-label="Illustration linking AI, data, and engineering systems">
      <defs>
        <radialGradient id="heroGlow"><stop stopColor="#347f83" stopOpacity=".26" /><stop offset="1" stopColor="#347f83" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="280" cy="280" r="250" fill="url(#heroGlow)" />
      <circle cx="280" cy="280" r="195" className="orbit" />
      <circle cx="280" cy="280" r="132" className="orbit orbit-inner" />
      <path className="hero-connector" d="M280 280 101 170M280 280 448 149M280 280 464 398M280 280 124 413" />
      <path className="hero-connector faint" d="M101 170 448 149M448 149 464 398M464 398 124 413M124 413 101 170" />
      <circle cx="280" cy="280" r="80" fill="#092b37" stroke="#66d6cb" strokeWidth="2" />
      <circle cx="280" cy="280" r="69" fill="none" stroke="#66d6cb" strokeOpacity=".22" />
      <text x="280" y="268" textAnchor="middle" className="hero-center-sm">ENGINEERING</text>
      <text x="280" y="296" textAnchor="middle" className="hero-center-lg">workflows</text>
      <g className="hero-node"><circle cx="101" cy="170" r="47" /><text x="101" y="175" textAnchor="middle">AI tools</text></g>
      <g className="hero-node"><circle cx="448" cy="149" r="47" /><text x="448" y="154" textAnchor="middle">Data</text></g>
      <g className="hero-node"><circle cx="464" cy="398" r="47" /><text x="464" y="403" textAnchor="middle">Systems</text></g>
      <g className="hero-node"><circle cx="124" cy="413" r="47" /><text x="124" y="418" textAnchor="middle">Software</text></g>
      <circle cx="200" cy="229" r="4" className="signal" /><circle cx="363" cy="214" r="4" className="signal" /><circle cx="362" cy="335" r="4" className="signal" /><circle cx="209" cy="348" r="4" className="signal" />
    </svg>
  );
}

function SysPilotArt() {
  return <svg viewBox="0 0 720 420" role="img" aria-label="Conceptual SysPilot workflow from natural language through prompts and tools to SysML v2 with diagnostics">
    <defs><marker id="arr-sys" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7" fill="#75d6c9" /></marker></defs>
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">SYS PILOT / MODELING WORKFLOW</text>
    <rect x="37" y="142" width="173" height="130" rx="13" className="diagram-box" />
    <text x="56" y="177" className="diagram-small">01 / INPUT</text><text x="56" y="208" className="diagram-title">Natural</text><text x="56" y="237" className="diagram-title">language</text>
    <path d="M219 208h54" className="diagram-arrow" markerEnd="url(#arr-sys)" />
    <rect x="282" y="112" width="170" height="190" rx="13" className="diagram-box center" />
    <text x="301" y="145" className="diagram-small">02 / ORCHESTRATE</text><text x="301" y="183" className="diagram-title">Prompts</text><text x="301" y="215" className="diagram-title">+ MCP tools</text>
    <path d="M303 239h125" className="diagram-fine" /><text x="303" y="264" className="diagram-note">agent workflow</text>
    <path d="M461 208h54" className="diagram-arrow" markerEnd="url(#arr-sys)" />
    <rect x="525" y="142" width="157" height="130" rx="13" className="diagram-box" />
    <text x="544" y="177" className="diagram-small">03 / OUTPUT</text><text x="544" y="211" className="diagram-title">SysML v2</text><text x="544" y="239" className="diagram-note">+ diagnostics</text>
    <text x="38" y="377" className="diagram-footer">PROJECT GROUP PROTOTYPE · ILLUSTRATIVE FLOW</text>
  </svg>;
}

function AisArt() {
  return <svg viewBox="0 0 720 420" role="img" aria-label="Illustrative AIS vessel tracks connecting ports and producing voyage legs">
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">AIS / VOYAGE RECONSTRUCTION</text>
    <path d="M78 301c62-44 68-153 178-156 99-3 114 172 222 113 48-26 75-125 160-130" fill="none" stroke="#68d2c7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
    <path d="M78 301c80-9 148 45 239 19 89-26 197-98 321-192" fill="none" stroke="#b7d7d3" strokeOpacity=".46" strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
    <g className="port"><circle cx="78" cy="301" r="15" /><circle cx="78" cy="301" r="5" /><text x="45" y="344">PORT A</text></g>
    <g className="port"><circle cx="256" cy="145" r="15" /><circle cx="256" cy="145" r="5" /><text x="224" y="115">PORT B</text></g>
    <g className="port"><circle cx="478" cy="258" r="15" /><circle cx="478" cy="258" r="5" /><text x="446" y="299">PORT C</text></g>
    <g className="port"><circle cx="638" cy="128" r="15" /><circle cx="638" cy="128" r="5" /><text x="606" y="97">PORT D</text></g>
    <rect x="29" y="64" width="177" height="41" rx="20" className="diagram-pill" /><text x="49" y="90" className="diagram-stat">≈1M AIS messages</text>
    <rect x="509" y="340" width="176" height="41" rx="20" className="diagram-pill" /><text x="531" y="366" className="diagram-stat">15 vessel IDs</text>
    <text x="33" y="389" className="diagram-footer">RAW POSITIONS → CLEAN PORT DATA → VOYAGE LEGS</text>
  </svg>;
}

function StlArt() {
  return <svg viewBox="0 0 720 420" role="img" aria-label="Conceptual pipeline from text prompt to structured features, generated Python, and STL mesh">
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">AI → 3D / GENERATION PIPELINE</text>
    <g className="stl-step"><rect x="37" y="152" width="132" height="100" rx="12" /><text x="55" y="187" className="diagram-small">01 / DESCRIBE</text><text x="55" y="221" className="diagram-title">Prompt</text></g>
    <path d="M180 202h41" className="diagram-arrow" /><g className="stl-step"><rect x="229" y="152" width="145" height="100" rx="12" /><text x="246" y="187" className="diagram-small">02 / STRUCTURE</text><text x="246" y="221" className="diagram-title">Features</text></g>
    <path d="M385 202h40" className="diagram-arrow" /><g className="stl-step"><rect x="433" y="152" width="111" height="100" rx="12" /><text x="451" y="187" className="diagram-small">03 / RUN</text><text x="451" y="221" className="diagram-title">Python</text></g>
    <path d="M555 202h28" className="diagram-arrow" />
    <g className="mesh" transform="translate(583 139)"><path d="M43 0 84 23v60L43 107 0 83V23Z M43 0v55m0 52V55M0 23l43 32 41-32M0 83l43-28 41 28M0 23l84 60M84 23 0 83" /><text x="42" y="141" textAnchor="middle" className="diagram-note">STL</text></g>
    <text x="37" y="367" className="diagram-footer">AZURE OPENAI · FASTAPI · CELERY · REDIS · SUPABASE</text>
    <text x="37" y="391" className="diagram-footer muted">PROTOTYPE / ILLUSTRATIVE FLOW</text>
  </svg>;
}

function NetworkArt() {
  const top = [180, 540]; const middle = [90, 270, 450, 630]; const bottom = [48, 133, 227, 312, 408, 493, 587, 672];
  return <svg viewBox="0 0 720 420" role="img" aria-label="Schematic fat-tree network showing multiple routes between hosts">
    <g className="diagram-grid"><path d="M0 70H720M0 140H720M0 210H720M0 280H720M0 350H720M90 0V420M180 0V420M270 0V420M360 0V420M450 0V420M540 0V420M630 0V420" /></g>
    <text x="36" y="42" className="diagram-kicker">SDN / FAT-TREE ROUTING LAB</text>
    <g className="network-edges">{middle.map((x, i) => <g key={x}><path d={`M${top[i < 2 ? 0 : 1]} 113 ${x} 208`} /><path d={`M${top[i < 2 ? 1 : 0]} 113 ${x} 208`} /></g>)}{bottom.map((x, i) => <path key={x} d={`M${middle[Math.floor(i / 2)]} 208 ${x} 305`} />)}</g>
    <path className="network-route route-one" d="M48 305 90 208 180 113 450 208 408 305" />
    <path className="network-route route-two" d="M48 305 90 208 540 113 450 208 408 305" />
    <g className="network-node">{top.map(x => <circle key={x} cx={x} cy="113" r="16" />)}{middle.map(x => <circle key={x} cx={x} cy="208" r="14" />)}{bottom.map(x => <circle key={x} cx={x} cy="305" r="10" />)}</g>
    <text x="36" y="379" className="diagram-footer">RYU · OPENFLOW 1.3 · MININET · ECMP</text>
    <text x="591" y="379" className="diagram-footer">SCHEMATIC</text>
  </svg>;
}

function ProjectVisual({ kind }: { kind: Project['visual'] }) {
  return <div className={`project-visual visual-${kind}`} role="region" aria-label="Project diagram; scroll horizontally on small screens" tabIndex={0}>
    {kind === 'syspilot' && <SysPilotArt />}
    {kind === 'ais' && <AisArt />}
    {kind === 'stl' && <StlArt />}
    {kind === 'network' && <NetworkArt />}
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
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
  return <header className="site-header">
    <div className="header-inner container">
      <a className="brand" href="#top" onClick={close} aria-label="Abhipsa Roy Choudhury, back to top"><Mark /><span>Abhipsa <span className="brand-surname">Roy Choudhury</span></span></a>
      <button ref={menuButtonRef} className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span /><span /></button>
      <nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        <a href="#work" onClick={close}>Work</a><a href="#about" onClick={close}>About</a><a href="#experience" onClick={close}>Experience</a><a href="#contact" onClick={close}>Contact</a>
        <a className="nav-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile, opens in a new tab"><span>in</span><ArrowIcon diagonal /></a>
      </nav>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" id="top" aria-labelledby="hero-heading">
    <div className="hero-inner container">
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />AI ENGINEERING · DATA · SOFTWARE</div>
        <h1 id="hero-heading">Building practical<br /><em>AI tools</em> for<br />engineering workflows<span className="period">.</span></h1>
        <p className="hero-intro">I’m Abhipsa Roy Choudhury, a computer engineering master’s student focused on making complex systems more useful. I bring together AI workflows, data engineering, and software development with experience coordinating technical work across teams.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">View projects <ArrowIcon /></a><a className="button button-ghost" href="#contact">Contact me <ArrowIcon diagonal /></a></div>
        <p className="hero-location"><span className="location-dot" /><span>{profile.location}</span><span className="hero-location-divider" /><span>Open to working student and early career roles</span></p>
      </div>
      <div className="hero-art" aria-hidden="false"><div className="hero-art-frame"><NetworkGraphic /></div><span className="art-index">FIG 01 — CONNECTED PRACTICE</span></div>
    </div>
    <div className="hero-bottom container"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 05</span></div>
  </section>;
}

function SectionHeading({ id, overline, title, intro }: { id?: string; overline: string; title: string; intro?: string }) {
  return <div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />{overline}</span><h2 id={id}>{title}</h2>{intro && <p>{intro}</p>}</div>;
}

function ProjectIndex() {
  return <section className="work-index section-pad" id="work" aria-labelledby="work-heading">
    <div className="container">
      <div className="work-header"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />SELECTED WORK / FOUR PROJECTS</span><h2 id="work-heading">Projects with a<br /><em>purpose.</em></h2></div><p className="work-lede reveal">Four projects, one common thread: turning difficult technical work into tools and data people can use.</p></div>
      <div className="project-grid">{projects.map((project) => <a className={`project-card card-${project.visual} reveal`} key={project.id} href={`#${project.id}`} aria-label={`Read ${project.title} case study`}>
        <div className="card-top"><span>{project.number} / 04</span><ArrowIcon diagonal /></div>
        <div className="card-motif" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="card-copy"><span className="card-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><span className="card-action">Explore case study <ArrowIcon /></span></div>
      </a>)}</div>
    </div>
  </section>;
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="detail"><h4>{label}</h4><p>{value}</p></div>;
}

function CaseStudy({ project }: { project: Project }) {
  return <article className="case-study" id={project.id} aria-labelledby={`${project.id}-title`}>
    <div className="case-study-top reveal"><div><span className="case-number">CASE STUDY {project.number} / 04</span><h3 id={`${project.id}-title`}>{project.title}</h3><p>{project.summary}</p></div><div className="case-tags" aria-label="Technologies">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    <figure className="case-figure reveal"><ProjectVisual kind={project.visual} /><figcaption>Conceptual diagram of the project workflow · {project.visual === 'network' ? 'Topology schematic' : 'Not a product screenshot'}<span className="mobile-hint"> · Scroll or swipe to explore diagram</span></figcaption></figure>
    {project.visual === 'network' && <figure className="evidence-figure reveal"><div className="chart-scroll" role="region" aria-label="Measured routing throughput chart; scroll horizontally on small screens" tabIndex={0}><img src="/images/network-routing-throughput.png" alt="Bar chart of aggregate throughput for shortest-path, two-level, and ECMP routing in six Mininet traffic scenarios. Two-level routing leads clearly in scenario F; ECMP leads in scenarios B, C, and D." loading="lazy" /></div><figcaption>Measured aggregate throughput in the <a href="https://github.com/Abhipsaroy1/Advanced-Networked-System/blob/main/lab2/results/ANS%20Lab2.pdf" target="_blank" rel="noopener noreferrer">repository’s Mininet lab report</a>. In the structured 16-flow scenario F, two-level routing averaged 155.60 Mbps, compared with 74.81 Mbps for ECMP and 50.50 Mbps for shortest path.<span className="mobile-hint"> Scroll or swipe to explore the chart.</span></figcaption></figure>}
    <div className="case-body reveal"><div className="case-sticky"><span className="case-label">THE STORY</span><p>From problem<br />to practice<span>.</span></p>{project.link && <a className="text-link" href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label}<ArrowIcon diagonal /></a>}</div><div className="detail-grid"><Detail label="The problem" value={project.problem} /><Detail label="The approach" value={project.approach} /><Detail label="My contribution" value={project.contribution} /><Detail label="The result" value={project.result} /><div className="detail detail-limit"><h4>Scope & limitations</h4><p>{project.limitation}</p></div></div></div>
  </article>;
}

function WorkDetails() {
  return <section className="case-studies section-pad" aria-labelledby="case-studies-heading"><div className="container"><div className="case-studies-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />A CLOSER LOOK</span><h2 id="case-studies-heading">How the work<br /><em>took shape.</em></h2><p>Each case study separates the wider project from my own contribution and the evidence available today.</p></div>{projects.map(project => <CaseStudy key={project.id} project={project} />)}</div></section>;
}

function About() {
  return <section className="about-section section-pad" id="about" aria-labelledby="about-heading"><div className="container about-layout"><SectionHeading id="about-heading" overline="ABOUT / APPROACH" title="Curiosity, with a systems view." /><div className="about-copy reveal"><p className="about-lead">I enjoy the space where a messy engineering problem becomes a clear workflow.</p><p>That might mean shaping prompts for a modeling assistant, reconstructing useful voyage records from raw data, or comparing routing behavior under different traffic patterns. I care about the technical details and about making the result understandable to the people who will use it.</p><div className="about-note"><span>WHERE I WORK BEST</span><p>Cross-functional teams, practical prototypes, and problems that need both careful engineering and clear communication.</p></div></div></div></section>;
}

function Experience() {
  return <section className="experience-section section-pad" id="experience" aria-labelledby="experience-heading"><div className="container"><div className="experience-intro"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />EXPERIENCE</span><h2 id="experience-heading">Built in teams.<br /><em>Grounded in delivery.</em></h2></div><p className="reveal">Industry experience in development, validation, data work, and the documentation that keeps teams aligned.</p></div><div className="timeline">{experience.map((item, index) => <div className="timeline-item reveal" key={`${item.company}-${item.role}`}><div className="timeline-index">0{index + 1}</div><div className="timeline-main"><span>{item.company}</span><h3>{item.role}</h3><p>{item.description}</p></div><div className="timeline-date">{item.date}</div></div>)}</div></div></section>;
}

function Skills() {
  return <section className="skills-section section-pad" aria-labelledby="skills-heading"><div className="container skills-layout"><div className="skills-intro reveal"><span className="eyebrow"><span className="eyebrow-line" />CAPABILITIES</span><h2 id="skills-heading">A toolkit shaped<br />by the <em>work.</em></h2><p>Skills are most useful in context. These are the areas I keep applying across projects and teams.</p></div><div className="skills-list">{skillGroups.map((group, i) => <a className="skill-row reveal" href={group.href} key={group.title}><span className="skill-index">0{i + 1}</span><span className="skill-main"><strong>{group.title}</strong><span>{group.skills}</span><small>{group.proof}</small></span><ArrowIcon diagonal /></a>)}</div></div></section>;
}

function Education() {
  return <section className="education-section section-pad" aria-labelledby="education-heading"><div className="container"><SectionHeading id="education-heading" overline="EDUCATION & LEADERSHIP" title="Always learning. Always connecting." /><div className="education-grid"><div className="education-card reveal"><span className="education-type">CURRENT STUDIES</span><h3>M.Sc. Computer Engineering</h3><p>Paderborn University</p><span className="education-date">Started October 2024</span></div><div className="education-card reveal"><span className="education-type">FOUNDATION</span><h3>B.Tech. Electronics & Communication Engineering</h3><p>Silicon Institute of Technology</p><span className="education-date">2018–2022</span></div><div className="education-card leadership-card reveal"><span className="education-type">LEADERSHIP</span><h3>Vice President</h3><p>Indische Studierenden Gesellschaft</p><span className="education-date">Student community leadership</span></div></div></div></section>;
}

function Contact() {
  return <section className="contact-section section-pad" id="contact" aria-labelledby="contact-heading"><div className="container contact-layout"><div className="reveal"><span className="eyebrow"><span className="eyebrow-line" />LET'S CONNECT</span><h2 id="contact-heading">Have an engineering<br />problem in mind<span>?</span></h2><p>I’m open to working student and early career opportunities in AI engineering, agents, data engineering, and software development.</p></div><div className="contact-actions reveal"><a className="contact-email" href={`mailto:${profile.email}`}><span>Email me</span><strong>{profile.email}</strong><ArrowIcon diagonal /></a><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon diagonal /></a></div></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><a className="footer-brand" href="#top"><Mark /><span>Abhipsa Roy Choudhury</span></a><span>Built with intention. Based in Germany.</span><a href="#top" className="back-to-top">Back to top ↑</a></div></footer>;
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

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
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      document.querySelectorAll<HTMLElement>('.reveal').forEach(element => element.classList.add('visible'));
      const previous = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      target.scrollIntoView({ block: 'start', behavior: 'auto' });
      document.documentElement.style.scrollBehavior = previous;
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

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

  return <><div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><ProjectIndex /><WorkDetails /><About /><Experience /><Skills /><Education /><Contact /></main><Footer /></>;
}
