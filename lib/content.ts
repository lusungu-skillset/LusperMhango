export const profile = {
  name: 'Lusungu Mhango',
  roles: ['Full-Stack Developer', 'Aspiring DevOps Engineer', 'Tech Enthusiast'],
  tagline: 'Building robust, scalable solutions that drive business growth.',
  status: 'Open to work',
  email: 'lusunguskillset@gmail.com',
  phone: '0999916443',
  linkedin: 'https://www.linkedin.com/in/lusungumhango',
  github: 'https://github.com/lusungu-skillset',
  whatsapp: 'https://wa.me/265999916443?text=Hi%20Lusungu!',
}

export const navLinks = [
  { label: 'About', href: '/about', id: 'about' },
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Projects', href: '/#projects', id: 'projects' },
  { label: 'Skills', href: '/#skills', id: 'skills' },
]

export const about = {
  summary:
    'I build websites, APIs and databases, with practical experience in ICT support and digital data collection. As an aspiring DevOps engineer, I am developing my skills in containerisation, CI/CD and infrastructure automation through coursework and projects.',
  highlights: [
    'Computer Sciences, University of Malawi.',
    'ICT support and field research.',
    'Software projects and DevOps learning.',
  ],
  lead: "I'm a full-stack developer and aspiring DevOps engineer, trained in Computer Sciences at the University of Malawi in Zomba.",
  story: [
    'I currently work as an ICT Assistant Specialist intern at Edunite2Serve under FARM STEW International’s Virtual Learning Community (VLC), supporting ICT systems, digital platforms and virtual learning. I also built the organisation’s website, Edunite2Serve Integrated Management System(EMIS), Edunite2Serve Statistical Management System for Virtual learners data with Google Classroom integration.',
    'My research experience includes supporting the FAWE Gender-Responsive Pedagogy impact evaluation with Sabio Policy Consult Limited in 2026 and field research with Maendeleo Research and Development Consulting in 2025, using KoboCollect and KoboToolbox for digital data collection.',
    'My software projects include a finance and advisory website for Velori Finance, a geospatial pothole reporting backend, and a student bonding backend. I am building towards a DevOps career through practical projects and a 76.5-hour course covering Terraform, Kubernetes, Ansible and Docker, completed in January 2026.',
  ],
}

export const timeline = [
  {
    year: 'Current',
    title: 'ICT Assistant Specialist, Edunite2Serve | FARM STEW International',
    text: 'Internship supporting the Virtual Learning Community, ICT systems and digital platforms. 20 October 2026 to present.',
  },
  {
    year: '2026',
    title: 'Research Assistant, Sabio Policy Consult Limited',
    text: 'Field data collection for the FAWE Gender-Responsive Pedagogy impact evaluation in Malawi. October to November.',
  },
  {
    year: '2026',
    title: 'DevOps MasterClass certificate, Udemy',
    text: 'Terraform, Kubernetes, Ansible and Docker across 76.5 hours of coursework. Completed in January.',
  },
  {
    year: '2025',
    title: 'Research Assistant, Maendeleo Research and Development Consulting',
    text: 'Household surveys, focus group discussions and key informant interviews using KoboToolbox for child labour research in Mchinji and Ntchisi districts. July to August.',
  },
  {
    year: '2021',
    title: 'BSc Computer Sciences, University of Malawi',
    text: 'Degree programme in Zomba, running from June 2021 to May 2026.',
  },
  {
    year: '2019',
    title: 'MSCE, Domasi Mission Secondary School',
    text: 'Malawi School Certificate of Education, January 2019 to January 2021.',
  },
]

export const principles = [
  {
    title: 'Planning',
    text: 'Pipelines, infrastructure and releases are easier to trust when they are mapped out first. I document the process so the next deployment is repeatable.',
  },
  {
    title: 'Collaboration',
    text: 'I value clear communication and shared learning across ICT support, research and software projects, working with others to understand their needs and improve the outcome.',
  },
  {
    title: 'Problem solving',
    text: 'Fixing bugs in application code, troubleshooting hardware and software issues, and reading system logs to keep services reliable.',
  },
]

