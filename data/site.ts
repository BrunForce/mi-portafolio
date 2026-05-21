/**
 * ============================================
 * PAGE CONTENT DATA
 * ============================================
 * All structured content for pages lives here.
 * Edit these arrays/objects to customize the template content.
 *
 * Replace placeholder images in src/assets/ with your own.
 */

export const site = {
  url: 'https://example.com', // TODO: replace with deployed URL
  meta: {
    title: 'Bruno Guillaumin Olivares | Cybersecurity & Cloud Engineer',
    description:
      'Portfolio of Bruno Guillaumin — Information Security undergrad focused on cloud architecture (Azure / AWS), vulnerability assessment, and governance frameworks (ISO 27001 / 27035 / 22301).',
  },
  hero: {
    name: 'Bruno Guillaumin Olivares',
    role: 'Cybersecurity & Cloud Engineer',
    tagline:
      'Information Security undergrad building secure cloud systems — Azure, AWS, Python, and a pragmatic take on governance and risk.',
    contact: 'Open to junior and mid-level roles in cybersecurity, cloud engineering, and SecOps.',
    avatarSrc: '/profile.png',
    avatarAlt: 'Bruno Guillaumin Olivares',
  },
  about: {
    paragraphs: [
      'I\'m a proffessional graduate of the career Information Security Engineering student based in Monterrey, Mexico, currently working as a Cloud Architect across Microsoft Azure and AWS. I like the intersection of secure-by-default infrastructure, automation in Python, and the governance work that keeps systems auditable.',
      'My day-to-day mixes cloud usage and cost reporting, vulnerability scanning labs (Nessus, Nikto, TryHackMe), and applied cryptography. I aim to write code clear enough that the next contributor — or auditor — can pick it up without surprises.',
      {
        heading: 'Focus areas',
        bullets: [
          'Cloud architecture on Microsoft Azure and AWS',
          'Vulnerability assessment and security operations',
          'Applied cryptography — AES, DES, RSA, Diffie-Hellman',
          'Compliance and governance — ISO 27001, ISO 27035, ISO 22301',
        ],
      },
      {
        heading: 'Stack',
        techItems: ['Python', 'Java', 'C++', 'SQL / PostgreSQL', 'Azure', 'AWS', 'Kali Linux'],
      },
    ],
  },
  experiences: [
    {
      period: '2025 — Present',
      title: 'Cloud Architect (Azure & AWS)',
      company: 'Current role',
      summary:
        'Design and operate cloud workloads across Microsoft Azure and AWS, with a focus on usage reporting, security baselines, and automation.',
      highlights: [
        'Built automated CSV exports of Azure subscription usage to feed downstream finance and reporting pipelines',
        'Apply IAM and access controls across multi-subscription environments under a least-privilege model',
        'Bridge cloud operations with information-security best practices drawn from ISO 27001 controls',
      ],
      tech: ['Azure', 'AWS', 'Python', 'PowerShell', 'REST APIs'],
    },
    {
      period: '2024 — 6 months', // TODO: verify exact dates
      title: 'Systems & IT Desktop',
      company: 'GP',
      summary:
        'End-user IT support, system administration, and desktop operations for internal teams.',
      highlights: [
        'Diagnosed and resolved hardware, OS, and connectivity incidents for end users',
        'Maintained Windows endpoints and supported access-management workflows',
        'Documented recurring incidents to shorten resolution times for repeat issues',
      ],
      tech: ['Windows', 'Active Directory basics', 'Ticketing'],
    },
    {
      period: '2023 — 6 months', // TODO: verify exact dates
      title: 'Collections Financial Analyst',
      company: 'SERTEC S.A. de C.V.',
      summary:
        'Financial analysis and case management within the collections department.',
      highlights: [
        'Analyzed customer accounts and prioritized recovery actions',
        'Coordinated with internal teams to keep case data accurate and current',
        'Handled sensitive personal data under Mexico\'s LFPDPPP data-protection framework',
      ],
      tech: ['Excel', 'Internal CRM', 'Data hygiene'],
    },
    {
      period: 'Earlier',
      title: 'English Tutor · Retail · Family business',
      company: 'Various',
      summary:
        'Early roles that shaped my work ethic, bilingual fluency, and customer-facing skills before pivoting fully into tech.',
      highlights: [
        'Substitute English tutor — reinforced C1 English and one-on-one teaching skills',
        '6 months at FEMSA as a general affiliate employee',
        '2 years running a family snack-sales stand — sales, inventory, customer service',
      ],
      tech: ['English (C1)', 'Customer-facing', 'Reliability'],
    },
  ],
  featuredProjects: [
    {
      title: 'csvmaker — Azure usage CSV exporter',
      period: '2026',
      summary:
        'Automated download of Azure subscription usage data and export to CSV for downstream finance and reporting pipelines.',
      solution:
        'Solved the auth flow against the tenant portal, captured the usage payload programmatically, and shaped it into a stable CSV schema the downstream processing pipeline can consume.',
      impact:
        'Removed a manual portal-export step from monthly reporting. Next iteration wires the exporter directly into the processing pipeline so the report regenerates without human intervention.',
      image: 'customer.jpg',
      imageAlt: 'Azure usage CSV automation',
      techCategories: [
        {
          category: 'Cloud',
          items: ['Microsoft Azure', 'Usage / Billing API', 'Auth flow'],
        },
        {
          category: 'Automation',
          items: ['Python', 'CSV pipeline', 'Scheduled runs'],
        },
      ],
    },
    {
      title: 'Vulnerability Assessment Lab',
      period: '2024 — 2025',
      summary:
        'Hands-on lab work scanning and exploiting intentionally-vulnerable machines on TryHackMe and similar platforms.',
      solution:
        'Used Nessus Essentials and Nikto to discover and prioritize vulnerabilities, then walked exploitation paths in Kali Linux against vulnerable targets to understand both offensive and defensive sides of the loop.',
      impact:
        'Built practical fluency in the scan → triage → remediate cycle and a working vocabulary for talking to SOC, blue-team, and audit stakeholders.',
      image: 'THM.jpg',
      imageAlt: 'TryHackMe vulnerability assessment lab',
      techCategories: [
        {
          category: 'Tools',
          items: ['Nessus Essentials', 'Nikto', 'Kali Linux'],
        },
        {
          category: 'Practice',
          items: ['TryHackMe', 'Virtual Machines', 'CVE triage'],
        },
      ],
    },
  ],
  projectArchivePage: {
    title: 'All projects',
    description: 'Coursework, labs, and engagements across information security, cloud, and applied programming.',
    intro: 'A working archive of representative projects and learning milestones.',
  },
  projectArchive: [
    { date: '2026', project: 'csvmaker — Azure usage CSV exporter', role: 'Cloud / Automation', techStack: 'Python, Azure API, CSV pipeline' },
    { date: '2025', project: 'Azure & AWS architecture work', role: 'Cloud architect', techStack: 'Azure, AWS, IAM' },
    { date: '2025', project: 'Vulnerability assessment exercises', role: 'Security lab', techStack: 'Nessus, Nikto, TryHackMe, Kali Linux' },
    { date: '2024', project: 'Applied cryptography studies', role: 'Coursework', techStack: 'AES, DES, RSA, Diffie-Hellman' },
    { date: '2024', project: 'CISCO networking labs', role: 'Networking', techStack: 'Routing, Switching, OSPF, RIP' },
    { date: '2023', project: 'ISMS and governance frameworks', role: 'GRC study', techStack: 'ISO 27001, ISO 27035, ISO 22301' },
  ],
  contact: {
    email: 'bguillaol@gmail.com',
    github: 'https://github.com/', // TODO: replace with your GitHub profile URL
    linkedin: 'https://www.linkedin.com/', // TODO: replace with your LinkedIn profile URL
  },
} as const;

export type ProjectArchiveRow = (typeof site.projectArchive)[number];
export type FeaturedProject = (typeof site.featuredProjects)[number];
