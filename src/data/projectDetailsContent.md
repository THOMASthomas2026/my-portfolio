# Project Details Draft — Review Required

This is a proposed wording draft only. It has not been connected to the Details interface.
The wording is based on the current project data, the context provided by Thomas, existing screenshots, and the available portfolio documentation. Claims that still need confirmation are marked clearly.

## 1. Personal Fitness Tracker

### Where the idea came from
I wanted to build a focused web experience for organizing personal fitness information instead of leaving every measurement or activity in a separate place. The project gave me a practical way to think about how health-related information should be presented without making the interface feel crowded.

### What I worked on
I worked on the browser interface, the login entry point, and the presentation of fitness information through an overview-style dashboard. The design focuses on making daily targets, body measurements, and workout progress easy to scan.

### How it works
The user enters through a login screen and reaches a dashboard that groups fitness information into clear sections. The current preview shows a calorie target, BMI and BMR information, and weekly workout progress. I treated those sections as related parts of one experience rather than unrelated statistics.

### What was difficult and what changed in my understanding
The difficult part was deciding what deserves attention first. A fitness interface can quickly become a collection of numbers, so I had to think about hierarchy, spacing, and the difference between useful information and visual noise. This made me more aware that a good interface is not only about adding features; it is also about helping someone understand their information quickly.

### Current status
I completed this browser-based fitness project and have a live application link. I am keeping the description focused on the interface and visible behavior instead of guessing about implementation details I have not documented.

## 2. English Arena

### Where the idea came from
English Arena came from the Grade 12 English worksheets of Derese Getaneh Woldemariam, my former teacher. I used those materials when I was a Grade 12 student, so I already understood their value from the learner’s side. I suggested expanding the idea beyond English practice to include aptitude preparation as well. Derese collected and organized the questions, and I worked on turning the learning material into a platform that students could use more easily.

### What I wanted to achieve
I wanted to make preparation resources more accessible to Grade 12 students in North Shewa. The purpose was not simply to create another quiz page. I wanted to connect the teacher’s prepared material with a more structured digital learning experience where students could review, practice, and return to questions regularly.

### The work behind it
I worked on the platform interface, the learning pathways, the quiz experience, and the way the English and aptitude sections are introduced to students. The platform contains 267 English practice questions and 145 aptitude questions. The collaboration mattered because the educational content came from a teacher’s experience while the platform work focused on making that content usable in a browser.

### How it works
The student enters the platform, chooses a learning direction, and works through organized practice material and questions. The interface includes a student learning-space entry point and separates the English and aptitude preparation paths so the purpose of each section is clear.

### What was difficult and what changed in my understanding
The challenge was not only writing code. I had to think about how students would move through content, how a teacher’s material could be structured, and how much information should appear before a student starts practicing. This project changed how I think about educational software because the quality of the content and the clarity of the interface have to support each other.

### Current status
I completed and published English Arena with Derese. The learning content and practice paths are in place, and I am describing the work around what students can use rather than adding backend claims that are not part of my documented story.

## 3. EquipmentCare

### Where the idea came from
EquipmentCare came from an academic team project focused on equipment management, maintenance, and repair records. The need behind it is practical: once equipment information and maintenance history are scattered across separate records, it becomes harder to know what needs attention and what has already been done.

### What I wanted to achieve
The team wanted to organize equipment information and maintenance work inside a desktop application. We were not trying to present it as a production enterprise platform. It was an academic implementation exercise in which the system structure, desktop interface, and stored data all had to work together.

### The work behind it
I worked as part of the team on the JavaFX application. I can accurately say that I contributed to the academic project, but the current documentation does not identify my exact individual responsibilities. I do not want to claim ownership of parts that may have been completed by another team member.

### How it works
The known implementation uses a JavaFX desktop interface, Java, Maven, and SQLite. The intended workflow is to organize equipment records and connect them with maintenance or repair information. The exact class structure, screens, and data flow should be taken from the repository before this section is finalized.

### What was difficult and what changed in my understanding
The project gave me experience with desktop application thinking, object-oriented structure, Maven project organization, and relational storage. It also showed me that team software work requires clear boundaries: knowing which part I worked on is just as important as knowing what the whole system can do.

### Current status
I completed my contribution to this academic team project. EquipmentCare is a JavaFX desktop application built for the course, and the project should still be understood as team work rather than as a product I built alone.

## 4. Aksum Orbit / LunarBase

