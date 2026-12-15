export const site = {
  name: "Thomas Tadege Eshibel",
  shortName: "Thomas Tadege",
  title: "Full-Stack Developer & Second-Year Space Science Student",
  school: "Shaggar Institute of Technology",
  department: "Space Science",
  email: "thomas.t.eshibel@gmail.com",
  github: "https://github.com/THOMASthomas2026",
  githubUser: "THOMASthomas2026",
  telegram: "@saintgebrel",
  telegramUrl: "https://t.me/saintgebrel",
  whatsappUrl: "https://wa.me/qr/H2VHUGCBPFYTM1",
  linkedinUrl: "https://www.linkedin.com/in/thomas-tadege-2415433b1",
  location: "Addis Ababa, Ethiopia",
  tagline: "Building with code. Exploring with science. Solving real problems.",
  vision:
    "To become a strong Full-Stack Developer while continuing to grow in Space Science and scientific problem solving, combining software, engineering, mathematics, physics, and space-related applications."
};

export const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Journey", path: "/journey" },
  { label: "Academic", path: "/academic" },
  { label: "Certificates", path: "/certificates" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Vision", path: "/vision" },
  { label: "Contact", path: "/contact" }
];

export const projects = [
  {
    title: "Personal Fitness Tracker",
    type: "Fitness Web Application",
    status: "Completed project",
    description:
      "A personal fitness tracking web application with an organized interface for managing fitness-related activities.",
    problem:
      "Fitness information is easier to use when it is organized into one clear, accessible web interface.",
    approach:
      "The application provides a browser-based fitness tracking experience with a focused login and activity interface.",
    technologies: ["Web application"],
    live: "https://personal-fitness-tracker-drab.vercel.app/login.html",
    github: "https://github.com/THOMASthomas2026/Personal-Fitness-Tracker",
    screenshots: [
      {
        src: "/images/projects/personal-fitness-tracker/preview.webp",
        alt: "Stride Personal Fitness Tracker overview dashboard showing daily calorie target, BMI and BMR estimates, and weekly workout progress",
        caption: "Overview dashboard with daily calorie ring, BMI/BMR metrics, and weekly workout tracker"
      },
      {
        src: "/images/projects/personal-fitness-tracker/screenshot-01.webp",
        alt: "Stride Personal Fitness Tracker login page",
        caption: "Authentication entry screen for Stride"
      }
    ],
    learned:
      "Presenting fitness-related information through an organized, accessible web interface."
  },
  {
    title: "English Arena",
    type: "Web Learning Platform",
    status: "Completed project",
    description:
      "An English learning and interactive quiz platform designed to help Grade 12 students practice English through structured exercises and quizzes.",
    problem:
      "Grade 12 students need accessible ways to review English concepts and practice through active question-based learning.",
    approach:
      "The platform presents learning and quiz activities through a browser-based interface designed for regular practice.",
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
    live: "https://english-arena-smoky.vercel.app/",
    github: "https://github.com/THOMASthomas2026/english-arena",
    screenshots: [
      {
        src: "/images/projects/english-arena/preview.webp",
        alt: "English Arena landing hero section — Your Gateway to English Proficiency",
        caption: "Hero section introducing English Arena for Grade 12 learners in North Shewa"
      },
      {
        src: "/images/projects/english-arena/screenshot-03.webp",
        alt: "English Arena learning pathways showing 267+ English questions and 145+ Aptitude Academy questions",
        caption: "English Learning & Aptitude Academy pathways with structured Grade 12 notes and question banks"
      },
      {
        src: "/images/projects/english-arena/screenshot-01.webp",
        alt: "English Arena Three Voices, One Vision for Education leadership and educator collaboration section",
        caption: "Three Voices, One Vision for Education — developer, educator, and leadership collaboration"
      },
      {
        src: "/images/projects/english-arena/screenshot-02.webp",
        alt: "English Arena student sign-in modal",
        caption: "Student learning space sign-in modal"
      }
    ],
    learned:
      "Building a focused educational interface and organizing learning content into interactive quiz experiences."
  },
  {
    title: "EquipmentCare",
    type: "Academic Team Project",
    status: "Completed academic project",
    description:
      "An equipment maintenance and repair management system for organizing maintenance records, repair work, and equipment information.",
    problem:
      "Equipment maintenance information can become difficult to track without a structured system for records and work progress.",
    approach:
      "The academic team project uses a JavaFX desktop interface with Java, Maven, and SQLite to organize application data.",
    technologies: ["Java", "JavaFX", "Maven", "SQLite"],
    github: "https://github.com/THOMASthomas2026/EquipmentCare-Development",
    screenshots: [
      {
        src: "/images/projects/equipment-care/preview.png",
        alt: "EquipmentCare sign-in screen with equipment management and maintenance system branding",
        caption: "EquipmentCare desktop sign-in experience for equipment management and maintenance"
      }
    ],
    learned:
      "Applying object-oriented development, desktop interface design, Maven project structure, and relational data storage in a team project."
  },
  {
    title: "Aksum Orbit / LunarBase",
    type: "Space Mission Simulation",
    status: "Completed prototype",
    description:
      "A space exploration and lunar mission simulation project involving mission planning, visualization, and research-based mission data.",
    problem:
      "Mission planning concepts can be difficult to understand without a visual system for connecting mission stages, resources, and research information.",
    approach:
      "The project explores mission simulation and data visualization concepts as an evolving learning and prototyping effort.",
    technologies: ["Mission planning", "Data visualization", "Research-based data"],
    live: "https://aksum-orbit.pages.dev/",
    screenshots: [
      {
        src: "/images/projects/aksum-orbit/preview.png",
        alt: "Aksum Orbit NASA Space Apps mission simulator interface showing lunar outpost command and mission progress",
        caption: "NASA Space Apps mission simulator interface for lunar outpost command and mission progress"
      }
    ],
    learned:
      "Connecting space-related concepts with software modeling and interactive presentation."
  },
  {
    title: "LearnHub",
    type: "Full-Stack Learning Project",
    status: "Completed learning project",
    description:
      "A full-stack learning and development project for exploring structured learning experiences and connected application architecture.",
    problem:
      "Learning software development is more meaningful when concepts are exercised inside a complete application.",
    approach:
      "The project is being developed with React on the frontend and Node.js, Express, and PostgreSQL for application and data services.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/THOMASthomas2026/LearnHub",
    demo: "/learnhub",
    screenshots: [
      {
        src: "/images/projects/learnhub/dashboard-preview.png",
        alt: "LearnHub learning dashboard with course progress, enrolled courses, learning path, recent activity, and modern web development course card",
        caption: "LearnHub dashboard with course progress, learning path, enrolled courses, and recent activity"
      }
    ],
    learned:
      "Connecting frontend interfaces with backend APIs and relational data in a full-stack development workflow."
  },
  {
    title: "Thomas Tadege Personal Portfolio",
    type: "Personal Project",
    status: "Completed project",
    description:
      "A professional portfolio designed to present my academic background, technical development, practical projects, interests, and future direction. It serves as a central place for scholarship opportunities, mentors, collaborators, and people interested in my work.",
    problem:
      "I needed a professional way to communicate who I am, what I have learned, what I have built, and where I am going.",
    approach:
      "I designed the portfolio around my real academic journey and project experience instead of presenting only a list of programming skills.",
    technologies: ["React", "Vite", "JavaScript", "HTML", "CSS"],
    live: "https://thomi.pages.dev",
    screenshots: [
      {
        src: "/images/projects/thomas-portfolio/preview.webp",
        alt: "Thomas Tadege Eshibel personal portfolio homepage featuring editorial typography and orbital portrait navigation",
        caption: "Homepage editorial hero with orbital Science, Technology, Problem Solving, and Security markers"
      },
      {
        src: "/images/projects/thomas-portfolio/screenshot-01.webp",
        alt: "Thomas Tadege Eshibel portfolio Academic page highlighting Space Science foundation",
        caption: "Academic page detailing BSc Space Science coursework and foundation"
      }
    ],
    learned:
      "Professional communication, frontend development, responsive design, project presentation, and organizing technical experience into a clear story."
  },
  {
    title: "Getaw Professional Website",
    type: "Professional Website + Admin Platform",
    status: "Completed client project",
    for: "Merhabete Woreda Administrator",
    description:
      "A professional public website together with a separate administrative platform for managing and updating content.",
    problem:
      "A professional public presence needs to remain useful after the initial website is created. Content such as news, documents, photographs, and other information may need to change over time.",
    approach:
      "I separated the public-facing experience from the administrative side so that content can be managed without redesigning the public website every time.",
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
    publicUrl: "https://getaw-website.estifanos821.workers.dev/",
    adminUrl: "https://getaw-website.estifanos821.workers.dev/admin/",
    screenshots: [
      {
        src: "/images/projects/getaw-website/featured-preview.png",
        alt: "Refreshed Getaw Woreda Administration bilingual public-service website homepage",
        caption: "Refreshed bilingual civic homepage with public services, announcements, and community metrics"
      },
      {
        src: "/images/projects/getaw-website/screenshot-01.webp",
        alt: "Getaw website About the Administrator and Experience sections",
        caption: "Administrator profile and public service sections managed via dashboard"
      },
      {
        src: "/images/projects/getaw-website/screenshot-02.webp",
        alt: "Getaw Administrator Portal sign-in screen",
        caption: "Dedicated Administrator Portal login for managing updates, media, and resources"
      }
    ],
    learned:
      "Public/admin separation, practical interface design, content management thinking, and building systems for real users."
  },
  {
    title: "Eliyas Professional Website",
    type: "Professional Website + Admin Platform",
    status: "Completed client project",
    for: "Leader of North Shewa Prosperity",
    description:
      "A professional digital platform consisting of a public website and a separate administration area for managing website content.",
    problem:
      "A professional website should provide clear information to visitors while also allowing authorized people to maintain its content.",
    approach:
      "I developed a public interface and an administrative platform as two connected parts of the same system.",
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
    publicUrl: "https://eliyas-website.estifanos821.workers.dev/",
    adminUrl: "https://eliyas-website.estifanos821.workers.dev/admin/",
    screenshots: [
      {
        src: "/images/projects/eliyas-website/featured-preview.png",
        alt: "Refreshed regional development leadership website homepage with bilingual navigation",
        caption: "Refreshed leadership homepage with development priorities, impact metrics, and regional updates"
      },
      {
        src: "/images/projects/eliyas-website/screenshot-01.webp",
        alt: "Eliyas public website profile and development work sections",
        caption: "Public-facing profile and development work sections"
      },
      {
        src: "/images/projects/eliyas-website/screenshot-02.webp",
        alt: "Eliyas Admin Dashboard sign-in screen",
        caption: "Separate Admin Dashboard authentication portal"
      }
    ],
    learned:
      "Thinking beyond static pages, designing workflows, separating user-facing and management functions, and building practical digital platforms."
  },
  {
    title: "Derese Portfolio & Academic Teaching Hub",
    type: "Portfolio + Educational Platform",
    status: "Completed educational project",
    for: "English Teacher - DBU Boarding School",
    description:
      "A professional portfolio connected with an academic teaching platform. The teaching hub includes a Teaching Assistant AI and modules for Dashboard, Roster, My Students, My Class, Progress, Setting, My Profile, Teaching Assistant, My Notes, and My Resources.",
    problem:
      "A teacher's digital presence can go beyond a simple profile. Teaching information, student organization, resources, notes, and academic assistance can be brought into one connected environment.",
    approach:
      "I developed a portfolio for public presentation and an academic teaching hub focused on practical teaching workflows.",
    technologies: ["HTML", "CSS", "JavaScript"],
    publicUrl: "https://derese-getaneh-woldemariam-portfolio.estifanos821.workers.dev/",
    hubUrl: "https://mr-derese-academic-teaching-hub.estifanos821.workers.dev/",
    screenshots: [
      {
        src: "/images/projects/derese-teaching-hub/preview.webp",
        alt: "Derese Getaneh Woldemariam educator portfolio hero showing profile, credentials, and Teaching Hub link",
        caption: "Educator portfolio hero with career highlights and direct Teacher Platform link"
      },
      {
        src: "/images/projects/derese-teaching-hub/screenshot-01.webp",
        alt: "VIVA English Language Training Center section on Derese portfolio",
        caption: "VIVA English Language Training Center overview and training philosophy"
      },
      {
        src: "/images/projects/derese-teaching-hub/screenshot-02.webp",
        alt: "Mr. Derese Academic and Teaching Hub sign-in portal",
        caption: "Authenticated Teacher Access portal for the Academic & Teaching Hub"
      }
    ],
    learned:
      "Application structure, user workflows, educational technology, data consistency, interface design, and the difference between making an interface and building a dependable system."
  },
  {
    title: "Hailu Academic Teaching Hub",
    type: "Professional Teaching & Student Management Platform",
    status: "Completed client project",
    for: "English Teacher - Alemketema Secondary School, Merhabete",
    description:
      "A dedicated academic teaching platform developed for an English teacher at Alemketema Secondary School, Merhabete. The platform provides a structured digital workspace for managing students, classes, assessments, marks, lessons, teaching resources, notes, and academic support.",
    problem:
      "Teachers often manage student information, marks, lessons, teaching materials, and personal teaching notes across different notebooks, files, and applications. This can make academic information harder to organize and maintain.",
    approach:
      "I developed a dedicated teaching hub that brings these activities into one connected platform. The system is designed around the teacher's actual workflow, allowing the teacher to manage students and classes, record and calculate academic results, organize lessons and resources, maintain notes, and use an integrated Teaching Assistant. The platform is independently configured and deployed for the teacher, with its own project, repository, deployment, and teacher-specific information.",
    technologies: ["React", "TypeScript", "Vite", "HTML", "CSS", "Supabase", "Cloudflare"],
    publicUrl: "https://mr-haile-academic-teaching-hub.estifanos821.workers.dev/",
    screenshots: [
      {
        src: "/images/projects/hailu-teaching-hub/preview.webp",
        alt: "Mr. Haile Academic and Teaching Hub private workspace sign-in portal",
        caption: "Private teacher access portal for Mr. Haile Academic & Teaching Hub"
      }
    ],
    learned:
      "Building a system for a real teacher helped me understand how software requirements change when moving from a personal project to a system intended for actual use. I strengthened my understanding of student data management, academic calculations, authentication, application state, database integration, deployment, system separation, and designing workflows around real users."
  },  {
    title: "FUTURE_ACADEMY",
    type: "School Management & Digital Roster System",
    status: "Completed school project",
    for: "Future Academy",
    description:
      "A single-school management and digital roster system developed to organize important school operations through a connected web application.",
    problem:
      "School information can become difficult to manage when student records, teachers, classes, subjects, attendance, assessments, results, and rosters are handled separately.",
    approach:
      "I designed the system around connected academic relationships: Academic Year, Semester, Enrollment, Teacher Assignment, Assessment, Result, and Attendance.",
    technologies: [
      "React / JavaScript",
      "HTML",
      "CSS",
      "FastAPI",
      "REST API",
      "SQLAlchemy",
      "PostgreSQL",
      "SQLite",
      "Git",
      "GitHub"
    ],
    live: "https://future-academy-dvgn.onrender.com",
    screenshots: [
      {
        src: "/images/projects/future-academy/preview.webp",
        alt: "Future Academy School Management System sign-in portal",
        caption: "Role-based Future Academy School Management System sign-in portal"
      }
    ],
    details: [
      "Role-based system with super_admin, school_manager, teacher, and student roles.",
      "Student and teacher management.",
      "Classes and subjects.",
      "Digital roster.",
      "Enrollment and teacher assignment.",
      "Attendance management.",
      "Assessment and result handling.",
      "Academic year and semester structure.",
      "PostgreSQL for the deployed version.",
      "SQLite for development and local/offline use.",
      "Local offline presentation and emergency version maintained separately."
    ],
    learned:
      "This project pushed me from building individual pages toward thinking about complete software systems: requirements, architecture, APIs, databases, authentication, relationships between data, testing, deployment, reliability, and recovery."
  },
  {
    title: "Python Quiz App",
    type: "Python Learning Project",
    status: "Completed learning project",
    description:
      "A command-line quiz application created while learning Python programming fundamentals.",
    problem:
      "I wanted a practical way to understand program flow instead of learning Python only through isolated syntax examples.",
    approach:
      "I used user input, conditions, loops, functions, and error handling to create an interactive quiz.",
    technologies: ["Python"],
    screenshots: [
      {
        src: "/images/projects/python-quiz-app/app-preview.png",
        alt: "Python Quiz App web interface showing a question, answer choices, progress, score, and streak metrics",
        caption: "Interactive quiz application view with progress tracking, answer states, and learning topics"
      }
    ],
    learned:
      "Input handling, conditions, loops, functions, program flow, and basic error handling."
  },
  {
    title: "Python Expense Tracker",
    type: "Python Learning Project",
    status: "Completed learning project",
    description:
      "A command-line application for recording and processing expenses.",
    problem:
      "I wanted to practice turning a simple real-life problem into a structured program.",
    approach:
      "I designed input and processing logic that allows expense information to be entered and handled programmatically.",
    technologies: ["Python"],
    screenshots: [
      {
        src: "/images/projects/python-expense-tracker/app-preview.png",
        alt: "Python Expense Tracker dashboard showing category spending, recent transactions, budget, and add expense form",
        caption: "Expense dashboard with category analysis, recent transactions, budget status, and data entry"
      }
    ],
    learned:
      "Data processing, conditions, functions, input handling, program structure, and problem decomposition."
  },
  {
    title: "Python Calculator",
    type: "Python Learning Project",
    status: "Completed learning project",
    description:
      "A basic calculator created to strengthen programming fundamentals and understand program flow.",
    problem:
      "I wanted to practice handling user input and mathematical operations through code.",
    approach:
      "The program receives values and operations, processes them, and handles invalid input cases.",
    technologies: ["Python"],
    screenshots: [
      {
        src: "/images/projects/python-calculator/app-preview.png",
        alt: "Python Calculator app interface showing scientific controls, expression history, and calculator keypad",
        caption: "Calculator application with scientific mode, expression history, and keyboard-style controls"
      }
    ],
    learned:
      "Variables, operators, functions, input handling, conditions, and error handling."
  },
  {
    title: "Addis Ababa Traffic Light Optimization",
    type: "Academic Engineering Project",
    status: "Completed academic project",
    description:
      "A group academic project exploring the optimal placement and operation of traffic lights on Addis Ababa's new corridor roads.",
    problem:
      "Traffic signals influence vehicle movement, waiting time, congestion, and road efficiency.",
    approach:
      "The project applies calculus and mathematical reasoning to think about traffic-light placement and optimization.",
    technologies: ["Calculus", "Mathematical Modeling", "Engineering Analysis"],
    screenshots: [
      {
        src: "/images/projects/addis-traffic-optimization/study-preview.png",
        alt: "High-quality Addis Ababa corridor signal timing engineering study with intersection schematic and delay chart",
        caption: "Corridor signal-timing design, intersection layout, and before-versus-after delay analysis"
      }
    ],
    learned:
      "How mathematical concepts can be connected to real engineering and transportation problems."
  },
  {
    title: "SIT Tablet Battery Life Optimization",
    type: "Academic Engineering Project",
    status: "Completed academic project",
    description:
      "A group project exploring mathematical approaches to tablet battery-life optimization.",
    problem:
      "Battery consumption changes depending on usage, processing, display activity, and other factors.",
    approach:
      "The project connects calculus and optimization concepts with practical device behavior.",
    technologies: ["Calculus", "Optimization", "Engineering Analysis"],
    screenshots: [
      {
        src: "/images/projects/sit-battery-optimization/study-preview.png",
        alt: "Tablet battery-life optimization engineering study with subsystem power analysis and discharge curves",
        caption: "Subsystem power profile, baseline-versus-optimized discharge curve, and optimization summary"
      }
    ],
    learned:
      "Applying mathematical reasoning to technology-related problems."
  },
  {
    title: "Engine Analysis & Carnot Engine Comparison",
    type: "Physics Academic Project",
    status: "Completed academic project",
    description:
      "A group physics project studying engine principles and comparing practical engine behavior with the Carnot engine model.",
    problem:
      "Understanding thermodynamic efficiency requires connecting theoretical models with practical engine behavior.",
    approach:
      "The project examined engine operation and used the Carnot engine as a theoretical reference for efficiency.",
    technologies: ["Physics", "Thermodynamics", "Engineering Analysis"],
    screenshots: [
      {
        src: "/images/projects/carnot-engine-comparison/study-preview.png",
        alt: "Carnot versus practical heat engine technical study with P-V cycle, heat flow, and efficiency comparison",
        caption: "Carnot P–V cycle, heat-flow schematic, and ideal-versus-practical efficiency comparison"
      }
    ],
    learned:
      "Thermodynamic reasoning, comparison of theoretical and practical systems, and scientific communication."
  },
  {
    title: "Food Waste Management",
    type: "Introduction to Engineering Project",
    status: "Completed academic project",
    description:
      "A group engineering project focused on practical approaches to reducing and managing food waste.",
    problem:
      "Food waste is both an environmental and community problem, requiring practical systems rather than only awareness.",
    approach:
      "The project examined the problem from an engineering perspective and explored possible practical solutions.",
    technologies: ["Engineering Design", "Problem Solving", "Systems Thinking"],
    screenshots: [
      {
        src: "/images/projects/food-waste-management/study-preview.png",
        alt: "Food-waste management systems engineering infographic showing a closed-loop recovery process",
        caption: "Closed-loop food system from prevention and donation to compost, biogas, and soil recovery"
      }
    ],
    learned:
      "Problem identification, engineering thinking, teamwork, and connecting classroom learning with community problems."
  }
];
