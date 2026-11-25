import thumbnail1 from './course_1.png';
import thumbnail2 from './course_2.png';
import thumbnail3 from './course_3.png';
import thumbnail4 from './course_4.png';
import preLoginImage1 from './image1.png';
import preLoginImage2 from './image2.png';
import register from './studentRegister.jpg'

export const assets = {
  thumbnail1,
  thumbnail2,
  thumbnail3,
  thumbnail4,
  preLoginImage1,
  preLoginImage2,
  register,
}

export const educators = [
    {
        "_id": "educator1",
        "name": "Jabbir khan",
        "email": "khan@gmail.com",
        "password": 123456789,
        "professionalTitle": "Full stack developer",
        "about": "I am a full stack developer. I have experience in frontend and backend development. I have worked on many projects and I am always looking for new challenges.",
        "skills": ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        "experience": "I have worked on many projects. I have experience in frontend and backend development. I have worked on many projects and I am always looking for new challenges."
    },
    {
        "_id": "educator2",
        "name": "Jabbir khan",
        "email": "khan@gmail.com",
        "password": 123456789,
        "professionalTitle": "Full stack developer",
        "about": "I am a full stack developer. I have experience in frontend and backend development. I have worked on many projects and I am always looking for new challenges.",
        "skills": ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        "experience": "I have worked on many projects. I have experience in frontend and backend development. I have worked on many projects and I am always looking for new challenges."
    }
]

export const students = [
    {
        "_id": "student1",
        "name": "John Doe",
        "email": "john@gmail.com",
        "password": 12345,
        "phone": "03134005673",
    },
    {
        "_id": "student2",
        "name": "John call",
        "email": "call@gmail.com",
        "password": 12345,
        "phone": "03134098673",
    }
]