### Where the idea came from
Aksum Orbit / LunarBase grew from my interest in connecting Space Science with software. I wanted to explore how mission planning, lunar outpost activities, research information, and visual interaction could be represented in one learning-oriented system.

### What I wanted to achieve
I wanted to make mission planning concepts easier to explore visually. Instead of treating mission work as only text or isolated technical terms, I wanted the user to see a mission as a sequence of decisions involving time, resources, conditions, and activities.

### The work behind it
I worked on the prototype direction and the presentation of mission information through a mission-control style interface. The current portfolio evidence supports describing this as a visualization and simulation prototype. It does not support claiming that it performs validated orbital calculations or operates a real mission system.

### How it works
The interface presents a lunar outpost mission context with mission stages, progress, crew or command elements, and research-oriented information. The exact simulation rules and data model are not documented in the portfolio repository, so I would keep the technical explanation at the prototype and visualization level until the source is available.

### What was difficult and what changed in my understanding
The challenge was translating a scientific idea into an interface that a user can understand. I had to think about how much mission information should be visible at once and how to make the experience feel connected rather than like a collection of unrelated panels. It strengthened my interest in scientific visualization and software that helps people reason about complex systems.

### Current status
I completed this prototype as a mission-visualization project. It represents an explored simulation concept, not a live mission-control system.

## 5. LightLink — project record required

The current portfolio data does not contain a separate LightLink entry, screenshot, repository link, or description. I will not invent its purpose, scientific motivation, implementation, or status.

Before implementation, I need the LightLink project details and confirmation of whether it is separate from Aksum Orbit / LunarBase.

## 6. LearnHub

### Where the idea came from
LearnHub is the project I used to move from studying individual technologies toward thinking about a connected application. I wanted the learning experience itself to contain the things I was trying to understand: a frontend, an API, server-side logic, and relational data.

### What I wanted to achieve
I wanted to practice building a learning workspace where lessons, progress, code examples, checklists, and feedback belong to one system. The important part for me was not only making a dark interface. It was understanding what has to happen behind the interface when a learner opens a lesson, changes progress, runs a test, or requests data.

### The work behind it
The existing project information identifies React on the frontend, Node.js and Express for application services, and PostgreSQL for data. I also created a local interactive LearnHub demonstration inside this portfolio so the lesson workspace has working module selection, checklist progress, a hint panel, output tabs, test interactions, and local persistence.

### How it works
The intended full-stack flow is that the React interface requests application data through an Express API, the server uses PostgreSQL to read and write structured learning data, and the response returns to the lesson interface. The current local portfolio demo simulates that workflow on the client side; it is not evidence that a live PostgreSQL backend is currently connected.

### What was difficult and what changed in my understanding
The difficult part was seeing that a frontend screen is only one layer of an application. A lesson progress indicator becomes meaningful only when there is a reliable source of truth behind it. Working through the interface and the planned API/database relationship helped me understand how frontend state, backend routes, and relational data need to agree with each other.

### Current status
I completed LearnHub as a full-stack learning project and built a working local demonstration in this portfolio. I describe the React, Node.js, Express, and PostgreSQL direction as part of my learning work, without pretending that this local demo is a live backend deployment.

## 7. Thomas Tadege Personal Portfolio

### Where the idea came from
I built this portfolio because I needed a better way to explain my development journey. A skills list could show technologies, but it could not show how my Space Science studies, programming practice, academic projects, and future direction connect.

### What I wanted to achieve
I wanted one place where a mentor, scholarship reviewer, collaborator, or another developer could understand who I am and what I am working toward. The site needed to be honest about my current level while still showing the effort behind the projects.

### The work behind it
I organized the content, built the page structure, created the navigation, added responsive behavior, designed the project showcase, integrated the project visuals, and added theme support. I also built the project preview and details interaction so the work can be explored without turning the page into a collection of disconnected images.

### How it works
The site is a React and Vite frontend with centralized content in `src/data/site.js`. The current application uses client-side routing behavior for its pages and is prepared for static deployment. The contact and external-link behavior are configured separately through the project’s environment settings.

### What was difficult and what changed in my understanding
The hardest part was communicating real experience without exaggerating it. I had to make the site visually professional while keeping the content connected to what I have actually built and learned. This changed how I think about technical communication: presentation is part of the work, but it should never replace evidence.

### Current status
I completed and deployed this portfolio. I continue to update it as my projects, skills, and direction develop.

## 8. Getaw Professional Website

