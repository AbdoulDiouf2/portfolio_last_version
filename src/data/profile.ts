// Single source of truth for the facts shown on the site and used by the assistant.
// Every fact that appears in more than one place lives here, in both languages.

export type Lang = 'fr' | 'en';
export type Localized = { fr: string; en: string };

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  titleFr: string;
  titleEn: string;
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    titleFr: 'Langages de programmation',
    titleEn: 'Programming languages',
    category: 'programming',
    skills: [
      { name: 'Python', level: 4 },
      { name: 'SQL', level: 4 },
      { name: 'Java', level: 3 },
      { name: 'C', level: 3 },
      { name: 'JavaScript', level: 2 },
      { name: 'HTML/CSS', level: 2 },
      { name: 'C#', level: 2 },
      { name: 'R', level: 2 },
    ],
  },
  {
    titleFr: 'BI & Data',
    titleEn: 'BI & Data',
    category: 'data',
    skills: [
      { name: 'Hadoop/HDFS', level: 4 },
      { name: 'Power BI', level: 4 },
      { name: 'SQL Developer', level: 4 },
      { name: 'MySQL, PL/SQL', level: 4 },
      { name: 'Looker Studio', level: 3 },
      { name: 'Talend', level: 2 },
      { name: 'NoSQL', level: 2 },
      { name: 'SPARK', level: 2 },
      { name: 'SAP BI 4', level: 2 },
    ],
  },
  {
    titleFr: 'Développement & DevOps',
    titleEn: 'Development & DevOps',
    category: 'devops',
    skills: [
      { name: 'Docker', level: 4 },
      { name: 'Docker-Compose', level: 4 },
      { name: 'DockerHub', level: 4 },
      { name: 'GIT', level: 4 },
      { name: 'Trello (Kanban)', level: 4 },
      { name: 'Visual Studio Code', level: 4 },
      { name: 'MongoDB', level: 2 },
      { name: 'ArcGIS', level: 2 },
      { name: 'NEO4J', level: 2 },
    ],
  },
  {
    titleFr: 'Autres outils',
    titleEn: 'Other tools',
    category: 'tools',
    skills: [
      { name: 'Jupyter Notebook', level: 4 },
      { name: 'Google Workspace', level: 4 },
      { name: 'Pack Microsoft', level: 4 },
      { name: 'Eclipse', level: 3 },
      { name: 'Streamlit', level: 2 },
      { name: 'Elastic Search', level: 2 },
      { name: 'Scala', level: 2 },
      { name: 'LLM', level: 2 },
    ],
  },
];