export const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { label: 'LinkedIn', value: 'linkedin.com/in/lusungumhango', href: profile.linkedin },
  { label: 'GitHub', value: 'github.com/lusungu-skillset', href: profile.github },
]

export const services = [
  {
    title: 'Web Development',
    text: "I craft visually appealing, intuitive websites designed to elevate your online presence. Whether it's a straightforward site or a full-scale e-commerce platform, I offer customized solutions built with the latest technologies to ensure a smooth, mobile-friendly, and search-optimized experience.",
  },
  {
    title: 'Backend Development',
    text: 'I build powerful, scalable backend systems that serve as the engine behind your application. From crafting secure APIs to managing databases and server logic, I ensure your app runs smoothly, efficiently, and reliably.',
  },
  {
    title: 'DevOps',
    text: 'As an aspiring DevOps engineer, I am developing hands-on skills in Docker, CI/CD pipelines and infrastructure automation through coursework and personal projects. My focus is on learning repeatable builds, deployment workflows and reliable system operations.',
  },
  {
    title: 'Database Design',
    text: "I design and develop efficient, secure, and scalable databases that power your applications. Whether it's SQL or NoSQL, I ensure fast querying, strong data integrity, and smooth integration with your backend.",
  },
]

export const experienceIntro =
  'My professional experience spans information technology, digital learning, development research and data-driven solutions. Through engagements with non-profit organisations and research consulting firms, I have developed practical expertise in ICT systems management, digital data collection, technical support and stakeholder engagement, complementing my software engineering skills with real-world experience in education, technology and international development.'

export type Experience = {
  company: string
  companyUrl?: string
  role: string
  period: string
  engagement: string
  programme?: string
  current?: boolean
  description: string
  points: string[]
  skills: string[]
}

export const experience: Experience[] = [
  {
    company: 'Edunite2Serve | FARM STEW International',
    companyUrl: 'https://edunite2serve.org/',
    role: 'ICT Assistant Specialist',
    period: '20 October 2026 – Present',
    engagement: 'Internship · Non-profit Organisation · Malawi',
    programme: 'Virtual Learning Community (VLC)',
    current: true,
    description:
      'Support the management and effective use of digital technologies within the Virtual Learning Community, helping staff and learners use ICT systems and digital platforms to improve organisational operations and virtual learning experiences.',
    points: [
      'Provide technical support to staff and digital platform users.',
      'Troubleshoot hardware, software and network connectivity issues.',
      'Support virtual learning sessions, webinars and online meetings.',
      'Manage user accounts, access permissions and digital tools.',
      'Support cybersecurity practices, data management and technology adoption.',
    ],
    skills: [
      'ICT Support',
      'IT Systems Management',
      'Technical Troubleshooting',
      'Digital Learning',
      'Cybersecurity',
      'System Administration',
      'Digital Transformation',
    ],
  },
  {
    company: 'Sabio Policy Consult Limited',
    role: 'Research Assistant',
    period: 'October – November 2026',
    engagement: 'Contract · Kenya-based Consulting Company · Malawi Assignment',
    description:
      'Supported the impact evaluation of the Forum for African Women Educationalists (FAWE) Gender-Responsive Pedagogy (GRP) Model in Malawi through mixed-methods field research, digital data collection and stakeholder engagement.',
    points: [
      'Coordinated primary data collection in Malawi.',
      'Administered Knowledge, Attitudes and Practices (KAP) surveys to teachers using KoboCollect.',
      'Facilitated focus group discussions with students, parents and school management committees.',
      'Conducted key informant interviews with education stakeholders.',
      'Undertook classroom observations and compiled research findings and field notes.',
    ],
    skills: [
      'KoboCollect',
      'Impact Evaluation',
      'Mixed-Methods Research',
      'Qualitative Research',
      'Quantitative Research',
      'Stakeholder Engagement',
      'Research Ethics',
      'Field Coordination',
    ],
  },
  {
    company: 'Maendeleo Research and Development Consulting (MRDC)',
    role: 'Research Assistant',
    period: 'July – August 2025',
    engagement: 'Contract · Malawi',
    description:
      'Contributed to field-based research through qualitative and quantitative data collection using KoboToolbox, gathering community and stakeholder insights to support evidence-based decision-making.',
    points: [
      'Collected quantitative household data using KoboToolbox.',
      'Facilitated focus group discussions for qualitative research.',
      'Conducted key informant interviews.',
      'Engaged community members and research participants.',
      'Recorded and submitted field research data.',
    ],
    skills: [
      'KoboToolbox',
      'Digital Data Collection',
      'Household Surveys',
      'Qualitative Research',
      'Quantitative Research',
      'Community Engagement',
      'Field Research',
    ],
  },
]