### Where the idea came from
Getaw came from the need for a professional public presence for the Merhabete Woreda Administrator. The work was not only about making a homepage. The website needed to communicate a person’s public role, activities, projects, announcements, media, and resources in a way that visitors could understand.

### What I wanted to achieve
I wanted the public website to remain useful after the first version was delivered. That meant thinking about content that may change over time and separating public presentation from the area used to manage updates.

### The work behind it
I developed the public-facing website and the separate administration platform. I worked on the visual structure, navigation, profile presentation, public-service sections, and the relationship between the public site and the admin entry point.

### How it works
Visitors use the public website to view profile information, activities, projects, achievements, news, media, and resources. Authorized management is handled through a separate admin path rather than placing editing controls inside the public experience.

### What was difficult and what changed in my understanding
The difficult part was designing for two different audiences: visitors who need simple information and authorized users who need a way to maintain that information. This project helped me understand why a website with changing content should be designed as a workflow, not just as a set of static pages.

### Current status
I completed and deployed the public website and its separate admin platform. My work focused on making the public information clear and giving the administrator a separate place to manage it.

## 9. Eliyas Professional Website

### Where the idea came from
Eliyas was created as a professional digital platform for presenting a leadership profile connected to development activities, achievements, media, and public information.

### What I wanted to achieve
I wanted the public site to make information easy to find while giving authorized people a separate way to maintain the content. The public interface and the management interface therefore needed to feel connected without having the same purpose.

### The work behind it
I developed the public website and the separate admin area. My work included the visual presentation, profile and development sections, navigation, bilingual interface direction, and the separation between public content and administration.

### How it works
The public side presents the leader’s profile, career, activities, projects, achievements, news, media, and resources. The admin side provides a separate entry point for maintaining the information. The exact backend and persistence behavior still need repository confirmation.

### What was difficult and what changed in my understanding
The project made me think more carefully about permissions and responsibility. A public visitor should see a clear finished experience, while an authorized manager needs tools that should not be exposed to everyone.

### Current status
I completed and deployed the public website and separate admin platform. The project is finished as a professional web presence for the intended organization.

## 10. Derese Portfolio & Academic Teaching Hub

### Where the idea came from
This project grew from the needs of Derese Getaneh Woldemariam as an English teacher. A normal portfolio could present his background, but it would not support the daily work around students, classes, resources, notes, and teaching activities.

### What I wanted to achieve
I wanted to connect a professional public profile with a private academic workspace. The public portfolio would help people understand the teacher’s experience, while the teaching hub would support the work that happens behind the public profile.

### The work behind it
I developed the educator portfolio and the connected teaching-hub direction. The platform includes areas for a dashboard, roster, students, classes, progress, profile, teaching assistance, notes, and resources. I also worked on the Teaching Assistant concept as part of the learning workflow.

### How it works
I kept the public side for visitors and the private side for authenticated teacher work. The project is complete, while the exact persistence and account behavior depends on the deployed configuration.

### What was difficult and what changed in my understanding
The main challenge was designing around a real teaching workflow instead of designing an abstract dashboard. The project taught me that a useful education platform must make repeated tasks easier and keep related information consistent.

### Current status
I completed and deployed the public educator portfolio and teaching hub. I present the public profile and private teaching workspace as two connected parts of the finished project.

## 11. Hailu Academic Teaching Hub

### Where the idea came from
The Hailu Academic Teaching Hub came from the needs of an English teacher at Alemketema Secondary School in Merhabete. The teacher needed a focused workspace for students, classes, marks, assessments, lessons, resources, notes, and academic support.

### What I wanted to achieve
I wanted to replace a scattered workflow with one teacher-specific platform. The system needed to follow the teacher’s real work rather than forcing the teacher to adapt to a generic application.

### The work behind it
I designed and developed the platform, configured it separately for the teacher, and maintained its own project, repository, deployment, and teacher-specific information. I worked on the application structure, authentication direction, academic calculations, data management, and the teaching workflows.

### How it works
The system brings together student and class management, assessments, marks, lessons, teaching resources, notes, and a Teaching Assistant. The project data identifies React, TypeScript, Vite, Supabase, Cloudflare, and the related frontend technologies. These parts support a teacher-facing workspace rather than a public portfolio page.

### What was difficult and what changed in my understanding
The difficult part was moving from a personal learning project to software intended for an actual person. Requirements became more specific, data separation mattered more, and small workflow decisions affected whether the platform would genuinely help the teacher.

