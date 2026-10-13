export type Project = {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  visual: 'syspilot' | 'ais' | 'unsupervised' | 'stl' | 'network';
  tags: string[];
  overview: string;
  problem: string;
  architecture: string;
  features: string[];
  challenge: string;
  solution: string;
  cardImage?: { src: string; alt: string };
  link?: { label: string; url: string };
};

export const profile = {
  name: 'Abhipsa Roy Choudhury',
  email: 'abhipsaroy1104@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhipsa-roy-choudhury-9b221a190/',
  github: 'https://github.com/Abhipsaroy1',
  location: 'Based in Germany',
};

export const projects: Project[] = [
  {
    id: 'syspilot',
    number: '01',
    category: 'AI agents · Model-based engineering',
    title: 'SysPilot',
    summary: 'A VS Code assistant for creating and refining SysML v2 models with AI.',
    visual: 'syspilot',
    tags: ['SysML v2', 'VS Code', 'MCP', 'Prompt engineering'],
    cardImage: { src: './images/Syspilot.png', alt: 'SysPilot extension, SysML v2 editor, and assistant sidebar in VS Code' },
    overview: 'SysPilot is an AI-assisted modeling platform for Model-Based Systems Engineering. As project manager, I helped design inline chat and prompts for SysML v2 reference, requirements, sequence, analysis, trade-off, and calculation workflows. The wider agent and MCP integration were team efforts.',
    problem: 'Manual SysML v2 modeling takes time and can produce inconsistent or invalid models during repeated edits.',
    architecture: 'A VS Code extension connects the assistant to an agent, local file tools, and an MCP server with model-specific generators. SysIDE supplies language support, diagnostics, and visualization.',
    features: [
      'Create, edit, delete, and explain SysML v2 models through in-editor chat.',
      'Generate requirements, activity, sequence, structure, state, use case, verification, analysis, calculation, trade-off, and view models.',
      'Use PDF input, inline assistance, session history, and configurable settings.',
      'Inspect agent actions and check generated models with SysIDE validation and visualization.',
    ],
    challenge: 'AI-generated models can be inaccurate or inconsistent, and model quality depends on domain context and engineer review.',
    solution: 'Model-specific prompts and MCP tools guide generation while editor diagnostics support iterative correction. The project remains a prototype whose output needs human review.',
  },
  {
    id: 'ais',
    number: '02',
    category: 'Data engineering · Maritime analytics',
    title: 'AIS voyage reconstruction',
    summary: 'Turning raw vessel messages into clean, port-to-port voyage legs ready for analysis.',
    visual: 'ais',
    tags: ['Python', 'pandas', 'Data cleaning', 'AIS'],
    overview: 'I built a data preparation and voyage reconstruction pipeline that turns approximately one million AIS messages across 15 vessel IDs into structured origin-to-destination legs. The resulting data is a foundation for later ETA analysis.',
    problem: 'Raw vessel positions do not directly reveal reliable port calls, trip boundaries, or transit times.',
    architecture: 'A Python and pandas pipeline joins AIS and port-reference data, validates vessel IDs, timestamps, and positions, standardizes port names with FuzzyWuzzy and spaCy, then orders records by vessel and time.',
    features: [
      'Clean duplicate, invalid, and irregular AIS records before analysis.',
      'Normalize incomplete or inconsistent port labels against reference data.',
      'Identify consecutive port calls for each vessel and reconstruct voyage legs.',
      'Calculate origin and destination times and transit duration for each leg.',
    ],
    challenge: 'High-volume tracking data and inconsistent port labels made it difficult to locate trustworthy voyage boundaries.',
    solution: 'The pipeline produced one analysis-ready row per port-to-port leg, including transit duration. ETA prediction was planned as future work; no predictive model was trained in this phase.',
  },
  {
    id: 'unsupervised',
    number: '03',
    category: 'Data science · Exploratory analysis',
    title: 'Unsupervised Learning & Outlier Analysis',
    summary: 'Exploring rating outliers and genre-aware clusters across 5,850 film and TV titles.',
    visual: 'unsupervised',
    tags: ['R', 'tidyverse', 'K-means', 'PCA'],
    cardImage: { src: './images/unsupervised-overview.svg', alt: 'Conceptual flow from catalog data through outlier checks and genre-aware clustering to exploratory patterns' },
    overview: 'An R case study that joins streaming catalog and cast data to explore rating distributions, unusual titles and actors, and groups of films and shows by runtime and genre. The clustering results are exploratory.',
    problem: 'Mixed metadata, missing values, and skewed ratings make patterns across thousands of titles hard to see.',
    architecture: 'An R and tidyverse workflow joins titles with credits, examines rating distributions, encodes 19 genres as binary features, scales numeric inputs, and applies outlier and clustering methods.',
    features: [
      'Visualize IMDb and TMDB distributions with histograms, Q-Q plots, and boxplots.',
      'Use Shapiro–Wilk checks and IQR rules to examine ratings and outliers.',
      'Analyze actor appearance counts and average title ratings.',
      'Explore K-means and hierarchical clustering, then inspect a six-cluster experiment through a two-dimensional PCA plot.',
    ],
    challenge: 'Categorical genres, numeric features, missing entries, and outliers require different preparation before clustering.',
    solution: 'Encode genres, standardize selected numeric fields, compare cluster configurations visually, and project one genre-based result into two dimensions. The notebook does not establish validated or clearly separated clusters.',
  },
  {
    id: 'stl',
    number: '04',
    category: 'Applied AI · Software prototype',
    title: 'AI-to-3D STL Generator',
    summary: 'A prototype pipeline from a written object description to a generated STL file.',
    visual: 'stl',
    tags: ['Azure OpenAI', 'FastAPI', 'Celery', 'Redis', 'Supabase'],
    overview: 'A prototype workflow for turning a written object description into an STL mesh. The available project material describes the pipeline, but individual implementation ownership has not been confirmed.',
    problem: 'Converting an object idea into a geometry file usually requires manual modeling or scripting.',
    architecture: 'The proposed backend uses Azure OpenAI to derive structured features and Python code, FastAPI for requests, Celery and Redis for generation jobs, and Supabase for generated file storage.',
    features: [
      'Turn a natural-language description into structured object features.',
      'Generate Python steps for creating an STL geometry file.',
      'Coordinate generation through a background job workflow.',
      'Store the generated file for later retrieval.',
    ],
    challenge: 'Ambiguous descriptions must be translated into executable geometry steps while generation and storage are coordinated.',
    solution: 'The prototype separates feature extraction, code generation, execution, and storage. A fully integrated live frontend and production-ready geometry validation have not been established.',
  },
  {
    id: 'networked-systems',
    number: '05',
    category: 'Networking · Coursework labs',
    title: 'Advanced Networked Systems',
    summary: 'SDN routing experiments across a fat-tree topology, with traffic-dependent comparisons.',
    visual: 'network',
    tags: ['Python', 'Ryu', 'OpenFlow 1.3', 'Mininet', 'P4 / BMv2'],
    overview: 'Coursework labs exploring how software-defined routing changes network behavior. My documented contributions include a Ryu learning switch and router, a Mininet fat-tree, LLDP discovery, two-level routing, and per-flow ECMP.',
    problem: 'A routing strategy can help one traffic pattern and hinder another, making controller behavior difficult to judge from a single test.',
    architecture: 'Ryu and OpenFlow 1.3 control a Mininet fat-tree. LLDP discovers topology, while shortest-path, two-level, and per-flow ECMP policies select routes for traffic flows.',
    features: [
      'Implement learning-switch and router behavior in Ryu.',
      'Build a fat-tree topology and discover network links with LLDP.',
      'Compare shortest-path, two-level, and per-flow ECMP routing.',
      'Use ping and iperf traffic scenarios to inspect connectivity and throughput.',
    ],
    challenge: 'Different traffic patterns expose congestion and path-selection behavior that a single benchmark can miss.',
    solution: 'Compare routing policies across measured traffic scenarios. ECMP led in several cases, while two-level routing led in the structured 16-flow case. The broader repository also includes P4/BMv2 work that is not attributed here as my individual contribution.',
    link: {
      label: 'Explore the repository',
      url: 'https://github.com/Abhipsaroy1/Advanced-Networked-System',
    },
  },
];