export interface Experience {
  id: number;
  type: 'work' | 'education' | 'project';
  title: Localized;
  organization: Localized;
  date: Localized;
  description: { fr: string[]; en: string[] };
  illustration?: string;
  skills?: string[];
  links?: { label: Localized; href: string; type?: 'github' | 'pdf' | 'website' | 'external' | 'image' | 'doc' }[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    type: 'work',
    title: {
      fr: "Développement d'un outil de Data Catalog et Data Lineage",
      en: 'Development of a Data Catalog and Data Lineage tool',
    },
    organization: { fr: 'ORANGE SONATEL – Pôle Data', en: 'ORANGE SONATEL – Data Unit' },
    date: { fr: 'Mai 2025 — Sept. 2025', en: 'May 2025 — Sep. 2025' },
    description: {
      fr: [
        'Description des missions:',
        'Conception et développement de deux solutions visant à optimiser la gestion des métadonnées et la traçabilité des données.',
        '',
        'Outil de Data Catalog:',
        '- Remplacement d\'un suivi Excel par une application web permettant de centraliser et automatiser la documentation des tables refined',
        '- Détection automatique des nouvelles tables via logs/métadonnées HDFS',
        '- Récupération des métadonnées depuis Cloudera, Elasticsearch et Grafana',
        '- Génération de descriptions sémantiques (LLM) à partir des noms de tables et colonnes',
        '',
        'Outil de Data Lineage:',
        '- Visualisation des dépendances entre tables (trusted, refined, reposting)',
        '- Identification des impacts en cas de modification des sources',
        '- Graphe interactif facilitant la gouvernance des données',
        '',
        'Technologies et outils:',
        '- Big Data: Cloudera (Hadoop, HDFS, NiFi, Oozie), Apache Spark (Scala / Python)',
        '- Bases: Elasticsearch, HDFS, bases relationnelles',
        '- Observabilité: Grafana',
        '- Langages: Python, Scala, SQL',
        '- Frontend/Backend: React.js, REST APIs',
        '- IA / LLM: génération automatique de descriptions',
        '- Visualisation: Neo4j',
      ],
      en: [
        'Missions:',
        'Design and development of two solutions to improve metadata management and data traceability.',
        '',
        'Data Catalog tool:',
        '- Replaced Excel tracking with a web app that centralizes and automates documentation of refined tables',
        '- Automatic detection of new tables via HDFS logs and metadata',
        '- Metadata retrieval from Cloudera, Elasticsearch and Grafana',
        '- Semantic description generation (LLM) from table and column names',
        '',
        'Data Lineage tool:',
        '- Visualization of dependencies between tables (trusted, refined, reposting)',
        '- Impact analysis when sources change',
        '- Interactive graph that supports data governance',
        '',
        'Technologies and tools:',
        '- Big Data: Cloudera (Hadoop, HDFS, NiFi, Oozie), Apache Spark (Scala / Python)',
        '- Databases: Elasticsearch, HDFS, relational databases',
        '- Observability: Grafana',
        '- Languages: Python, Scala, SQL',
        '- Frontend/Backend: React.js, REST APIs',
        '- AI / LLM: automatic description generation',
        '- Visualization: Neo4j',
      ],
    },
    illustration: 'Images/logo_sonatel.jpg',
    skills: ['Cloudera', 'Hadoop', 'HDFS', 'NiFi', 'Oozie', 'Spark', 'Scala', 'Python', 'SQL', 'Elasticsearch', 'Grafana', 'React', 'REST', 'LLM', 'Neo4j'],
    links: [{ label: { fr: 'Voir le logo', en: 'View the logo' }, href: 'Images/logo_sonatel.jpg', type: 'image' }],
  },
  {
    id: 2,
    type: 'work',
    title: {
      fr: 'Stage Assistant Chargé Méthodes - Pilotage Zone NE',
      en: 'Intern — Methods Assistant, NE Zone Operations',
    },
    organization: { fr: 'DALKIA EN', en: 'DALKIA EN' },
    date: { fr: 'Avr. 2024 — Oct. 2024', en: 'Apr. 2024 — Oct. 2024' },
    description: {
      fr: [
        'Missions:',
        '- Participation au développement de la GMAO',
        '- Conception de rapports analytiques sur Looker Studio',
        '- Optimisation des scripts d\'import de données',
        '- Automatisation de tâches via macros pour l\'équipe pilotage',
        '- Mise en place d\'indicateurs de performance (KPI) des prestataires',
        'Résultats:',
        '- Amélioration de la fiabilité du reporting',
        '- Réduction du temps de préparation des rapports',
      ],
      en: [
        'Missions:',
        '- Contributed to the development of the CMMS',
        '- Designed analytical reports in Looker Studio',
        '- Optimized data import scripts',
        '- Automated tasks with macros for the operations team',
        '- Defined contractor performance indicators (KPIs)',
        'Results:',
        '- Improved reporting reliability',
        '- Reduced report preparation time',
      ],
    },
    illustration: 'Images/dalkia.jpg',
    skills: ['GMAO', 'Looker Studio', 'Automatisation', 'Macros', 'KPI', 'Data Visualization', 'Reporting'],
    links: [{ label: { fr: "Voir l'illustration", en: 'View the illustration' }, href: 'Images/dalkia.jpg', type: 'image' }],
  },
  {
    id: 3,
    type: 'work',
    title: {
      fr: 'Stagiaire Agent de Production',
      en: 'Production Agent Intern',
    },
    organization: { fr: 'La POSTE - PIC de Rouen Madrillet', en: 'La POSTE - PIC de Rouen Madrillet' },
    date: { fr: 'Juin 2023 — Juil. 2023', en: 'Jun. 2023 — Jul. 2023' },
    description: {
      fr: [
        'Missions:',
        '- Triage automatisé du courrier',
        '- Manutention et organisation des flux',
        '- Support aux opérations logistiques',
      ],
      en: [
        'Missions:',
        '- Automated mail sorting',
        '- Material handling and flow organization',
        '- Support for logistics operations',
      ],
    },
    illustration: 'Images/poste.jpg',
    skills: ['Tri automatisé', 'Manutention', 'Organisation', 'Logistique', 'Rigueur'],
    links: [{ label: { fr: "Voir l'illustration", en: 'View the illustration' }, href: 'Images/poste.jpg', type: 'image' }],
  },
  {
    id: 4,
    type: 'work',
    title: {
      fr: "Stagiaire à la Direction des Opérateurs et des Opérations Internationales (DOI)",
      en: 'Intern — Directorate for Operators and International Operations (DOI)',
    },
    organization: { fr: 'Orange Sénégal', en: 'Orange Senegal' },
    date: { fr: 'Juil. 2022 — Août 2022', en: 'Jul. 2022 — Aug. 2022' },
    description: {
      fr: [
        'Missions:',
        '- Appui à la gestion des opérations internationales',
        '- Suivi des indicateurs de performance',
        '- Contribution à l\'élaboration de rapports',
      ],
      en: [
        'Missions:',
        '- Supported international operations management',
        '- Monitored performance indicators',
        '- Contributed to report preparation',
      ],
    },
    illustration: 'Images/logo_sonatel.jpg',
    skills: ['Opérations internationales', 'KPI', 'Reporting', 'Communication', 'Organisation'],
    links: [{ label: { fr: 'Voir le logo', en: 'View the logo' }, href: 'Images/logo_sonatel.jpg', type: 'image' }],
  },
  {
    id: 5,
    type: 'work',
    title: {
      fr: "Stagiaire à la Direction des Systèmes d'Information (DSI)",
      en: 'Intern — Information Systems Directorate (DSI)',
    },
    organization: { fr: 'Orange Sénégal', en: 'Orange Senegal' },
    date: { fr: 'Juil. 2021 — Août 2021', en: 'Jul. 2021 — Aug. 2021' },
    description: {
      fr: [
        'Missions:',
        '- Configuration de postes de travail',
        '- Activation et gestion de BitLocker',
        '- Maintenance et dépannage des machines',
        '- Support bureautique aux utilisateurs',
      ],
      en: [
        'Missions:',
        '- Configured workstations',
        '- Activated and managed BitLocker',
        '- Maintained and repaired machines',
        '- Provided desktop support to users',
      ],
    },
    illustration: 'Images/logo_sonatel.jpg',
    skills: ['Support IT', 'Configuration postes', 'BitLocker', 'Maintenance', 'Dépannage'],
    links: [{ label: { fr: 'Voir le logo', en: 'View the logo' }, href: 'Images/logo_sonatel.jpg', type: 'image' }],
  },
];