export type Project = {
  title: string
  category: string
  description: string
  stack: string[]
  image?: { src: string; alt: string }
  liveUrl?: string
  sourceUrl?: string
}

export const projects: Project[] = [
  {
    title: 'EDUNITE2SERVE Website & CMS',
    category: 'Internship Project · Web Development · CMS',
    description:
      'Built the official EDUNITE2SERVE website and its content management system during my internship. The public website presents the organisation’s work, while the CMS enables its team to manage and update website content.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'CMS'],
    liveUrl: 'https://edunite2serve.org/',
  },
  {
    title: 'Velori Finance (Client Project)',
    category: 'Client project',
    description:
      'Professional finance and advisory services web application. Scalable, fast, and optimized for business growth.',
    stack: ['Next.js', 'TailwindCSS', 'Framer Motion', 'SEO', 'Supabase', 'Cloudinary'],
    image: {
      src: '/images/project-velori.png',
      alt: 'Home page of the Velori Finance website',
    },
    liveUrl: 'https://velorifinances.com/',
    sourceUrl: 'https://github.com/techpact-team/VELORI_WEBSITE.git',
  },
  {
    title: 'Pothole Reporting System Backend',
    category: 'Backend Development · GIS · DevOps',
    description:
      'Geospatial REST API for reporting potholes, querying locations with PostGIS, and managing repair status. Built with JWT-secured admin access, MinIO storage, and a Docker-based Jenkins CI/CD pipeline.',
    stack: [
      'NestJS',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'PostGIS',
      'TypeORM',
      'MinIO',
      'JWT',
      'Docker',
      'Jenkins',
      'REST API',
    ],
    image: {
      src: '/images/project-pothole-backend.svg',
      alt: 'Conceptual illustration of a damaged road and location pins connected to backend servers and a spatial database',
    },
    sourceUrl: 'https://github.com/lusungu-skillset/porthole-backend.git',
  },
  {
    title: 'Automated Student Bonding System Backend',
    category: 'Backend Development · Microservices · DevOps',
    description:
      'Student bonding management backend with a centralized API gateway and five services for authentication, personal details, parents, banking, and loans. Uses a MySQL database per service and Docker-based internal networking.',
    stack: ['NestJS', 'TypeScript', 'TypeORM', 'MySQL', 'JWT', 'Passport.js', 'Docker', 'Docker Compose'],
    image: {
      src: '/images/project-bonding-backend.svg',
      alt: 'Student bonding backend illustration with an API gateway, five microservices with separate databases, and a graduation cap',
    },
    sourceUrl: 'https://github.com/lusungu-skillset/BondingSystem.git',
  },
  {
    title: 'DHIS2 iCHIS — Medical Sensor Integration & Digital Health System',
    category: 'Mobile Development · IoT · Digital Health · Systems Integration',
    description:
      'Collaborative customization of the open-source DHIS2 Android Capture app, integrating Bluetooth medical sensors to capture patient vital signs directly into health records. Includes configurable sensor-to-data-element mapping, device reconnection, offline synchronization, and a vital signs dashboard.',
    stack: [
      'Kotlin',
      'Java',
      'Android SDK',
      'DHIS2 Android SDK',
      'Jetpack Compose',
      'Bluetooth Low Energy',
      'MVVM',
      'Kotlin Coroutines',
      'StateFlow',
      'REST API',
      'Dagger',
      'Koin',
      'Gradle',
      'Jenkins',
      'JUnit',
    ],
    image: {
      src: '/images/project-dhis2-ichis.png',
      alt: 'Healthcare worker using a phone beside a patient, with a diagram showing medical sensors connected through Bluetooth to an Android app, database, and health dashboard',
    },
    sourceUrl: 'https://github.com/MCHIHANA/DHIS2-iCHIS-CUSTOMIZED-APPLICATION.git',
  },
  {
    title: 'EduVibe — E-Learning Microservices Backend',
    category: 'Backend Development · Microservices · EdTech · DevOps',
    description:
      'E-learning backend structured around a centralized API gateway and dedicated authentication, user, and recording services. Designed for JWT-based access, course content management, and lecture streaming and downloads, with MySQL, Redis, Docker Compose, and Jenkins build configuration.',
    stack: [
      'NestJS',
      'TypeScript',
      'Node.js',
      'MySQL',
      'Redis',
      'TypeORM',
      'JWT',
      'bcrypt',
      'REST API',
      'Docker',
      'Docker Compose',
      'Jenkins',
      'Git',
    ],
    image: {
      src: '/images/project-eduvibe-backend.svg',
      alt: 'Conceptual illustration of a student watching a recorded lecture connected through an API gateway to authentication, user, and recording services with database, cache, and video storage',
    },
    sourceUrl: 'https://github.com/lusungu-skillset/Eduvibe-backend.git',
  },
  {
    title: 'MANEB Prep — Offline-First Examination Preparation Platform',
    category: 'Backend Development · EdTech · Offline-First Systems · DevOps',
    description:
      'Modular-monolith backend supporting examination preparation for Form 2 and Form 4 students in Malawi. Provides a centralized REST API for subjects, topics, questions, past papers, server-side answer evaluation, and learner progress, with bulk question downloads, timestamp-based incremental synchronization, and API-key-protected content management.',
    stack: [
      'NestJS',
      'TypeScript',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Supabase',
      'TypeORM',
      'REST API',
      'Docker',
      'Docker Compose',
      'RxJS',
      'npm',
    ],
    sourceUrl: 'https://github.com/lusungu-skillset/manebprep.git',
  },
]