export const courses = [
  {
    _id: "course1",
    educatorId: "educator1",
    title: "JavaScript Basics to Advanced",
    description:
      "Master JavaScript from the ground up by learning variables, data types, operators, loops, functions, arrays, objects, DOM manipulation, ES6 features, asynchronous programming, promises, async/await, modules, error handling, API integration, and modern JavaScript best practices. Through multiple real-world projects and coding exercises, you will develop the confidence to build dynamic web applications and prepare yourself for frontend frameworks such as React and backend development with Node.js.",
    thumbnail: thumbnail1,
    category: "JavaScript",
    language: "English",
    level: "Intermediate",
    price: 99,
    discount: 10,
    rating: ["4", "3", "5", "5", "4", "5", "5", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course2",
    educatorId: "educator1",
    title: "Modern HTML5 & CSS3 Complete Bootcamp",
    description:
      "Build beautiful, responsive, and accessible websites using modern HTML5 and CSS3. Learn semantic HTML, Flexbox, CSS Grid, animations, transitions, media queries, responsive layouts, accessibility principles, CSS variables, and best UI development practices while creating multiple professional landing pages and complete website layouts.",
    thumbnail: thumbnail2,
    category: "HTML & CSS",
    language: "English",
    level: "Beginner",
    price: 79,
    discount: 15,
    rating: ["5", "5", "4", "5", "4", "5", "5", "5", "4", "5"],
    status: true,
  },
  {
    _id: "course3",
    educatorId: "educator1",
    title: "React.js Complete Developer Course",
    description:
      "Learn React.js from beginner to professional by building reusable components, managing state with hooks, implementing routing, consuming REST APIs, optimizing performance, handling forms, authentication, protected routes, custom hooks, context API, and deploying production-ready React applications with modern development workflows.",
    thumbnail: thumbnail3,
    category: "React",
    language: "English",
    level: "Intermediate",
    price: 119,
    discount: 20,
    rating: ["5", "4", "5", "5", "5", "4", "5", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course4",
    educatorId: "educator1",
    title: "Node.js & Express.js API Development",
    description:
      "Learn backend development with Node.js and Express.js by creating RESTful APIs, implementing authentication, authorization, middleware, file uploads, JWT, cookies, validation, error handling, security best practices, logging, email integration, and scalable backend architecture suitable for real production applications.",
    thumbnail: thumbnail4,
    category: "Node.js",
    language: "English",
    level: "Intermediate",
    price: 129,
    discount: 15,
    rating: ["5", "5", "5", "4", "5", "5", "4", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course5",
    educatorId: "educator1",
    title: "MongoDB Database Masterclass",
    description:
      "Become proficient in MongoDB by learning collections, documents, CRUD operations, indexing, aggregation pipelines, schema design, relationships, transactions, optimization techniques, replication, and performance tuning while integrating MongoDB with modern Node.js applications.",
    thumbnail: thumbnail1,
    category: "MongoDB",
    language: "English",
    level: "Intermediate",
    price: 89,
    discount: 10,
    rating: ["5", "4", "4", "5", "5", "5", "5", "4", "5", "5"],
    status: true,
  },
  {
    _id: "course6",
    educatorId: "educator1",
    title: "Next.js Full Stack Development",
    description:
      "Master Next.js by learning server-side rendering, static site generation, App Router, API routes, authentication, image optimization, metadata, server components, client components, deployment strategies, caching, SEO optimization, and building scalable full-stack web applications.",
    thumbnail: thumbnail2,
    category: "Next.js",
    language: "English",
    level: "Advanced",
    price: 139,
    discount: 20,
    rating: ["5", "5", "5", "5", "4", "5", "5", "4", "5", "5"],
    status: true,
  },
  {
    _id: "course7",
    educatorId: "educator1",
    title: "Tailwind CSS From Scratch",
    description:
      "Create modern and responsive user interfaces using Tailwind CSS. Learn utility-first styling, responsive design, dark mode, reusable components, custom themes, animations, layouts, and best practices while developing beautiful production-ready web interfaces.",
    thumbnail: thumbnail3,
    category: "Tailwind CSS",
    language: "English",
    level: "Beginner",
    price: 69,
    discount: 10,
    rating: ["4", "5", "5", "4", "5", "5", "5", "5", "4", "5"],
    status: true,
  },
  {
    _id: "course8",
    educatorId: "educator1",
    title: "Complete MERN Stack Bootcamp",
    description:
      "Build complete full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Learn authentication, role-based authorization, REST APIs, image uploads, payments, deployment, Docker, production architecture, and project organization through several industry-level applications.",
    thumbnail: thumbnail4,
    category: "MERN Stack",
    language: "English",
    level: "Advanced",
    price: 199,
    discount: 25,
    rating: ["5", "5", "5", "5", "5", "4", "5", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course9",
    educatorId: "educator1",
    title: "Python Programming Complete Guide",
    description:
      "Learn Python programming from beginner to advanced by covering variables, loops, functions, object-oriented programming, file handling, modules, virtual environments, error handling, data processing, automation, and real-world projects that strengthen your programming skills.",
    thumbnail: thumbnail1,
    category: "Python",
    language: "English",
    level: "Beginner",
    price: 109,
    discount: 15,
    rating: ["5", "4", "5", "4", "5", "5", "5", "5", "5", "4"],
    status: true,
  },
  {
    _id: "course1",
    educatorId: "educator10",
    title: "Docker & Containerization Essentials",
    description:
      "Understand Docker by learning images, containers, Dockerfiles, Docker Compose, networking, volumes, environment variables, container optimization, multi-stage builds, deployment strategies, and container orchestration fundamentals for modern application development.",
    thumbnail: thumbnail2,
    category: "Docker",
    language: "English",
    level: "Intermediate",
    price: 119,
    discount: 20,
    rating: ["5", "5", "4", "5", "5", "4", "5", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course11",
    educatorId: "educator1",
    title: "NGINX & Web Server Configuration",
    description:
      "Learn how to configure NGINX as a web server, reverse proxy, load balancer, SSL termination server, caching server, and API gateway. Deploy production-ready applications with HTTPS, performance optimization, compression, security headers, and high availability techniques.",
    thumbnail: thumbnail3,
    category: "NGINX",
    language: "English",
    level: "Advanced",
    price: 99,
    discount: 10,
    rating: ["4", "5", "5", "5", "5", "5", "4", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course12",
    educatorId: "educator1",
    title: "Redis Caching for Modern Applications",
    description:
      "Improve application performance using Redis by implementing caching, session management, pub/sub messaging, rate limiting, queues, data expiration, distributed caching, and integrating Redis with Node.js applications to build highly scalable systems.",
    thumbnail: thumbnail4,
    category: "Redis",
    language: "English",
    level: "Intermediate",
    price: 89,
    discount: 10,
    rating: ["5", "5", "5", "4", "5", "5", "5", "5", "4", "5"],
    status: true,
  },
  {
    _id: "course13",
    educatorId: "educator1",
    title: "Git & GitHub Complete Course",
    description:
      "Master version control with Git and GitHub. Learn commits, branches, merging, rebasing, pull requests, conflict resolution, Git workflows, GitHub Actions basics, collaboration strategies, and repository management used by professional software development teams.",
    thumbnail: thumbnail1,
    category: "Git",
    language: "English",
    level: "Beginner",
    price: 59,
    discount: 15,
    rating: ["5", "4", "5", "5", "4", "5", "5", "5", "5", "5"],
    status: true,
  },
  {
    _id: "course14",
    educatorId: "educator1",
    title: "Kubernetes for Developers",
    description:
      "Deploy and manage containerized applications using Kubernetes. Learn pods, deployments, services, ConfigMaps, Secrets, ingress controllers, persistent volumes, auto-scaling, rolling updates, monitoring, and production deployment strategies for cloud-native applications.",
    thumbnail: thumbnail2,
    category: "Kubernetes",
    language: "English",
    level: "Advanced",
    price: 159,
    discount: 20,
    rating: ["5", "5", "5", "5", "4", "5", "5", "5", "5", "4"],
    status: true,
  },
  {
    _id: "course15",
    educatorId: "educator1",
    title: "REST API Design & Security",
    description:
      "Learn to design secure and scalable REST APIs by implementing JWT authentication, OAuth basics, RBAC authorization, validation, rate limiting, logging, error handling, API documentation, testing, versioning, security best practices, and performance optimization.",
    thumbnail: thumbnail3,
    category: "Backend",
    language: "English",
    level: "Advanced",
    price: 109,
    discount: 15,
    rating: ["5", "5", "4", "5", "5", "5", "5", "4", "5", "5"],
    status: true,
  },
  {
    _id: "course16",
    educatorId: "educator1",
    title: "DevOps for MERN Stack Developers",
    description:
      "Learn complete DevOps practices for MERN Stack applications including Linux fundamentals, Docker, Docker Compose, NGINX, Redis, CI/CD pipelines, GitHub Actions, Kubernetes, monitoring, logging, deployment automation, SSL configuration, cloud deployment, and production infrastructure management.",
    thumbnail: thumbnail4,
    category: "DevOps",
    language: "English",
    level: "Advanced",
    price: 179,
    discount: 25,
    rating: ["5", "5", "5", "5", "5", "5", "4", "5", "5", "5"],
    status: true,
  },
];

export const chapters = [
  // =========================
  // Course 1
  // =========================
  {
    _id: "chapter1",
    courseId: "course1",
    educatorId: "educator1",
    chapterTitle: "JavaScript Fundamentals",
  },
  {
    _id: "chapter2",
    courseId: "course1",
    educatorId: "educator1",
    chapterTitle: "Advanced JavaScript Concepts",
  },

  // =========================
  // Course 2
  // =========================
  {
    _id: "chapter3",
    courseId: "course2",
    educatorId: "educator1",
    chapterTitle: "HTML5 Essentials",
  },
  {
    _id: "chapter4",
    courseId: "course2",
    educatorId: "educator1",
    chapterTitle: "CSS3 Layouts & Responsive Design",
  },

  // =========================
  // Course 3
  // =========================
  {
    _id: "chapter5",
    courseId: "course3",
    educatorId: "educator1",
    chapterTitle: "React Fundamentals",
  },
  {
    _id: "chapter6",
    courseId: "course3",
    educatorId: "educator1",
    chapterTitle: "React Hooks & State Management",
  },

  // =========================
  // Course 4
  // =========================
  {
    _id: "chapter7",
    courseId: "course4",
    educatorId: "educator1",
    chapterTitle: "Getting Started with Node.js",
  },
  {
    _id: "chapter8",
    courseId: "course4",
    educatorId: "educator1",
    chapterTitle: "Building REST APIs with Express.js",
  },

  // =========================
  // Course 5
  // =========================
  {
    _id: "chapter9",
    courseId: "course5",
    educatorId: "educator1",
    chapterTitle: "MongoDB Basics",
  },
  {
    _id: "chapter10",
    courseId: "course5",
    educatorId: "educator1",
    chapterTitle: "Aggregation & Performance Optimization",
  },

  // =========================
  // Course 6
  // =========================
  {
    _id: "chapter11",
    courseId: "course6",
    educatorId: "educator1",
    chapterTitle: "Next.js Fundamentals",
  },
  {
    _id: "chapter12",
    courseId: "course6",
    educatorId: "educator1",
    chapterTitle: "Server Components & Deployment",
  },

  // =========================
  // Course 7
  // =========================
  {
    _id: "chapter13",
    courseId: "course7",
    educatorId: "educator1",
    chapterTitle: "Tailwind CSS Basics",
  },
  {
    _id: "chapter14",
    courseId: "course7",
    educatorId: "educator1",
    chapterTitle: "Responsive UI with Tailwind",
  },

  // =========================
  // Course 8
  // =========================
  {
    _id: "chapter15",
    courseId: "course8",
    educatorId: "educator1",
    chapterTitle: "Frontend Development with React",
  },
  {
    _id: "chapter16",
    courseId: "course8",
    educatorId: "educator1",
    chapterTitle: "Backend Development with Node & MongoDB",
  },

  // =========================
  // Course 9
  // =========================
  {
    _id: "chapter17",
    courseId: "course9",
    educatorId: "educator1",
    chapterTitle: "Python Basics",
  },
  {
    _id: "chapter18",
    courseId: "course9",
    educatorId: "educator1",
    chapterTitle: "Object-Oriented Programming in Python",
  },

  // =========================
  // Course 10
  // =========================
  {
    _id: "chapter19",
    courseId: "course10",
    educatorId: "educator1",
    chapterTitle: "Docker Fundamentals",
  },
  {
    _id: "chapter20",
    courseId: "course10",
    educatorId: "educator1",
    chapterTitle: "Docker Compose & Multi-Container Apps",
  },

  // =========================
  // Course 11
  // =========================
  {
    _id: "chapter21",
    courseId: "course11",
    educatorId: "educator1",
    chapterTitle: "NGINX Configuration Basics",
  },
  {
    _id: "chapter22",
    courseId: "course11",
    educatorId: "educator1",
    chapterTitle: "Reverse Proxy & Load Balancing",
  },

  // =========================
  // Course 12
  // =========================
  {
    _id: "chapter23",
    courseId: "course12",
    educatorId: "educator1",
    chapterTitle: "Redis Fundamentals",
  },
  {
    _id: "chapter24",
    courseId: "course12",
    educatorId: "educator1",
    chapterTitle: "Caching & Session Management",
  },

  // =========================
  // Course 13
  // =========================
  {
    _id: "chapter25",
    courseId: "course13",
    educatorId: "educator1",
    chapterTitle: "Git Essentials",
  },
  {
    _id: "chapter26",
    courseId: "course13",
    educatorId: "educator1",
    chapterTitle: "GitHub Collaboration Workflow",
  },

  // =========================
  // Course 14
  // =========================
  {
    _id: "chapter27",
    courseId: "course14",
    educatorId: "educator1",
    chapterTitle: "Kubernetes Fundamentals",
  },
  {
    _id: "chapter28",
    courseId: "course14",
    educatorId: "educator1",
    chapterTitle: "Deployments, Services & Ingress",
  },

  // =========================
  // Course 15
  // =========================
  {
    _id: "chapter29",
    courseId: "course15",
    educatorId: "educator1",
    chapterTitle: "REST API Fundamentals",
  },
  {
    _id: "chapter30",
    courseId: "course15",
    educatorId: "educator1",
    chapterTitle: "API Authentication & Security",
  },

  // =========================
  // Course 16
  // =========================
  {
    _id: "chapter31",
    courseId: "course16",
    educatorId: "educator1",
    chapterTitle: "Docker, NGINX & Redis",
  },
  {
    _id: "chapter32",
    courseId: "course16",
    educatorId: "educator1",
    chapterTitle: "CI/CD & Kubernetes Deployment",
  },
];

export const lectures = [
  // =========================
  // Course 1 - JavaScript
  // =========================
  { _id: "lecture1", chapterId: "chapter1", title: "Introduction to JavaScript", duration: 28, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture2", chapterId: "chapter1", title: "Variables, Data Types & Operators", duration: 35, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture3", chapterId: "chapter2", title: "ES6 Features & Modules", duration: 42, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture4", chapterId: "chapter2", title: "Async JavaScript & Fetch API", duration: 48, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 2 - HTML & CSS
  // =========================
  { _id: "lecture5", chapterId: "chapter3", title: "HTML Document Structure", duration: 25, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture6", chapterId: "chapter3", title: "Forms, Tables & Semantic HTML", duration: 37, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture7", chapterId: "chapter4", title: "Flexbox Layout", duration: 33, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture8", chapterId: "chapter4", title: "CSS Grid & Responsive Design", duration: 45, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 3 - React
  // =========================
  { _id: "lecture9", chapterId: "chapter5", title: "React Components & JSX", duration: 30, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture10", chapterId: "chapter5", title: "Props & Event Handling", duration: 36, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture11", chapterId: "chapter6", title: "useState & useEffect", duration: 40, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture12", chapterId: "chapter6", title: "Context API & Custom Hooks", duration: 47, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 4 - Node.js
  // =========================
  { _id: "lecture13", chapterId: "chapter7", title: "Introduction to Node.js", duration: 31, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture14", chapterId: "chapter7", title: "Node Modules & File System", duration: 39, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture15", chapterId: "chapter8", title: "Creating REST APIs", duration: 44, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture16", chapterId: "chapter8", title: "JWT Authentication", duration: 50, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 5 - MongoDB
  // =========================
  { _id: "lecture17", chapterId: "chapter9", title: "MongoDB CRUD Operations", duration: 34, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture18", chapterId: "chapter9", title: "Mongoose Models", duration: 40, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture19", chapterId: "chapter10", title: "Aggregation Pipeline", duration: 46, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture20", chapterId: "chapter10", title: "Indexes & Performance", duration: 38, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 6 - Next.js
  // =========================
  { _id: "lecture21", chapterId: "chapter11", title: "App Router Basics", duration: 32, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture22", chapterId: "chapter11", title: "Server vs Client Components", duration: 43, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture23", chapterId: "chapter12", title: "SEO & Metadata", duration: 35, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture24", chapterId: "chapter12", title: "Deploying Next.js Apps", duration: 41, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 7 - Tailwind CSS
  // =========================
  { _id: "lecture25", chapterId: "chapter13", title: "Installing Tailwind CSS", duration: 24, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture26", chapterId: "chapter13", title: "Utility Classes", duration: 33, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture27", chapterId: "chapter14", title: "Responsive Layouts", duration: 36, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture28", chapterId: "chapter14", title: "Dark Mode & Components", duration: 40, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 8 - MERN Stack
  // =========================
  { _id: "lecture29", chapterId: "chapter15", title: "Building the React Frontend", duration: 42, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture30", chapterId: "chapter15", title: "Connecting REST APIs", duration: 39, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture31", chapterId: "chapter16", title: "Backend Architecture", duration: 45, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture32", chapterId: "chapter16", title: "Authentication & Deployment", duration: 52, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 9 - Python
  // =========================
  { _id: "lecture33", chapterId: "chapter17", title: "Python Syntax", duration: 29, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture34", chapterId: "chapter17", title: "Functions & Loops", duration: 37, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture35", chapterId: "chapter18", title: "Classes & Objects", duration: 41, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture36", chapterId: "chapter18", title: "Exception Handling", duration: 34, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 10 - Docker
  // =========================
  { _id: "lecture37", chapterId: "chapter19", title: "Docker Installation", duration: 27, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture38", chapterId: "chapter19", title: "Docker Images & Containers", duration: 43, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture39", chapterId: "chapter20", title: "Docker Compose", duration: 38, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture40", chapterId: "chapter20", title: "Production Docker Setup", duration: 47, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 11 - NGINX
  // =========================
  { _id: "lecture41", chapterId: "chapter21", title: "Installing NGINX", duration: 30, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture42", chapterId: "chapter21", title: "Server Blocks", duration: 34, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture43", chapterId: "chapter22", title: "Reverse Proxy", duration: 45, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture44", chapterId: "chapter22", title: "SSL & Load Balancing", duration: 48, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 12 - Redis
  // =========================
  { _id: "lecture45", chapterId: "chapter23", title: "Getting Started with Redis", duration: 26, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture46", chapterId: "chapter23", title: "Redis Data Structures", duration: 36, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture47", chapterId: "chapter24", title: "Caching Strategies", duration: 40, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture48", chapterId: "chapter24", title: "Session Management", duration: 32, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 13 - Git
  // =========================
  { _id: "lecture49", chapterId: "chapter25", title: "Git Basics", duration: 25, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture50", chapterId: "chapter25", title: "Branching & Merging", duration: 38, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture51", chapterId: "chapter26", title: "GitHub Workflow", duration: 34, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture52", chapterId: "chapter26", title: "Pull Requests", duration: 29, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 14 - Kubernetes
  // =========================
  { _id: "lecture53", chapterId: "chapter27", title: "Kubernetes Architecture", duration: 41, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture54", chapterId: "chapter27", title: "Pods & Deployments", duration: 45, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture55", chapterId: "chapter28", title: "Services & Ingress", duration: 39, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture56", chapterId: "chapter28", title: "Auto Scaling", duration: 46, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 15 - REST API
  // =========================
  { _id: "lecture57", chapterId: "chapter29", title: "REST API Principles", duration: 35, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture58", chapterId: "chapter29", title: "HTTP Methods & Status Codes", duration: 31, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture59", chapterId: "chapter30", title: "JWT Authentication", duration: 44, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture60", chapterId: "chapter30", title: "API Security Best Practices", duration: 42, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  // =========================
  // Course 16 - DevOps
  // =========================
  { _id: "lecture61", chapterId: "chapter31", title: "Docker, NGINX & Redis Setup", duration: 46, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture62", chapterId: "chapter31", title: "Production Deployment", duration: 50, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },

  { _id: "lecture63", chapterId: "chapter32", title: "CI/CD with GitHub Actions", duration: 43, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: true },
  { _id: "lecture64", chapterId: "chapter32", title: "Deploying with Kubernetes", duration: 55, videoUrl: "https://www.youtube.com/watch?v=hlaGDS0PpLQ&list=PLw9zMOoodWb6KogQMHqAfXk_y0tgJSzI3", isPreview: false },
];

export const enrollments = [
  {
    _id: "enrollment1",
    studentId: "student1",
    courseId: "course1",
    educatorId: "educator1",
    amount: 99,
    completedLectures: ["lecture1", "lecture2"],
  },
  {
    _id: "enrollment2",
    studentId: "student2",
    courseId: "course3",
    educatorId: "educator3",
    amount: 119,
    completedLectures: ["lecture9", "lecture10", "lecture11"],
  },
  {
    _id: "enrollment3",
    studentId: "student3",
    courseId: "course5",
    educatorId: "educator5",
    amount: 89,
    completedLectures: ["lecture17"],
  },
  {
    _id: "enrollment4",
    studentId: "student4",
    courseId: "course8",
    educatorId: "educator8",
    amount: 199,
    completedLectures: [
      "lecture29",
      "lecture30",
      "lecture31",
      "lecture32",
    ],
  },
  {
    _id: "enrollment5",
    studentId: "student5",
    courseId: "course10",
    educatorId: "educator10",
    amount: 119,
    completedLectures: ["lecture37", "lecture38"],
  },
  {
    _id: "enrollment6",
    studentId: "student1",
    courseId: "course12",
    educatorId: "educator12",
    amount: 89,
    completedLectures: ["lecture45", "lecture46", "lecture47"],
  },
  {
    _id: "enrollment7",
    studentId: "student2",
    courseId: "course14",
    educatorId: "educator14",
    amount: 159,
    completedLectures: ["lecture53"],
  },
  {
    _id: "enrollment8",
    studentId: "student6",
    courseId: "course16",
    educatorId: "educator16",
    amount: 179,
    completedLectures: [
      "lecture61",
      "lecture62",
      "lecture63",
    ],
  },
  {
    _id: "enrollment9",
    studentId: "student7",
    courseId: "course6",
    educatorId: "educator6",
    amount: 139,
    completedLectures: [
      "lecture21",
      "lecture22",
      "lecture23",
      "lecture24",
    ],
  },
  {
    _id: "enrollment10",
    studentId: "student8",
    courseId: "course2",
    educatorId: "educator2",
    amount: 79,
    completedLectures: ["lecture5"],
  },
];
