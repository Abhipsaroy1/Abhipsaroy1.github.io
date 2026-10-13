import { useEffect, useRef, useState } from 'react';
import { experience, profile, projects, skillGroups, type Project } from './content';
import './styles.css';

const projectHref = (id: string) => `./${id}.html`;
const currentProject = projects.find(project => window.location.pathname.endsWith(`/${project.id}.html`));
const homeHref = (id: string) => `${currentProject ? './index.html' : ''}#${id}`;
const skillHref = (href: string) => projects.some(project => href === `#${project.id}`) ? projectHref(href.slice(1)) : href;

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
  if (kind === 'unsupervised') return <div className="project-visual visual-unsupervised"><img src="./images/unsupervised-clusters.png" width="840" height="840" alt="Exploratory PCA scatter plot showing six color-coded K-means clusters for film and TV catalog records" loading="lazy" /></div>;
  return <div className={`project-visual visual-${kind}`} role="region" aria-label="Project diagram; scroll horizontally on small screens" tabIndex={0}>
    {kind === 'syspilot' && <SysPilotArt />}
    {kind === 'ais' && <AisArt />}
    {kind === 'stl' && <StlArt />}
    {kind === 'network' && <NetworkArt />}
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(currentProject ? 'work' : 'top');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useEffect(() => {
    if (currentProject) return;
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
  return <header className="site-header">
    <div className="header-inner container">
      <a className="brand" href={homeHref('top')} onClick={close} aria-label="Abhipsa Roy Choudhury, home"><Mark /><span>Abhipsa <span className="brand-surname">Roy Choudhury</span></span></a>
      <button ref={menuButtonRef} className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span /><span /></button>
      <nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        <a href={homeHref('work')} onClick={close} aria-current={active === 'work' ? 'location' : undefined}>Work</a><a href={homeHref('about')} onClick={close} aria-current={active === 'about' ? 'location' : undefined}>About</a><a href={homeHref('experience')} onClick={close} aria-current={active === 'experience' ? 'location' : undefined}>Experience</a><a href={homeHref('contact')} onClick={close} aria-current={active === 'contact' ? 'location' : undefined}>Contact</a>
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
        <h1 id="hero-heading">Building practical <em>AI tools</em> for engineering workflows<span className="period">.</span></h1>
        <p className="hero-intro">I’m Abhipsa Roy Choudhury, a computer engineering master’s student focused on making complex systems more useful. I bring together AI workflows, data engineering, and software development with experience coordinating technical work across teams.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">View projects <ArrowIcon /></a>
          <a className="button button-outline" href="./Abhipsa_Roy_Choudhury_Resume.pdf" download="Abhipsa_Roy_Choudhury_Resume.pdf">Download résumé <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M10 3v9m-4-4 4 4 4-4M4 13v4h12v-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          <a className="hero-contact" href="#contact">Contact me <ArrowIcon diagonal /></a>
        </div>
        <p className="hero-location"><span className="location-dot" /><span>{profile.location}</span></p>
      </div>
      <div className="hero-portrait">
        <img src="./images/abhipsa-roy-choudhury.png" alt="Abhipsa Roy Choudhury" width="1254" height="1254" fetchPriority="high" />
        <p className="portrait-badge">Open to working student and early career roles</p>
      </div>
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
      <div className="work-header"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />SELECTED WORK / {String(projects.length).padStart(2, '0')} PROJECTS</span><h2 id="work-heading">Projects with a<br /><em>purpose.</em></h2></div><p className="work-lede reveal">Across these projects, I turn difficult technical work into tools and data people can use.</p></div>
      <div className="project-grid">{projects.map((project) => <a className={`project-card card-${project.visual} reveal`} key={project.id} href={projectHref(project.id)} aria-label={`Read ${project.title} case study`}>
        <div className="card-top"><span>{project.number} / {String(projects.length).padStart(2, '0')}</span><ArrowIcon diagonal /></div>
        <ProjectArtwork project={project} />
        <div className="card-copy"><span className="card-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><ul className="card-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><span className="card-action">Explore case study <ArrowIcon /></span></div>
      </a>)}</div>
    </div>
  </section>;
}

function DetailCard({ label, value }: { label: string; value: string }) {
  return <section className="project-detail-card"><h2>{label}</h2><p>{value}</p></section>;
}

function CaseStudy({ project }: { project: Project }) {
  return <article className="case-study" id={project.id} aria-labelledby={`${project.id}-title`}>
    <div className="case-study-top reveal"><div><span className="case-number">CASE STUDY {project.number} / {String(projects.length).padStart(2, '0')}</span><h1 id={`${project.id}-title`}>{project.title}</h1><p>{project.summary}</p></div><div className="case-tags" aria-label="Technologies">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    <figure className="case-figure reveal"><ProjectVisual kind={project.visual} /><figcaption>{project.visual === 'unsupervised' ? 'Exploratory PCA view of a six-cluster K-means experiment from the case study.' : `Conceptual diagram of the project workflow · ${project.visual === 'network' ? 'Topology schematic' : 'Not a product screenshot'}`}<span className="mobile-hint">{project.visual === 'unsupervised' ? '' : ' · Scroll or swipe to explore diagram'}</span></figcaption></figure>
    <div className="project-details reveal">
      <p className="project-overview">{project.overview}</p>
      <div className="project-detail-pair"><DetailCard label="Problem" value={project.problem} /><DetailCard label="Architecture" value={project.architecture} /></div>
      <section className="project-feature-list"><h2>Key Features</h2><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
      <div className="project-detail-pair"><DetailCard label="Challenge" value={project.challenge} /><DetailCard label="Solution" value={project.solution} /></div>
      {project.link && <a className="project-source-link" href={project.link.url} target="_blank" rel="noopener noreferrer">{project.link.label}<ArrowIcon diagonal /></a>}
    </div>
    {project.visual === 'ais' && <figure className="evidence-figure reveal"><div className="chart-scroll" role="region" aria-label="Reconstructed voyage legs table; scroll horizontally on small screens" tabIndex={0}><img src="./images/voyage-reconstructed-legs.jpg" width="1043" height="563" alt="Sample table of reconstructed port-to-port voyages, with origin, destination, start and stop times, and calculated transit durations" loading="lazy" /></div><figcaption>A sample of the reconstructed voyage legs and transit durations from the project presentation.<span className="mobile-hint"> Scroll or swipe to explore the table.</span></figcaption></figure>}
    {project.visual === 'network' && <figure className="evidence-figure reveal"><div className="chart-scroll" role="region" aria-label="Measured routing throughput chart; scroll horizontally on small screens" tabIndex={0}><img src="./images/network-routing-throughput.png" width="1800" height="960" alt="Bar chart of aggregate throughput for shortest-path, two-level, and ECMP routing in six Mininet traffic scenarios. Two-level routing leads clearly in scenario F; ECMP leads in scenarios B, C, and D." loading="lazy" /></div><figcaption>Measured aggregate throughput in the <a href="https://github.com/Abhipsaroy1/Advanced-Networked-System/blob/main/lab2/results/ANS%20Lab2.pdf" target="_blank" rel="noopener noreferrer">repository’s Mininet lab report</a>. In the structured 16-flow scenario F, two-level routing averaged 155.60 Mbps, compared with 74.81 Mbps for ECMP and 50.50 Mbps for shortest path.<span className="mobile-hint"> Scroll or swipe to explore the chart.</span></figcaption></figure>}
  </article>;
}

function ProjectPage({ project }: { project: Project }) {
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  return <section className="project-page case-studies" id="top" aria-labelledby={`${project.id}-title`}>
    <div className="container">
      <nav className="project-breadcrumb" aria-label="Breadcrumb"><a href={homeHref('work')}><span aria-hidden="true">←</span> Back to projects</a><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
      <CaseStudy project={project} />
      <nav className="project-pagination" aria-label="Project navigation">
        <a className="text-link" href={homeHref('work')}><span aria-hidden="true">←</span> Back to projects</a>
        <a className="next-project" href={projectHref(nextProject.id)}><span>Next project</span><strong>{nextProject.title}</strong><ArrowIcon /></a>
      </nav>
    </div>
  </section>;
}

function About() {
  return <section className="about-section section-pad" id="about" aria-labelledby="about-heading"><div className="container about-layout"><SectionHeading id="about-heading" overline="ABOUT / APPROACH" title="Curiosity, with a systems view." /><div className="about-copy reveal"><p className="about-lead">I enjoy the space where a messy engineering problem becomes a clear workflow.</p><p>That might mean shaping prompts for a modeling assistant, reconstructing useful voyage records from raw data, or comparing routing behavior under different traffic patterns. I care about the technical details and about making the result understandable to the people who will use it.</p><div className="about-note"><span>WHERE I WORK BEST</span><p>Cross-functional teams, practical prototypes, and problems that need both careful engineering and clear communication.</p></div></div></div></section>;
}

function Experience() {
  return <section className="experience-section section-pad" id="experience" aria-labelledby="experience-heading"><div className="container"><div className="experience-intro"><div className="section-heading reveal"><span className="eyebrow"><span className="eyebrow-line" />EXPERIENCE</span><h2 id="experience-heading">Built in teams.<br /><em>Grounded in delivery.</em></h2></div><p className="reveal">Industry experience in development, validation, data work, and the documentation that keeps teams aligned.</p></div><div className="timeline">{experience.map((item, index) => <div className="timeline-item reveal" key={`${item.company}-${item.role}`}><div className="timeline-index">0{index + 1}</div><div className="timeline-main"><span>{item.company}</span><h3>{item.role}</h3><p>{item.description}</p></div><div className="timeline-date">{item.date}</div></div>)}</div></div></section>;
}

function Skills() {
  return <section className="skills-section section-pad" aria-labelledby="skills-heading"><div className="container skills-layout"><div className="skills-intro reveal"><span className="eyebrow"><span className="eyebrow-line" />CAPABILITIES</span><h2 id="skills-heading">A toolkit shaped<br />by the <em>work.</em></h2><p>Skills are most useful in context. These are the areas I keep applying across projects and teams.</p></div><div className="skills-list">{skillGroups.map((group, i) => <a className="skill-row reveal" href={skillHref(group.href)} key={group.title}><span className="skill-index">0{i + 1}</span><span className="skill-main"><strong>{group.title}</strong><span>{group.skills}</span><small>{group.proof}</small></span><ArrowIcon diagonal /></a>)}</div></div></section>;
}

function Education() {
  return <section className="education-section section-pad" aria-labelledby="education-heading"><div className="container"><SectionHeading id="education-heading" overline="EDUCATION & LEADERSHIP" title="Always learning. Always connecting." /><div className="education-grid"><div className="education-card reveal"><span className="education-type">CURRENT STUDIES</span><h3>M.Sc. Computer Engineering</h3><p>Paderborn University</p><span className="education-date">Started October 2024</span></div><div className="education-card reveal"><span className="education-type">FOUNDATION</span><h3>B.Tech. Electronics & Communication Engineering</h3><p>Silicon Institute of Technology</p><span className="education-date">2018–2022</span></div><div className="education-card leadership-card reveal"><span className="education-type">LEADERSHIP</span><h3>Vice President</h3><p>Indische Studierenden Gesellschaft</p><span className="education-date">Student community leadership</span></div></div></div></section>;
}

function Contact() {
  return <section className="contact-section section-pad" id="contact" aria-labelledby="contact-heading"><div className="container contact-layout"><div className="reveal"><span className="eyebrow"><span className="eyebrow-line" />LET'S CONNECT</span><h2 id="contact-heading">Have an engineering<br />problem in mind<span>?</span></h2><p>I’m open to working student and early career opportunities in AI engineering, agents, data engineering, and software development.</p></div><div className="contact-actions reveal"><a className="contact-email" href={`mailto:${profile.email}`}><span>Email me</span><strong>{profile.email}</strong><ArrowIcon diagonal /></a><div className="social-links"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowIcon diagonal /></a></div></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><a className="footer-brand" href={homeHref('top')}><Mark /><span>Abhipsa Roy Choudhury</span></a><span>Built with intention. Based in Germany.</span><a href="#top" className="back-to-top">Back to top ↑</a></div></footer>;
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

  return <><div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{currentProject ? <ProjectPage project={currentProject} /> : <><Hero /><ProjectIndex /><About /><Experience /><Skills /><Education /><Contact /></>}</main><Footer /></>;
}