export const experience = [
  {
    company: 'PricewaterhouseCoopers',
    role: 'Associate, Cloud Innovation and Engineering',
    date: 'Aug 2022 – Jun 2023',
    description: 'Worked on data analysis, validation, documentation, and process improvement within cloud innovation and engineering work.',
  },
  {
    company: 'PricewaterhouseCoopers',
    role: 'Software Developer Intern',
    date: 'Mar 2022 – Aug 2022',
    description: 'Created test cases and maintained Jira documentation while supporting validation and development work.',
  },
  {
    company: 'Cozentus Technology',
    role: 'Software Developer Intern',
    date: 'Aug 2021 – Dec 2021',
    description: 'Worked with Python data processing, reporting, and PDF-to-XML transformation.',
  },
];

export const skillGroups = [
  {
    title: 'AI & agent workflows',
    skills: 'Prompt design, SysML v2, AI-assisted modeling, MCP integration',
    proof: 'Applied in the SysPilot project group',
    href: '#syspilot',
  },
  {
    title: 'Python & data',
    skills: 'Python, data cleaning, structured pipelines, analysis',
    proof: 'Applied to AIS voyage reconstruction',
    href: '#ais',
  },
  {
    title: 'Software development',
    skills: 'Python, test cases, data validation, technical documentation',
    proof: 'Applied in professional development and validation work',
    href: '#experience',
  },
  {
    title: 'Networks & systems',
    skills: 'Ryu, OpenFlow 1.3, Mininet, routing, P4',
    proof: 'Explored in Advanced Networked Systems',
    href: '#networked-systems',
  },
  {
    title: 'Delivery & collaboration',
    skills: 'Project coordination, Jira, technical writing, validation',
    proof: 'Project manager for the SysPilot group',
    href: '#syspilot',
  },
];
