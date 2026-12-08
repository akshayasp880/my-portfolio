export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly status: "Built & tested" | "In Progress";
  readonly description: string;
  readonly problem: string;
  readonly technologies: ReadonlyArray<string>;
  readonly features: ReadonlyArray<string>;
  readonly results: ReadonlyArray<string>;
  readonly github: string | null;
  readonly demo: string | null;
}

export interface Profile {
  readonly name: string;
  readonly wordmark: string;
  readonly initials: string;
  readonly profileImageUrl: string;
  readonly title: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly linkedin: string;
  readonly github: string;
  readonly resume: string | null;
  readonly headline: string;
  readonly introduction: string;
  readonly about: ReadonlyArray<string>;
  readonly contact: string;
  readonly footer: string;
}

export const profile: Profile = {
  name: "Akshay Sudam Pawar",
  wordmark: "AKSHAY PAWAR",
  initials: "AP",
  profileImageUrl: "/profile.jpeg",
  title: "Python Developer | AI & Machine Learning Enthusiast",
  location: "Maharashtra, India",
  email: "akshayasp880@gmail.com",
  phone: "+91 8010950949",
  phoneHref: "+918010950949",
  linkedin: "https://www.linkedin.com/in/akshay-pawar-96b58a290/",
  github: "https://github.com/akshayasp880",
  resume: "/resume.pdf",
  headline: "Building Intelligent Solutions Through Code and AI.",
  introduction:
    "I'm a Computer Science Engineering graduate passionate about Python, Artificial Intelligence, and building practical software solutions. I enjoy transforming ideas into intelligent applications that solve real-world problems.",
  about: [
    "I'm Akshay Sudam Pawar, a Computer Science Engineering graduate with a strong interest in Python development and Artificial Intelligence.",
    "My journey has involved exploring software development, building AI-powered applications, and understanding how technology can solve practical problems.",
    "Through internships and personal projects, I've gained exposure to Python programming, backend development, computer vision, Generative AI, and application development.",
    "I enjoy learning new technologies, experimenting with ideas, and continuously improving my technical and communication skills. My goal is to build meaningful software and intelligent systems that create real-world value.",
  ],
  contact:
    "I'm always interested in connecting with people, exploring new opportunities, and discussing ideas related to Python, Artificial Intelligence, and software development.",
  footer: "Building, Learning, and Innovating.",
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const skillGroups = [
  { title: "Programming Languages", icon: "code", skills: ["Python", "Java", "JavaScript"] },
  {
    title: "Artificial Intelligence & ML",
    icon: "brain",
    skills: [
      "Computer Vision",
      "OpenCV",
      "MediaPipe",
      "Natural Language Processing",
      "Gemini API",
      "Prompt Engineering",
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    skills: ["Spring", "Spring Boot", "JDBC", "Hibernate", "REST APIs"],
  },
  { title: "Frontend & Database", icon: "layout", skills: ["HTML5", "CSS3", "SQL"] },
  {
    title: "Core Computer Science",
    icon: "cpu",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Data Structures and Algorithms",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Software Engineering",
    icon: "workflow",
    skills: [
      "SDLC",
      "Requirement Analysis",
      "Application Development",
      "Debugging",
      "Code Optimization",
      "Agile Methodologies",
    ],
  },
  {
    title: "Development Tools",
    icon: "tools",
    skills: ["Git", "GitHub", "Eclipse IDE", "Visual Studio Code", "Maven", "Postman"],
  },
];

export const experiences = [
  {
    role: "Python Development Intern",
    organization: "Cognifyz Technologies",
    duration: "March 2025 – April 2025",
    tags: ["Python", "OOP", "Automation", "Agile"],
    responsibilities: [
      "Developed and debugged Python-based backend applications for data processing and automation.",
      "Applied object-oriented programming and clean coding practices.",
      "Automated a recurring data-processing task, reducing manual effort by approximately 30%.",
      "Maintained documentation and modular coding practices.",
      "Collaborated with team members in an Agile environment.",
    ],
  },
  {
    role: "Artificial Intelligence Intern",
    organization: "Codec Technologies Pvt. Ltd.",
    duration: "April 2025 – May 2025",
    tags: ["Generative AI", "Data Preparation", "AICTE-approved"],
    responsibilities: [
      "Assisted in building Generative AI-based solutions and worked on dataset preparation and preprocessing.",
      "Participated in model workflow development and evaluated and debugged AI outputs across test cases.",
      "Reported approximately 20–25% improvement in workflow efficiency.",
      "Worked within an AICTE-approved internship framework.",
    ],
  },
];

export const projects: ReadonlyArray<Project> = [
  {
    id: "multimodal",
    number: "01",
    title: "AI-Based Multimodal Communication Assessment Platform",
    category: "AI / COMPUTER VISION",
    status: "Built & tested",
    description:
      "A more complete picture of communication. An AI-powered platform that evaluates body language, speech delivery, and topic relevance to generate actionable feedback.",
    problem:
      "Manual communication assessment is time-intensive and can overlook the relationship between body language, speech and content. This platform brings those dimensions into one assessment workflow.",
    technologies: ["Python", "OpenCV", "MediaPipe", "NLP", "Gemini API", "Prompt Engineering"],
    features: [
      "AI-assisted communication evaluation",
      "Computer vision-based body language analysis",
      "Speech and content analysis",
      "Automated feedback generation",
      "Web-based assessment dashboard",
      "Modular analysis pipeline",
    ],
    results: [
      "Tested using 20+ mock interview recordings",
      "Approximately 40% reduction in manual feedback review time",
    ],
    github: null,
    demo: null,
  },
  {
    id: "emotion",
    number: "02",
    title: "Face & Emotion Detection System",
    category: "COMPUTER VISION",
    status: "Built & tested",
    description:
      "Reading expressions in real time. A computer vision application that detects human faces and recognizes five facial emotion categories.",
    problem:
      "Translate visual facial expressions into recognizable emotion categories using a real-time computer vision workflow.",
    technologies: ["Python", "OpenCV", "Computer Vision"],
    features: [
      "Real-time face detection",
      "Facial emotion recognition and classification",
      "Happy, Sad, Angry, Neutral and Surprised categories",
      "Iterative testing and optimization",
    ],
    results: ["Reported testing accuracy of approximately 85% across five emotion categories"],
    github: null,
    demo: null,
  },
  {
    id: "jarvis",
    number: "03",
    title: "AI Voice Assistant — JARVIS",
    category: "PERSONAL PROJECT",
    status: "In Progress",
    description:
      "Exploring a more natural way to interact with your desktop through voice, intelligent assistance, and application automation.",
    problem:
      "Explore how voice interaction can make common desktop tasks and application interactions more accessible and intuitive. Final functional capabilities are still to be confirmed.",
    technologies: [
      "Python",
      "SpeechRecognition",
      "pyttsx3",
      "PyAudio",
      "OpenCV",
      "DeepFace",
      "Porcupine",
      "Eel",
    ],
    features: [
      "Exploring voice interaction, speech-to-text and text-to-speech",
      "Planned voice activation and face authentication",
      "Exploring emotion-related functionality",
      "Planned desktop automation and application interaction",
    ],
    results: [],
    github: null,
    demo: null,
  },
  {
    id: "climate",
    number: "04",
    title: "Climate Intelligence Platform",
    category: "AI / ENVIRONMENT",
    status: "In Progress",
    description:
      "From forecasts to informed decisions. A developing concept that predicts environmental conditions, identifies risks, and explains what to do next.",
    problem:
      "A climate intelligence platform predicts what may happen, identifies risks, explains the prediction, and helps people decide what to do.",
    technologies: [],
    features: [
      "Planned live weather data integration",
      "Climate-related forecasting and environmental risk identification",
      "Data visualization and carbon impact insights",
      "AI-generated explanations and actionable recommendations",
    ],
    results: [],
    github: null,
    demo: null,
  },
];

export interface Credential {
  readonly title: string;
  readonly issuer: string | null;
  readonly date: string | null;
  readonly location: string | null;
  readonly skills: ReadonlyArray<string>;
  readonly url: string | null;
  readonly verified: boolean;
}

export const credentials: ReadonlyArray<Credential> = [
  {
    title: "Java Full Stack Development",
    issuer: null,
    date: "June 2026 – July 2026",
    location: "Pune",
    skills: ["Core Java", "OOP", "Spring Boot", "REST APIs", "SQL", "Eclipse IDE"],
    url: null,
    verified: true,
  },
  {
    title: "Core Python",
    issuer: null,
    date: "June 2025 – September 2025",
    location: "Yavatmal",
    skills: ["Python"],
    url: null,
    verified: true,
  },
  {
    title: "Blockchain Technology",
    issuer: null,
    date: "March 2026",
    location: "Yavatmal",
    skills: ["Blockchain Technology"],
    url: null,
    verified: true,
  },
  {
    title: "Advanced Data Engineering Skills",
    issuer: "LinkedIn Learning",
    date: "July 2026",
    location: null,
    skills: ["Data Engineering"],
    url: null,
    verified: true,
  },
  {
    title: "Deloitte Data Analytics",
    issuer: null,
    date: null,
    location: null,
    skills: [],
    url: null,
    verified: false,
  },
  {
    title: "Deloitte Cyber Job Simulation",
    issuer: null,
    date: null,
    location: null,
    skills: [],
    url: null,
    verified: false,
  },
  {
    title: "Advanced Excel / Masters in Advanced Excel",
    issuer: null,
    date: null,
    location: null,
    skills: [],
    url: null,
    verified: false,
  },
  {
    title: "Personality Development",
    issuer: null,
    date: null,
    location: null,
    skills: [],
    url: null,
    verified: false,
  },
  {
    title: "Capgemini — exact credential pending",
    issuer: null,
    date: null,
    location: null,
    skills: [],
    url: null,
    verified: false,
  },
];

export const education = [
  {
    title: "Bachelor of Engineering",
    subject: "Computer Science and Engineering",
    institution: "Jawaharlal Darda Institute of Engineering & Technology, Yavatmal",
    university: "Sant Gadge Baba Amravati University (SGBAU)",
    year: "2026",
    percentage: "75.52%",
  },
  {
    title: "Higher Secondary Certificate",
    subject: "HSC",
    institution: "Ishwar Deshmukh Military School & Junior College, Digras",
    university: null,
    year: "2022",
    percentage: "83.17%",
  },
  {
    title: "Secondary School Certificate",
    subject: "SSC",
    institution: "Ishwar Deshmukh Military School & Junior College, Digras",
    university: null,
    year: "2020",
    percentage: "86.80%",
  },
];

export const achievements = [
  {
    title: "National-Level Hackathon",
    subtitle: "Kurukshetra, Pune",
    icon: "code",
    description:
      "Collaborated with a team in a time-constrained, national-level problem-solving environment.",
  },
  {
    title: "Volleyball Team Captain",
    subtitle: "University-level representation",
    icon: "trophy",
    description:
      "Led the college volleyball team and represented the college at the university level.",
  },
  {
    title: "CSI Chapter Event Anchor",
    subtitle: "Communication & coordination",
    icon: "mic",
    description:
      "Contributed to event coordination and anchoring, strengthening public-speaking abilities.",
  },
  {
    title: "Magazine Committee Member",
    subtitle: "College community",
    icon: "book",
    description:
      "Worked with peers on planning, creative collaboration, and college magazine activities.",
  },
];

export const interests = [
  "Volleyball",
  "Kabaddi",
  "Taekwondo",
  "Running",
  "NSS & college activities",
];
export const exploring = [
  "Retrieval-Augmented Generation (RAG)",
  "Embeddings",
  "Vector Databases",
  "LLM APIs",
  "AI Agents & Tool Calling",
  "Machine Learning Model Lifecycle",
  "Cloud-Native Development",
  "AI-powered Backend Applications",
];

export const sectionCopy = {
  about: {
    eyebrow: "01 / THE PERSON BEHIND THE CODE",
    title: "Beyond the Code",
    description: "Curiosity-driven. Purpose-built. Always learning.",
  },
  skills: {
    eyebrow: "02 / SKILLS & TECHNOLOGIES",
    title: "My Technical Arsenal",
    description: "The tools and foundations I bring to every problem.",
  },
  experience: {
    eyebrow: "03 / REAL-WORLD EXPERIENCE",
    title: "Where I've Grown Professionally",
    description: "Turning classroom foundations into hands-on experience.",
  },
  projects: {
    eyebrow: "04 / SELECTED WORK",
    title: "Ideas, turned into applications.",
    description: "A selection of things I've built — and what I'm building next.",
  },
  certifications: {
    eyebrow: "05 / KEEP MOVING FORWARD",
    title: "Certifications & Continuous Learning",
    description: "Investing in knowledge. Building stronger foundations.",
  },
  education: {
    eyebrow: "06 / EDUCATION",
    title: "My Academic Journey",
    description: "A foundation in engineering. A mindset for lifelong learning.",
  },
  achievements: {
    eyebrow: "07 / MORE THAN A DEVELOPER",
    title: "Leadership Beyond Technology",
    description: "Teamwork, communication, and showing up beyond the screen.",
  },
  exploring: {
    eyebrow: "THE NEXT CHAPTER",
    title: "Currently Exploring",
    description: "New questions. New possibilities. These are my current learning interests.",
  },
  contact: { eyebrow: "08 / LET'S CONNECT", title: "Let's Build Something Meaningful." },
};