export const skillGroups = [
  { title: 'Programming Languages', items: ['JavaScript', 'Python', 'Java', 'C++'] },
  { title: 'Frontend Development', items: ['React', 'HTML', 'TailwindCSS', 'Redux'] },
  { title: 'Backend Development', items: ['TypeScript', 'NestJS', 'MySQL'] },
  { title: 'Database Design', items: ['PostgreSQL', 'MySQL', 'Oracle'] },
  {
    title: 'DevOps & Tools',
    items: ['AWS', 'Docker', 'Prometheus', 'Ubuntu', 'Bash', 'Terraform', 'Linux', 'GitHub'],
  },
  { title: 'Nontechnical Skills', items: ['Planning', 'Collaboration', 'Problem Solving'] },
  { title: 'Extra Skills', items: ['DHIS2', 'PowerBI'] },
]

export const education = [
  {
    period: 'Jun 2021 - May 2026',
    title: 'Bachelor of Science in Computer Sciences',
    school: 'University of Malawi (UNIMA), Zomba, Malawi',
    note: 'P.O Box 280',
  },
  {
    period: 'Jan 2019 - Jan 2021',
    title: 'Malawi School Certificate of Education (MSCE)',
    school: 'Domasi Mission Secondary School (DMX), Zomba, Malawi',
  },
]

export const certification = {
  provider: 'Udemy',
  kind: 'Verified Certificate of Completion',
  title: 'DevOps MasterClass: Terraform Kubernetes Ansible Docker',
  details: [
    { label: 'Date', value: 'Jan. 6, 2026' },
    { label: 'Instructors', value: 'TechLynk Selenium | DevOps | GenAI | Cloud' },
    { label: 'Duration', value: '76.5 total hours' },
    { label: 'Ref', value: '0004' },
    { label: 'Credential ID', value: 'UC-2e11d813-96f2-43f9-a0b4-f5d9b67b36d0' },
  ],
  topics: ['DevOps', 'Terraform', 'Kubernetes', 'Ansible', 'Docker'],
  verifyUrl: 'https://ude.my/UC-2e11d813-96f2-43f9-a0b4-f5d9b67b36d0',
}