### Current status
I completed and deployed this teacher-specific platform for its intended teaching context. It is a focused workspace for one teacher, not a general multi-school SaaS product.

## 12. FUTURE_ACADEMY

### Where the idea came from
FUTURE_ACADEMY was built for one school, Future Academy. I wanted to organize the school’s academic operations through a connected system rather than treating students, teachers, classes, attendance, and results as unrelated records.

### What I wanted to achieve
I wanted to model the school’s academic structure clearly: academic years and semesters, enrollment, teacher assignments, assessments, results, and attendance. This is a school-focused management system, not a multi-school SaaS platform.

### The work behind it
I designed the system around connected academic relationships and worked across the frontend and backend direction. The documented features include student and teacher management, classes, subjects, digital rosters, enrollment, teacher assignment, attendance, assessment and results, academic years, and semesters.

### How it works
The React/JavaScript frontend communicates with a REST API. The backend uses FastAPI and SQLAlchemy, with PostgreSQL for the deployed version and SQLite for development or local/offline use. The role structure includes `super_admin`, `school_manager`, `teacher`, and `student`. Those roles are connected to the permissions and workflows each user needs inside the school system.

### What was difficult and what changed in my understanding
The hardest part was not building one screen. It was keeping the relationships between data correct. Enrollment affects who belongs to a class, teacher assignment affects who can manage academic work, and assessments and attendance depend on the academic structure around them. This project pushed me to think about requirements, APIs, databases, authentication, testing, deployment, reliability, and recovery as one system.

### Current status
I completed and deployed this system for Future Academy. It is a single-school system, with PostgreSQL in the deployed version and separate local/offline versions for presentation and emergency use.

## 13. Python Quiz App

### Where the idea came from
I built the quiz application while learning Python because I needed to practice program flow through something I could actually use. A quiz is small enough to understand, but it still requires input, decisions, repetition, scoring, and feedback.

### What I wanted to achieve
I wanted to move beyond isolated syntax examples and see how a complete interaction behaves from the first question to the final score.

### The work behind it
I implemented the question flow, user input, answer checking, score handling, and basic invalid-input behavior. The project is described as a command-line learning project; the newer app-style image is only a visual preview and should not be treated as evidence that the original implementation became a web application.

### What was difficult and what changed in my understanding
The challenge was keeping the program flow understandable while handling different user answers. This gave me practice with variables, conditions, loops, functions, and error handling, and it made programming feel more concrete than studying syntax by itself.

### Current status
I completed this Python quiz as a learning project. The command-line program is the real project; the visual preview only helps visitors understand the idea.

## 14. Python Expense Tracker

### Where the idea came from
I chose expense tracking because it turns a familiar daily problem into a clear programming exercise. I wanted to practice taking repeated user input and turning it into information that could be reviewed and totaled.

### The work behind it
I worked on the input and processing flow for recording expense information, displaying entries, and calculating totals. The current evidence supports describing it as a Python learning project; it does not confirm file storage, database persistence, authentication, or multi-user behavior.

### What was difficult and what changed in my understanding
The important difficulty was structuring the data so that the program could process more than one entry consistently. I practiced functions, conditions, input handling, data processing, program structure, and decomposing a practical problem into smaller steps.

### Current status
I completed this Python expense tracker as a learning project. I am presenting the Python program itself, while the app-style image is only a visual explanation of the workflow.

## 15. Python Calculator

### Where the idea came from
I built the calculator as a focused way to practice Python input, arithmetic operators, functions, and program flow. The problem is simple, but it exposes the need to handle different operations and invalid input carefully.

### The work behind it
I implemented the value and operation input flow, arithmetic processing, result output, and invalid-input handling. I kept the project small so I could concentrate on the fundamentals instead of hiding them behind a framework.

### What was difficult and what changed in my understanding
The project helped me understand how even a small program needs clear decisions about input, operations, and failure cases. It strengthened my understanding of variables, operators, functions, conditions, and error handling.

### Current status
I completed this Python calculator as a learning project. The actual work is the Python program, and the preview is only there to make the interaction easier to understand.

## 16. Addis Ababa Traffic Light Optimization

### Where the idea came from
This was a group academic engineering project about the placement and operation of traffic lights on Addis Ababa’s corridor roads. The subject came from a real transportation problem where signal timing affects movement, waiting, congestion, and road efficiency.

