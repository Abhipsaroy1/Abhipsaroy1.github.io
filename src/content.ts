export type Project = {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  visual: 'syspilot' | 'ais' | 'stl' | 'network';
  tags: string[];
  problem: string;
  approach: string;
  contribution: string;
  result: string;
  limitation: string;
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
    summary: 'A VS Code assistant that turns natural-language intent into editable SysML v2 models.',
    visual: 'syspilot',
    tags: ['SysML v2', 'VS Code', 'MCP', 'Prompt engineering'],
    problem: 'Creating and revising engineering models in SysML v2 requires both domain knowledge and careful syntax. The project group explored how an assistant could shorten the path from an engineer’s request to a model that can be checked in the editor.',
    approach: 'The team connected specialized prompts, an agent workflow, MCP tools, and SysIDE diagnostics in a VS Code based assistant. The wider system included multiple model generators and validation features.',
    contribution: 'I served as project manager and was a primary contributor to inline chat, SysML reference and agent prompts, and prompts for requirements, sequence, analysis, trade-off, and calculation models. MCP integration was shared work; JSON-based generation was a joint proof of concept.',
    result: 'The prototype demonstrated a guided modeling workflow that could generate and edit SysML v2 artifacts inside the engineering environment.',
    limitation: 'This was a project-group prototype. The full agent workflow and broader generator set were team efforts. Generated output still needed human review, and no production deployment or measured time savings are claimed.',
  },
  {
    id: 'ais',
    number: '02',
    category: 'Data engineering · Maritime analytics',
    title: 'AIS voyage reconstruction',
    summary: 'Turning raw vessel messages into clean, port-to-port voyage legs ready for analysis.',
    visual: 'ais',
    tags: ['Python', 'pandas', 'Data cleaning', 'AIS'],
    problem: 'Raw AIS messages describe vessel positions, but do not directly form reliable voyage records. Port data, duplicate or irregular messages, and trip boundaries must be handled before transit times can be analyzed.',
    approach: 'Processed approximately one million AIS messages across 15 vessel IDs, normalized port names, grouped records by vessel and time, reconstructed port-to-port legs, and calculated transit durations.',
    contribution: 'Built the data preparation and voyage reconstruction pipeline documented in the project report.',
    result: 'Produced structured voyage legs and duration fields that can serve as inputs for later ETA analysis.',
    limitation: 'This phase prepared data. It did not train an ETA prediction model or establish any improvement in prediction accuracy.',
  },
  {
    id: 'stl',
    number: '03',
    category: 'Applied AI · Software prototype',
    title: 'AI-to-3D STL Generator',
    summary: 'A prototype pipeline from a written object description to a generated STL file.',
    visual: 'stl',
    tags: ['Azure OpenAI', 'FastAPI', 'Celery', 'Redis', 'Supabase'],
    problem: 'Converting a simple object idea into a printable 3D geometry file usually requires manual modeling or scripting.',
    approach: 'The prototype uses Azure OpenAI to derive structured features and generate Python. A backend workflow executes the generation task and stores the resulting STL file.',
    contribution: 'Presented here as a project prototype; individual implementation ownership is pending confirmation.',
    result: 'The prototype demonstrates a backend flow for creating and storing generated STL files from natural-language input.',
    limitation: 'The supplied sample frontend is not evidence of a fully integrated live workflow. This is a prototype, with no production-readiness claim.',
  },
  {
    id: 'networked-systems',
    number: '04',
    category: 'Networking · Coursework labs',
    title: 'Advanced Networked Systems',
    summary: 'SDN routing experiments across a fat-tree topology, with traffic-dependent comparisons.',
    visual: 'network',
    tags: ['Python', 'Ryu', 'OpenFlow 1.3', 'Mininet', 'P4 / BMv2'],
    problem: 'A network’s routing strategy can change throughput and latency as traffic patterns change. The labs explore how controllers and programmable switches make those behaviors observable.',
    approach: 'The repository covers a Ryu/OpenFlow 1.3 learning switch and router, a Mininet fat-tree, shortest-path and two-level routing, per-flow ECMP, and P4/BMv2 exercises.',
    contribution: 'My CV describes implementing the learning switch and router, fat-tree topology, LLDP-based discovery, two-level routing, and per-flow ECMP, then testing with ping and iperf.',
    result: 'Routing performance depended on the traffic pattern: ECMP helped in some scenarios, while two-level routing did better in a structured 16-flow scenario.',
    limitation: 'The repository also contains a P4 in-network AllReduce lab; its presence does not establish my individual authorship of that work.',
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
