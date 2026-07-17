export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  overview: string;
  tags: string[];
  image: string;
  problem: string;
  targetUsers: string;
  role: string;
  research: string;
  userFlow: string[];
  wireframes: string;
  designDecisions: string;
  finalUi: string;
  outcome: string;
  color: string; // Gradient color theme for card highlight
}

export interface DevProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  details: string[];
}

export const uxProjects: CaseStudy[] = [
  {
    id: 'medease',
    title: 'MedEase',
    subtitle: 'Healthcare Appointment & Patient Support Platform',
    overview: 'A digital healthcare experience designed to streamline clinical bookings, store secure health records, and support chronic patients with intuitive reminders.',
    tags: ['Healthcare', 'Mobile App', 'UI/UX Design'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    problem: 'Patients often face long wait times, confusing booking processes, and have no central dashboard to track their medication history or chronic conditions.',
    targetUsers: 'Busy working professionals, elderly patients needing simple interfaces, and care givers.',
    role: 'Lead UI/UX Designer (User Research, Wireframing, Hi-Fi Visuals, Interactive Prototyping)',
    research: 'Conducted interviews with 8 patients and 2 doctors. Discovered that 70% of patients forget medication schedules and find current appointment tools highly confusing.',
    userFlow: [
      'Launch App & Quick Bio-Auth Login',
      'Select Clinic/Specialist or search by symptoms',
      'Choose real-time slot and input reason for visit',
      'Confirm appointment and add to calendar',
      'Access prescription list & setup automatic reminders'
    ],
    wireframes: 'Created low-fidelity sketches outlining the home grid layout, doctor selection card, and modular calendar selector. Transitioned into mid-fidelity screens focused on hierarchy.',
    designDecisions: 'Chose a calming teal and soft slate color palette (#0D9488) to reduce medical anxiety. Standardized button heights at 48px to accommodate finger targets for senior citizens.',
    finalUi: 'Developed high-fidelity prototypes in Figma featuring a dark glassmorphic patient portal, fluid animations, and high contrast typography (Outfit) for maximum accessibility.',
    outcome: 'Completed a verified concept system that was highly praised by student peers for its intuitive navigation, clean aesthetic, and thoughtful accessibility choices.',
    color: 'from-[#0D9488] to-[#14b8a6]'
  },
  {
    id: 'financeflow',
    title: 'FinanceFlow',
    subtitle: 'Personal Finance & Wealth Dashboard',
    overview: 'A clean, centralized dashboard helping young adults track budget metrics, visualize investment distribution, and receive custom saving insights.',
    tags: ['Fintech', 'Web App', 'Dashboard'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    problem: 'Most budget calculators feel technical, boring, or overwhelm users with raw spreadsheets, leading to quick abandonment.',
    targetUsers: 'College students, young developers, and freelance professionals seeking simplified financial control.',
    role: 'Product Designer (Information Architecture, Dashboard Layouts, Micro-interactions)',
    research: 'Competitor analysis of Mint, YNAB, and Robinhood. Highlighted a gap for an app that explains budgets using simple visuals rather than complex categories.',
    userFlow: [
      'Sign up & Link test accounts securely',
      'View consolidated net worth and monthly progress circle',
      'Analyze cash flow bar charts & click anomaly warnings',
      'Establish a saving target & allocate funds to virtual vaults'
    ],
    wireframes: 'Created structural responsive wireframes showcasing the sidebar navigation, responsive grid cells, and collapsing side drawer for quick transactions.',
    designDecisions: 'Implemented high-contrast neon accents (#818cf8, #34d399) set against a dark primary background (#09090b) to create a premium, gamified dashboard vibe.',
    finalUi: 'Designed interactive web dashboard screens with glass card sections, sleek hover effects, and clean tooltips displaying real-time calculations.',
    outcome: 'Produced a cohesive dashboard mockup which demonstrates clear data hierarchy, complex form state flows, and smooth responsive resizing.',
    color: 'from-[#6366f1] to-[#818cf8]'
  },
  {
    id: 'travelnest',
    title: 'TravelNest',
    subtitle: 'AI Travel Companion & Planner',
    overview: 'A smart itinerary builder that crafts personalized, budget-friendly day schedules using AI, matching individual travel styles.',
    tags: ['Travel', 'AI Agent', 'UI/UX Design'],
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    problem: 'Planning trips involves scanning dozens of blogs, maps, and reservation channels, leading to planning exhaustion and disjointed schedules.',
    targetUsers: 'Solo backpackers, family vacation organizers, and weekend adventurers.',
    role: 'UX Researcher & Interaction Designer (Persona Building, User Journey Mapping, Prompt flow visual design)',
    research: 'Surveyed 25 travelers; 84% agreed that plotting sequential coordinates on Google Maps while cross-referencing timings is the most tedious part of traveling.',
    userFlow: [
      'Specify destination, budget slider, and trip vibe chips (e.g. food, history, nature)',
      'AI generates a 3-day responsive map view timeline',
      'Drag and drop cards to reorder stops or request alternate routes',
      'Export offline-compatible map packages and share link'
    ],
    wireframes: 'Designed a split-screen viewport wireframe: map interactive coordinates on the right, and editable drag-and-drop cards on the left.',
    designDecisions: 'Selected warm orange and deep charcoal (#f97316) to evoke warmth and wanderlust. Standardized rounded cards (16px) for an modern, friendly aesthetic.',
    finalUi: 'Polished to perfection with elegant micro-transitions, floating action action buttons, and beautiful high-resolution destination image frames.',
    outcome: 'Successfully validated the interaction patterns through user testing with interactive prototypes, showcasing rapid customization.',
    color: 'from-[#f97316] to-[#fb923c]'
  },
  {
    id: 'plantify',
    title: 'Plantify',
    subtitle: 'Smart Plant Care & Monitoring App',
    overview: 'A mobile companion connecting IoT moisture sensors to custom plant schedules, making gardening effortless for beginners.',
    tags: ['IoT', 'Gardening', 'Mobile App'],
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80',
    problem: 'Aspiring indoor gardeners frequently kill their plants due to overwatering or incorrect sun exposure, failing to recognize warning signs.',
    targetUsers: 'Urban dwellers, indoor gardeners, and houseplant hobbyists.',
    role: 'Lead Designer & Prototyper (Brand Identity, App Layouts, Sensor Integration UI)',
    research: 'Conducted a survey on plant care and found that 60% of indoor plants die from simple watering errors that could be prevented by real-time status alerts.',
    userFlow: [
      'Add plant via camera photo scanner or search catalog',
      'Sync virtual card with Bluetooth IoT sensor',
      'Receive push notifications detailing water, light, and humidity needs',
      'Log daily progress with photo uploads'
    ],
    wireframes: 'Sketched a card-based home feed focusing on plant status rings (hydrated, thirsty, critical) and simplified sensor health indicators.',
    designDecisions: 'Styled with organic green gradients (#22c55e) and modern sans-serif typography. Used clean status icons to convey warnings instantly.',
    finalUi: 'Designed a stunning plant profile screen including smooth fluid gauges, historical health charts, and custom care alert badges.',
    outcome: 'Represented a high-fidelity visual concept illustrating how IoT data can be translated into straightforward actions for general users.',
    color: 'from-[#22c55e] to-[#4ade80]'
  }
];

export const devProjects: DevProject[] = [
  {
    id: 'sql-agent',
    title: 'Multilingual SQL Query Agent',
    description: 'An AI-powered system translating natural language questions in English, Tamil, and Hindi into optimized SQL queries, executing them against database servers and generating summarized text insights.',
    tags: ['React', 'Python', 'LLM API', 'SQL', 'FastAPI'],
    github: 'https://github.com/Dhivya-Nishanthini',
    details: [
      'Designed a clean React frontend with database connection status widgets and SQL statement formatting.',
      'Developed a FastAPI backend integrating OpenAI/Anthropic APIs for robust prompt query formulation.',
      'Integrated an automated table schema parsing algorithm, ensuring query accuracy reaches over 92%.',
      'Configured input query validation filters to prevent malicious SQL injections.'
    ]
  },
  {
    id: 'agrovision',
    title: 'AgroVision Insights',
    description: 'A smart farming dashboard combining machine learning models for soil classification, real-time crop yields, and seasonal rain patterns, designed with modern charts and data models.',
    tags: ['Python', 'Scikit-Learn', 'React', 'Tailwind', 'Flask'],
    github: 'https://github.com/Dhivya-Nishanthini',
    details: [
      'Implemented Random Forest classification models achieving 89% accuracy in predicting crop suitability.',
      'Designed dynamic dashboard visualizations using Chart.js displaying humidity, pH levels, and market rates.',
      'Optimized React state renders to handle real-time weather API streams and sensor mock data.',
      'Ensured full responsive layout design suited for farmers using mobile interfaces in the field.'
    ]
  },
  {
    id: 'farmer-retailer',
    title: 'Farmer-to-Retailer Trading Platform',
    description: 'A MERN stack marketplace that cuts out middlemen, allowing farmers to post crop listings and retailers to bid on or buy bulk produce directly with secure invoice options.',
    tags: ['Node.js', 'Express', 'React', 'MongoDB', 'JWT Auth'],
    github: 'https://github.com/Dhivya-Nishanthini',
    details: [
      'Built a custom REST API using Node/Express handling crop categories, pricing, and biddings.',
      'Created protected routing using JWT tokens separating farmer profiles and retailer checkout roles.',
      'Integrated image uploading for crop listings via base64 storage in MongoDB database.',
      'Developed transaction validation scripts ensuring transparent billing records.'
    ]
  },
  {
    id: 'login-auth',
    title: 'Login Authentication System',
    description: 'A production-ready secure authentication gateway using salted-hash cryptographies, email confirmations, session storage, and role permissions configuration.',
    tags: ['React', 'CSS3', 'NodeJS', 'Express', 'JWT', 'Bcrypt'],
    github: 'https://github.com/Dhivya-Nishanthini',
    details: [
      'Engineered password hashing algorithms utilizing Bcrypt with robust custom salting configurations.',
      'Implemented JWT tokens in HTTP-only cookies, effectively preventing XSS security attacks.',
      'Configured session timeouts and automatic redirection workflows for unauthorized endpoints.',
      'Optimized accessibility with strict keyboard navigation loops and active ARIA labeling.'
    ]
  }
];