export interface Journey {
  location: Localized;
  period: string;
  phaseKey: string;
  description: Localized;
}

export const journeys: Journey[] = [
  {
    location: { fr: 'Dakar, Sénégal', en: 'Dakar, Senegal' },
    period: '2019-2022',
    phaseKey: 'about.phases.initial',
    description: {
      fr: 'Baccalauréat S2 — Classes Préparatoires Scientifiques (ESMT)',
      en: 'Science Baccalaureate S2 — Preparatory Science Classes (ESMT)',
    },
  },
  {
    location: { fr: 'Rouen, France', en: 'Rouen, France' },
    period: '2022-2025',
    phaseKey: 'about.phases.engineering',
    description: {
      fr: "Diplôme d'ingénieur Big Data — ESIGELEC",
      en: 'Big Data Engineering Degree — ESIGELEC',
    },
  },
];

export interface Education {
  school: string;
  period: string;
  degree: Localized;
  items: Localized[];
}

export const education: Education[] = [
  {
    school: 'ESIGELEC — Rouen, France',
    period: '2022 – 2025',
    degree: { fr: "Diplôme d'ingénieur — Big Data & Transformation Numérique", en: 'Engineering Degree — Big Data & Digital Transformation' },
    items: [
      { fr: 'C#, Azure Cloud', en: 'C#, Azure Cloud' },
      { fr: 'SQL, Talend, PL/SQL, Power BI', en: 'SQL, Talend, PL/SQL, Power BI' },
      { fr: 'Python, Hadoop, Hive, R, SIG, d3.js', en: 'Python, Hadoop, Hive, R, GIS, d3.js' },
    ],
  },
  {
    school: 'ESMT — Dakar, Sénégal',
    period: '2020 – 2022',
    degree: { fr: 'Classes Préparatoires Scientifiques (CPS)', en: 'Preparatory Science Classes (CPS)' },
    items: [
      { fr: 'Mathématiques', en: 'Mathematics' },
      { fr: 'Physique', en: 'Physics' },
      { fr: "Sciences de l'Ingénieur", en: 'Engineering Sciences' },
    ],
  },
  {
    school: 'Lycée d’Excellence Birago DIOP — Dakar',
    period: '2019 – 2020',
    degree: { fr: 'Baccalauréat Scientifique — Série S2', en: 'Science Baccalaureate — S2' },
    items: [],
  },
];