### What I wanted to achieve
We wanted to use calculus and mathematical reasoning to think about traffic-light optimization instead of treating traffic congestion only as a descriptive problem.

### The work behind it
I contributed to the group’s academic analysis and presentation of the problem. The current record does not identify my exact individual tasks, so the final version should describe this as a group contribution unless Thomas confirms a more specific role.

### How it works
The project uses corridor diagrams, traffic-flow reasoning, and optimization concepts to discuss signal placement and operation. It is an academic model, not a deployed traffic-control system and not evidence of real-world measured improvement.

### What was difficult and what changed in my understanding
The project showed me how mathematical ideas can be connected to engineering decisions. It also made me more careful about the difference between a model used for academic reasoning and a system trusted to control real traffic.

### Current status
I completed my contribution to this group academic engineering project. The result is an academic analysis, not a deployed traffic-control system.

## 17. SIT Tablet Battery Life Optimization

### Where the idea came from
This group project connected a familiar technology problem—tablet battery life—with calculus and optimization. Battery use changes depending on the display, processing, wireless activity, and other subsystems.

### What I wanted to achieve
We wanted to reason about how power consumption could be analyzed and how different usage or system decisions might affect battery endurance.

### The work behind it
I contributed to the academic analysis of the problem. The existing record does not document my exact individual responsibility, so I would keep the final wording team-focused rather than claiming ownership of a specific calculation or experiment.

### How it works
The project connects subsystem power demand with battery-discharge behavior and optimization concepts. It is a mathematical and engineering study, not a tablet operating-system feature or a production battery-management tool.

### What was difficult and what changed in my understanding
The work helped me connect mathematical reasoning to device behavior. I learned that an optimization result is only meaningful when the assumptions behind the model are understood.

### Current status
I completed my contribution to this group academic engineering project. The result is an academic study of battery use and optimization, not a tablet operating-system feature.

## 18. Engine Analysis & Carnot Engine Comparison

### Where the idea came from
This group physics project came from studying how engines work and how their efficiency compares with the ideal Carnot engine model.

### What I wanted to achieve
We wanted to make the difference between theoretical maximum efficiency and practical engine behavior easier to understand by comparing the two systems.

### The work behind it
I contributed to the group’s academic study and presentation of engine principles, thermodynamics, and the Carnot reference model. The current documentation does not identify my exact individual responsibility, so I will not claim that I alone produced the analysis.

### How it works
The project uses the Carnot cycle, heat-flow concepts, and efficiency comparison to explain why practical engines operate below the ideal theoretical limit. It is an academic comparison, not a tested engine or a production engineering design.

### What was difficult and what changed in my understanding
The project helped me connect equations and diagrams with physical behavior. I became more comfortable explaining why an ideal model is useful even when real systems contain friction, heat loss, and other limitations.

### Current status
I completed my contribution to this group physics project. The result is an academic comparison of practical engines with the Carnot model, not a tested engine design.

## 19. Food Waste Management

### Where the idea came from
This group introduction-to-engineering project started from the environmental and community problems created by food waste. We treated it as a systems problem rather than only an awareness problem.

### What I wanted to achieve
We wanted to explore practical approaches for reducing, handling, and recovering value from food waste.

### The work behind it
I contributed to the group’s engineering analysis and solution exploration. The current documentation does not specify my individual tasks, so the final version should keep the contribution wording collective.

### How it works
The project considers food waste through systems thinking, including prevention, management, composting, and resource recovery. It is an academic engineering exploration and should not be described as a deployed waste-management system.

### What was difficult and what changed in my understanding
The project taught me to break a community problem into connected stages and to think about how one stage affects the next. It also showed me why engineering solutions need to consider people, resources, and practical implementation together.

### Current status
I completed my contribution to this group Introduction to Engineering project. The result is an academic exploration of food-waste systems, not a program already deployed in a community.

## Evidence and confirmation items

1. The current data has 18 project records, but no separate LightLink record. Please provide its title, origin, purpose, technologies, your contribution, and status.
2. I want to confirm my exact EquipmentCare responsibility before I describe one part of the team work as mine.
3. The four academic group projects need your individual contributions confirmed if the Details view should describe your role beyond group participation.
4. I describe LearnHub as my completed learning project and keep the local demo separate from any live backend claim.
5. For Getaw, Eliyas, and Derese, I keep the story focused on the public sites and admin workflows I actually worked on.
6. For Personal Fitness Tracker, I describe the visible application and interface work without adding backend details I cannot personally verify.
