import { ContactInquiry, ProfileData, ProjectItem, ServicePillar } from '../types/portfolio';

export const ADMIN_PASSCODE = 'admin123';

export const PRESET_STUDIO_IMAGES = [
  {
    label: 'Brand Identity & Packaging',
    url: '/src/assets/images/project_branding_atelier_1795777181451.jpg',
  },
  {
    label: 'Editorial Print Monograph',
    url: '/src/assets/images/project_branding_editorial_1795777182851.jpg',
  },
  {
    label: 'Modern Web Storefront',
    url: '/src/assets/images/project_web_commerce_1795777182049.jpg',
  },
  {
    label: 'SaaS Analytics Web App',
    url: '/src/assets/images/project_web_fintech_1795777182951.jpg',
  },
  {
    label: 'Enterprise Network & IT Rack',
    url: '/src/assets/images/project_it_infrastructure_1795777182748.jpg',
  },
  {
    label: 'Design & Code Workspace',
    url: '/src/assets/images/hero_aiman_studio_1795777180918.jpg',
  },
];

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Aiman',
  kicker: 'Graphic Design · Branding · Web Development · IT Solutions',
  headline: 'Where visual identity meets resilient digital architecture.',
  subheadline:
    'I am Aiman—a multidisciplinary designer, frontend developer, and IT specialist crafting cohesive brand systems, responsive web platforms, and dependable technical infrastructure.',
  aboutHeading: 'Bridging creative studio craft with dependable systems engineering.',
  aboutBio:
    'Most projects stumble in the gap between visual storytelling and technical execution. Working across graphic design, web engineering, and IT operations allows me to shepherd ideas from initial brand mark to production deployment without translation loss.',
  aboutSecondaryBio:
    'Whether shaping a tactile packaging identity, building an accessible React interface, or hardening office network infrastructure, every deliverable is grounded in clarity, speed, and longevity.',
  location: 'Kuala Lumpur & Remote Worldwide',
  email: 'hello@aimanstudio.dev',
  availability: 'Available for Q1–Q2 freelance & consulting retainers',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  behanceUrl: 'https://behance.net',
  heroImageUrl: '/src/assets/images/hero_aiman_studio_1795777180918.jpg',
};

export const DEFAULT_SERVICES: ServicePillar[] = [
  {
    number: '01.',
    title: 'Graphic Design & Branding',
    summary:
      'Cohesive visual systems built for recognition across print, packaging, and digital touchpoints.',
    deliverables: [
      'Logo marks & geometric monograms',
      'Typography & color architecture',
      'Brand guidelines & editorial print',
      'Packaging & stationery systems',
    ],
  },
  {
    number: '02.',
    title: 'Web Development',
    summary:
      'Accessible, fast-loading web applications engineered with modern frontend standards and responsive precision.',
    deliverables: [
      'React, TypeScript & Tailwind interfaces',
      'Responsive marketing & portfolio sites',
      'Design systems & component libraries',
      'Performance & SEO optimization',
    ],
  },
  {
    number: '03.',
    title: 'IT & Technical Services',
    summary:
      'Practical infrastructure setup, workstation fleet management, and cloud deployment for growing teams.',
    deliverables: [
      'Network architecture & fiber patching',
      'Cloud hosting, DNS & SSL automation',
      'Workstation provisioning & security audits',
      'Automated backup & uptime monitoring',
    ],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-aura-identity',
    title: 'Aura Atelier Visual Identity',
    category: 'Branding',
    year: '2026',
    client: 'Aura Bespoke Objects',
    imageUrl: '/src/assets/images/project_branding_atelier_1795777181451.jpg',
    tags: ['Logo System', 'Packaging', 'Print Direction'],
    description:
      'Complete brand identity, custom geometric monogram seal, and debossed cotton stationery suite designed for an independent architectural homeware studio.',
    liveLink: 'https://behance.net',
    featured: true,
  },
  {
    id: 'proj-kanso-web',
    title: 'Design Essentials Web Platform',
    category: 'Web Dev',
    year: '2026',
    client: 'Kanso Architectural Press',
    imageUrl: '/src/assets/images/project_web_commerce_1795777182049.jpg',
    tags: ['React', 'Tailwind CSS', 'Editorial Grid'],
    description:
      'Responsive digital publication and catalog experience built with a strict Swiss grid layout, keyboard-accessible navigation, and sub-second page transitions.',
    liveLink: 'https://github.com',
  },
  {
    id: 'proj-corelink-it',
    title: 'CoreLink Fiber & Rack Architecture',
    category: 'IT',
    year: '2025',
    client: 'Northgate Media Labs',
    imageUrl: '/src/assets/images/project_it_infrastructure_1795777182748.jpg',
    tags: ['OM4 Fiber', 'VLAN Segmentation', 'Redundancy'],
    description:
      'End-to-end studio server rack rebuild featuring OM4 fiber trunking, labeled 24-port patch panels, VLAN traffic isolation, and automated failover routing.',
    liveLink: 'https://linkedin.com',
  },
  {
    id: 'proj-studio-nord',
    title: 'Studio Nord Brand Monograph',
    category: 'Branding',
    year: '2025',
    client: 'Studio Nord Architects',
    imageUrl: '/src/assets/images/project_branding_editorial_1795777182851.jpg',
    tags: ['Brand Guidelines', 'Typography', 'Print Layout'],
    description:
      'Hardcover 120-page architectural monograph and comprehensive brand standards manual governing print grids, technical drawings, and digital typography.',
    liveLink: 'https://behance.net',
  },
  {
    id: 'proj-meridian-portal',
    title: 'Meridian Analytics Web Dashboard',
    category: 'Web Dev',
    year: '2026',
    client: 'Meridian Operations',
    imageUrl: '/src/assets/images/project_web_fintech_1795777182951.jpg',
    tags: ['TypeScript', 'Data Grids', 'Dark Mode UI'],
    description:
      'High-contrast SaaS operations console featuring tabular financial reporting, real-time account filtering, and seamless dark/light theme synchronization.',
    liveLink: 'https://github.com',
  },
];

export const DEFAULT_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-sample-1',
    name: 'Nadia Rahman',
    email: 'nadia@vervearchitects.com',
    service: 'Graphic Design & Branding',
    message:
      'We are refreshing our studio visual identity and print portfolio ahead of Q2 and would love to discuss availability for a full brand guidelines package.',
    createdAt: '2026-11-24T10:15:00.000Z',
    read: false,
  },
  {
    id: 'inq-sample-2',
    name: 'Daniel Tan',
    email: 'daniel@halcyonsystems.io',
    service: 'Web Development & IT',
    message:
      'Looking for someone who can rebuild our customer-facing React portal and advise on Cloudflare DNS + office workstation security policies.',
    createdAt: '2026-11-21T16:40:00.000Z',
    read: true,
  },
];