export const facts = {
  birthDate: '2001-11-12',
  summary: {
    fr: "Abdoul Ahad Mbacké Diouf est ingénieur Big Data diplômé de l'ESIGELEC (Rouen, 2025) et fondateur de MAADEC. Consultant IT spécialisé en backend, infrastructure et data engineering.",
    en: "Abdoul Ahad Mbacké Diouf is a Big Data engineer, graduated from ESIGELEC (Rouen, 2025) and founder of MAADEC. IT consultant specializing in backend, infrastructure and data engineering.",
  },
  maadec: {
    fr: 'MAADEC est la structure de consulting IT fondée par Abdoul Ahad. Elle intervient sur des missions backend, infrastructure et data engineering pour des clients B2B.',
    en: 'MAADEC is the IT consulting firm founded by Abdoul Ahad. It provides backend, infrastructure and data engineering services to B2B clients.',
  },
  interests: {
    fr: "Centres d'intérêt :\n\nData & IA, technologies cloud, développement backend\nFootball, Scrabble\nHackathons, projets open source\nSIG & géomatique",
    en: 'Interests:\n\nData & AI, cloud technologies, backend development\nFootball, Scrabble\nHackathons, open source projects\nGIS & geomatics',
  },
  languages: {
    fr: 'Langues :\n\nFrançais — courant\nAnglais — TOEIC B2\nWolof — natif',
    en: 'Languages:\n\nFrench — fluent\nEnglish — TOEIC B2\nWolof — native',
  },
  philosophy: {
    fr: "« La data n'est pas juste des chiffres, c'est l'art de transformer l'information en impact positif. »\n\nValeurs : Innovation, Durabilité, Collaboration, Excellence.",
    en: "Data isn't just numbers — it's the art of turning information into positive impact.\n\nValues: Innovation, Sustainability, Collaboration, Excellence.",
  },
  contact: {
    fr: 'Contact :\n\nEmail : aad.mbacke691@gmail.com\nTél : +33 7 49 05 18 79\nLinkedIn : linkedin.com/in/abdoul-ahad-mbacké-diouf-5b04b4213\nGitHub : github.com/AbdoulDiouf2\nMAADEC : maadec.vercel.app',
    en: 'Contact:\n\nEmail: aad.mbacke691@gmail.com\nPhone: +33 7 49 05 18 79\nLinkedIn: linkedin.com/in/abdoul-ahad-mbacké-diouf-5b04b4213\nGitHub: github.com/AbdoulDiouf2\nMAADEC: maadec.vercel.app',
  },
  location: {
    fr: 'Basé à Gif-sur-Yvette (France). Originaire de Dakar, Sénégal. A étudié à Rouen (ESIGELEC).',
    en: 'Based in Gif-sur-Yvette, France. Originally from Dakar, Senegal. Studied in Rouen (ESIGELEC).',
  },
  future: {
    fr: "Abdoul Ahad vise à s'imposer comme consultant IT et data engineer indépendant, tout en développant MAADEC. Ses objectifs : infrastructure cloud, systèmes de données critiques, et contribution à des projets à impact.",
    en: 'Abdoul Ahad aims to establish himself as an independent IT consultant and data engineer, while growing MAADEC. Focus areas: cloud infrastructure, critical data systems, and impact-driven projects.',
  },
  stackNote: {
    fr: 'Python et SQL sont ses langages principaux. Il utilise Hadoop/HDFS et Apache Spark pour le traitement Big Data, Docker pour le déploiement. Il travaille aussi avec React et Node.js.',
    en: 'Python and SQL are his main languages. He uses Hadoop/HDFS and Apache Spark for Big Data processing, Docker for deployment. He also works with React and Node.js.',
  },
} satisfies Record<string, Localized | string>;
