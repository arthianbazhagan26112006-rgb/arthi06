// Syllabus Content Data for MERN Stack Course
const syllabusData = {
    mongodb: {
        title: "MongoDB",
        subtitle: "NoSQL database for modern applications",
        accentColor: "var(--mongodb-color)",
        accentGlow: "var(--mongodb-glow)",
        modules: [
            {
                id: "mdb-m1",
                title: "NoSQL & Document Modeling",
                desc: "Fundamentals of non-relational database design and document storage.",
                topics: [
                    {
                        id: "mdb-t1",
                        title: "Introduction to NoSQL & BSON",
                        duration: "20 min",
                        desc: "Learn why relational databases struggle to scale and how BSON (Binary JSON) enables flexible, fast schemas.",
                        code: `// Example MongoDB BSON Document structure\n{\n  "_id": ObjectId("60c72b2f9b1d8a23c4f5e6a1"),\n  "title": "MERN Stack Course",\n  "tags": ["React", "Express", "Node", "MongoDB"],\n  "studentsEnrolled": 1250,\n  "syllabus": {\n    "durationWeeks": 6,\n    "projectsCount": 4\n  },\n  "published": true\n}`,
                        lang: "json",
                        challenge: "Create a valid BSON document schema representing a product in an e-commerce catalog, including tags and dimensions."
                    },
                    {
                        id: "mdb-t2",
                        title: "MongoDB CRUD Operations",
                        duration: "30 min",
                        desc: "Master the core shell operations: insertOne, find, updateOne, and deleteOne.",
                        code: `// Connect to Mongo shell and query database\n// Insert a new course\ndb.courses.insertOne({\n  name: "Express.js Fundamentals",\n  difficulty: "Beginner"\n});\n\n// Query course with filter\ndb.courses.find({ difficulty: "Beginner" }).pretty();\n\n// Update document value\ndb.courses.updateOne(\n  { name: "Express.js Fundamentals" },\n  { $set: { durationHours: 12 } }\n);`,
                        lang: "javascript",
                        challenge: "Write a MongoDB update statement to increment the 'studentsEnrolled' of all 'Beginner' courses by 1."
                    }
                ]
            },
            {
                id: "mdb-m2",
                title: "Mongoose ODM & Schemas",
                desc: "Mapping JavaScript objects to MongoDB documents in Node.js.",
                topics: [
                    {
                        id: "mdb-t3",
                        title: "Defining Mongoose Schemas",
                        duration: "25 min",
                        desc: "Learn to build strongly-typed database schemas, validations, custom types, and timestamps in Mongoose.",
                        code: `const mongoose = require('mongoose');\n\nconst UserSchema = new mongoose.Schema({\n  username: {\n    type: String,\n    required: [true, 'Username is required'],\n    unique: true,\n    trim: true\n  },\n  email: {\n    type: String,\n    required: true,\n    match: [/.+\\@.+\\..+/, 'Please enter a valid email']\n  },\n  role: {\n    type: String,\n    enum: ['student', 'admin'],\n    default: 'student'\n  }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('User', UserSchema);`,
                        lang: "javascript",
                        challenge: "Add a schema field named 'age' with validators ensuring the value is between 18 and 100."
                    },
                    {
                        id: "mdb-t4",
                        title: "Relationships and Population",
                        duration: "30 min",
                        desc: "Explore referencing documents using ObjectIds and resolving references dynamically using Mongoose populate.",
                        code: `// Post model referencing the User model\nconst PostSchema = new mongoose.Schema({\n  title: String,\n  content: String,\n  author: {\n    type: mongoose.Schema.Types.ObjectId,\n    ref: 'User',\n    required: true\n  }\n});\n\n// Fetching posts and replacing ObjectId with full User details\nPost.find()\n  .populate('author', 'username email')\n  .exec((err, posts) => {\n    console.log(posts);\n  });`,
                        lang: "javascript",
                        challenge: "Create a Comment schema containing a reference to the Post schema and write an aggregation to aggregate comment counts."
                    }
                ]
            }
        ],
        quiz: [
            {
                q: "What is BSON in MongoDB?",
                options: [
                    "Binary JSON, the storage format MongoDB uses",
                    "Basic SQL Object Notation for tabular queries",
                    "Bootstrap Schema Object Namespace",
                    "A tool to convert MongoDB to PostgreSQL"
                ],
                correct: 0,
                explain: "MongoDB stores documents internally in BSON (Binary JSON), which extends JSON with additional data types like ObjectId and Date."
            },
            {
                q: "Which Mongoose method replaces an ObjectId reference with the actual referenced document details?",
                options: [
                    "join()",
                    "populate()",
                    "merge()",
                    "aggregate()"
                ],
                correct: 1,
                explain: "populate() is used in Mongoose to automatically replace reference ObjectIds in documents with the detailed document properties from other collections."
            },
            {
                q: "Which operator is used in MongoDB updates to change a specific field value?",
                options: [
                    "$change",
                    "$update",
                    "$set",
                    "$replace"
                ],
                correct: 2,
                explain: "The $set operator replaces the value of a field with the specified value, creating the field if it doesn't exist."
            }
        ]
    },
    express: {
        title: "Express.js",
        subtitle: "Minimal and flexible web application framework for Node.js",
        accentColor: "var(--express-color)",
        accentGlow: "var(--express-glow)",
        modules: [
            {
                id: "exp-m1",
                title: "Express Basics & Routing",
                desc: "Setting up a web server and building REST API endpoints.",
                topics: [
                    {
                        id: "exp-t1",
                        title: "Introduction & Server Setup",
                        duration: "20 min",
                        desc: "Learn to initialize an Express application, listen on server ports, and handle basic requests.",
                        code: `const express = require('express');\nconst app = express();\nconst PORT = 5000;\n\n// Root route handler\napp.get('/', (req, res) => {\n  res.send('MERN API is running...');\n});\n\napp.listen(PORT, () => {\n  console.log(\`Server is listening on port \${PORT}\`);\n});`,
                        lang: "javascript",
                        challenge: "Add a GET route at '/status' that responds with an object: { status: 'healthy', timestamp: Date.now() }."
                    },
                    {
                        id: "exp-t2",
                        title: "REST Router & Parameters",
                        duration: "25 min",
                        desc: "Learn HTTP verbs (GET, POST, PUT, DELETE) and handling query parameters and URL params in routes.",
                        code: `const router = express.Router();\n\n// Sample Mock DB\nconst users = [{ id: 1, name: 'Arthi' }];\n\n// GET dynamic user by ID\nrouter.get('/users/:id', (req, res) => {\n  const userId = parseInt(req.params.id);\n  const user = users.find(u => u.id === userId);\n  if (!user) return res.status(404).json({ msg: 'User Not Found' });\n  res.json(user);\n});\n\nmodule.exports = router;`,
                        lang: "javascript",
                        challenge: "Create a POST route that accepts a JSON body with a user 'name', appends it to the mock array, and returns the list."
                    }
                ]
            },
            {
                id: "exp-m2",
                title: "Middleware & Auth",
                desc: "Handling requests lifecycle, validations, and security.",
                topics: [
                    {
                        id: "exp-t3",
                        title: "Understanding Middleware",
                        duration: "30 min",
                        desc: "Master how requests flow through middleware pipelines. Implement custom loggers and parsing utilities.",
                        code: `// Custom logger middleware\nconst requestLogger = (req, res, next) => {\n  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);\n  next(); // Pass control to next handler\n};\n\napp.use(requestLogger);\napp.use(express.json()); // Built-in JSON parser`,
                        lang: "javascript",
                        challenge: "Write a custom middleware that checks if a request has a header 'x-secret-key' equal to 'my-password' before allowing access."
                    },
                    {
                        id: "exp-t4",
                        title: "JSON Web Token Authentication",
                        duration: "35 min",
                        desc: "Implement user auth state verification using JsonWebTokens (JWT) sent via Request Authorization Headers.",
                        code: `const jwt = require('jsonwebtoken');\n\nconst authMiddleware = (req, res, next) => {\n  const token = req.header('Authorization')?.replace('Bearer ', '');\n  if (!token) return res.status(401).json({ msg: 'No Token, Auth Denied' });\n\n  try {\n    const decoded = jwt.verify(token, 'jwt_secret_key');\n    req.user = decoded.user;\n    next();\n  } catch (err) {\n    res.status(401).json({ msg: 'Token is invalid' });\n  }\n};`,
                        lang: "javascript",
                        challenge: "Generate a token on successful login endpoint using 'jwt.sign()' with an expiry of 1 hour."
                    }
                ]
            }
        ],
        quiz: [
            {
                q: "What does the 'next()' function do in an Express middleware?",
                options: [
                    "Sends the response to the user's browser",
                    "Passes control to the next middleware in the pipeline",
                    "Stops the application execution immediately",
                    "Imports the next route file"
                ],
                correct: 1,
                explain: "The next() function yields execution to the next middleware function in line. Without it, the request hangs."
            },
            {
                q: "Which status code represents a resource creation success?",
                options: [
                    "200 OK",
                    "201 Created",
                    "400 Bad Request",
                    "500 Internal Server Error"
                ],
                correct: 1,
                explain: "201 Created is the standard HTTP response status code for a POST request that successfully generates a new resource."
            },
            {
                q: "How does Express extract query parameters (e.g., ?search=node)?",
                options: [
                    "req.params.search",
                    "req.body.search",
                    "req.query.search",
                    "req.headers.search"
                ],
                correct: 2,
                explain: "Query parameters located at the end of URLs after '?' are parsed by Express and available in req.query."
            }
        ]
    },
    angular: {
        title: "Angular",
        subtitle: "A component-based framework for building scalable web applications",
        accentColor: "var(--angular-color)",
        accentGlow: "var(--angular-glow)",
        modules: [
            {
                id: "ang-m1",
                title: "Angular Architecture & Data Binding",
                desc: "Learn core components, templates, standalone metadata, and binding syntaxes.",
                topics: [
                    {
                        id: "ang-t1",
                        title: "Components & Decorators",
                        duration: "25 min",
                        desc: "Understand component metadata using @Component decorators, selectors, standalone declarations, HTML templates, and styles.",
                        code: `import { Component, Input } from '@angular/core';\n\n@Component({\n  selector: 'app-course-card',\n  standalone: true,\n  template: \\\`\n    <div class="card">\\n      <h3>{{ title }}</h3>\\n      <p>Duration: {{ hours }} hours</p>\\n    </div>\\n  \\\`\n})\nexport class CourseCardComponent {\n  @Input() title!: string;\n  @Input() hours!: number;\n}`,
                        lang: "javascript",
                        challenge: "Create a StudentBadge component in Angular that accepts a student name input string and renders it in a template header."
                    },
                    {
                        id: "ang-t2",
                        title: "Data Binding & Directives",
                        duration: "30 min",
                        desc: "Learn event binding, property binding, and modern template control flows like @if and @for to conditionally toggle or loop rendering.",
                        code: `import { Component } from '@angular/core';\n\n@Component({\n  selector: 'app-counter',\n  standalone: true,\n  template: \\\`\n    <button (click)="increment()">\\n      Clicked {{ count }} times\\n    </button>\\n  \\\`\n})\nexport class CounterComponent {\n  count = 0;\n\n  increment() {\n    this.count++;\n  }\n}`,
                        lang: "javascript",
                        challenge: "Create a toggler component in Angular that hides/shows a details paragraph using the @if control flow on a boolean property."
                    }
                ]
            },
            {
                id: "ang-m2",
                title: "Angular Services & HTTP Client",
                desc: "Integrate shared services, dependency injection, and RxJS asynchronous REST client streams.",
                topics: [
                    {
                        id: "ang-t3",
                        title: "Services & Dependency Injection",
                        duration: "30 min",
                        desc: "Use @Injectable services to handle business logic and share data across components using dependency injection.",
                        code: `import { Injectable } from '@angular/core';\n\n@Injectable({\n  providedIn: 'root'\n})\nexport class TaskService {\n  private tasks = ['Express Setup', 'Mongo Schema'];\n\n  getTasks() {\n    return this.tasks;\n  }\n}`,
                        lang: "javascript",
                        challenge: "Add a method 'addTask(task: string)' to the TaskService that appends a task to the array."
                    },
                    {
                        id: "ang-t4",
                        title: "RxJS Streams & HttpClient",
                        duration: "35 min",
                        desc: "Consume REST APIs asynchronously using Angular's HttpClient and model data flows with RxJS Observables.",
                        code: `import { Component, OnInit, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { Observable } from 'rxjs';\n\n@Component({\n  selector: 'app-user-list',\n  standalone: true,\n  template: \\\`\n    <ul>\\n      @for (u of users$ | async; track u.id) {\\n        <li>{{ u.name }}</li>\\n      }\\n    </ul>\\n  \\\`\n})\nexport class UserListComponent implements OnInit {\n  private http = inject(HttpClient);\n  users$!: Observable<any[]>;\n\n  ngOnInit() {\n    this.users$ = this.http.get<any[]>('/api/users');\n  }\n}`,
                        lang: "javascript",
                        challenge: "Modify the component to search users by adding a search input query parameter to the HTTP GET request."
                    }
                ]
            }
        ],
        quiz: [
            {
                q: "Which decorator is required to define a new Angular component class?",
                options: [
                    "@Component()",
                    "@Injectable()",
                    "@Directive()",
                    "@NgModule()"
                ],
                correct: 0,
                explain: "The @Component decorator is applied to TypeScript classes to declare component metadata including selectors, templates, and style sheets."
            },
            {
                q: "What framework library is utilized in Angular to handle asynchronous streams and event processing?",
                options: [
                    "Redux",
                    "RxJS (Reactive Extensions for JavaScript)",
                    "Axios",
                    "Lodash"
                ],
                correct: 1,
                explain: "RxJS is integrated directly into Angular to process event handling, HTTP client requests, router parameters, and state management via Observables."
            },
            {
                q: "Which syntax is used to bind an event to a component method in an Angular HTML template?",
                options: [
                    "[click]=\"method()\"",
                    "on-click=\"method()\"",
                    "(click)=\"method()\"",
                    "{{ click: method() }}"
                ],
                correct: 2,
                explain: "Parentheses () represent event binding in Angular, directing events from template elements to component controller functions."
            }
        ]
    },
    node: {
        title: "Node.js",
        subtitle: "Chrome V8 engine wrapper for running Javascript outside browsers",
        accentColor: "var(--node-color)",
        accentGlow: "var(--node-glow)",
        modules: [
            {
                id: "nde-m1",
                title: "Node Core & Event Loop",
                desc: "Understanding server execution, asynchronous structures, and npm scripts.",
                topics: [
                    {
                        id: "nde-t1",
                        title: "Runtime Environment & Event Loop",
                        duration: "25 min",
                        desc: "Understand the non-blocking single-threaded architecture of Node and how the Event Loop schedules work.",
                        code: `// Microtask Queue vs Callback Queue demonstration\nconsole.log('1. Start program');\n\nsetTimeout(() => {\n  console.log('4. Callback queue (timeout)');\n}, 0);\n\nPromise.resolve().then(() => {\n  console.log('3. Microtask queue (promise)');\n});\n\nconsole.log('2. End program');`,
                        lang: "javascript",
                        challenge: "Predict the exact log sequence output of the code block above, explaining which queue executes first."
                    },
                    {
                        id: "nde-t2",
                        title: "Core Modules: Filesystem",
                        duration: "30 min",
                        desc: "Manipulate folders and files on the hard drive using fs.promises asynchronous actions.",
                        code: `const fs = require('fs').promises;\nconst path = require('path');\n\nasync function writeAndRead() {\n  const filePath = path.join(__dirname, 'log.txt');\n  \n  await fs.writeFile(filePath, 'MERN Student Logs\\n');\n  const content = await fs.readFile(filePath, 'utf-8');\n  console.log(content);\n}\n\nwriteAndRead();`,
                        lang: "javascript",
                        challenge: "Write a script that creates a 'temp' folder if it doesn't exist, and creates a log file inside it."
                    }
                ]
            },
            {
                id: "nde-m2",
                title: "NPM and Event Streams",
                desc: "Managing libraries and streaming high volumes of system data.",
                topics: [
                    {
                        id: "nde-t3",
                        title: "Package Management & Scripting",
                        duration: "20 min",
                        desc: "Learn to build semantic versions, configuration variables in package.json, and launch custom commands.",
                        code: `// package.json mock scripts segment\n{\n  "name": "mern-api-service",\n  "version": "1.0.0",\n  "scripts": {\n    "start": "node server.js",\n    "dev": "nodemon server.js",\n    "test": "jest"\n  },\n  "dependencies": {\n    "express": "^4.19.2"\n  }\n}`,
                        lang: "json",
                        challenge: "Add a custom script named 'build' that logs a message saying 'Bundling Assets...' before running."
                    },
                    {
                        id: "nde-t4",
                        title: "Core HTTP Server Module",
                        duration: "35 min",
                        desc: "Learn how to assemble and launch an HTTP web listener directly from scratch without using any frameworks.",
                        code: `const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  if (req.url === '/api/info') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ author: 'Arthi A', active: true }));\n  } else {\n    res.writeHead(404);\n    res.end('Not Found');\n  }\n});\n\nserver.listen(5000, () => {\n  console.log('HTTP Server listening on 5000');\n});`,
                        lang: "javascript",
                        challenge: "Modify the HTTP server to serve raw HTML '<h1>Welcome Home</h1>' on request URL '/'."
                    }
                ]
            }
        ],
        quiz: [
            {
                q: "Why is Node.js called non-blocking?",
                options: [
                    "Because it prevents errors from blocking compilation",
                    "Because it delegates long-running tasks to background helper threads, maintaining code flow on the main thread",
                    "Because it blocks threads to keep them secure",
                    "Because it uses multiple main CPU processes automatically"
                ],
                correct: 1,
                explain: "Node.js utilizes async callbacks and Libuv system threads to run disk/network tasks concurrently without locking the main thread loop."
            },
            {
                q: "Which built-in module is used to resolve absolute and relative operating system paths?",
                options: [
                    "fs",
                    "path",
                    "url",
                    "os"
                ],
                correct: 1,
                explain: "The 'path' module is a core Node.js library specifically designed to parse and build cross-platform directory paths."
            },
            {
                q: "What command creates a default package.json in an empty directory?",
                options: [
                    "npm create",
                    "npm install -y",
                    "npm init -y",
                    "node setup"
                ],
                correct: 2,
                explain: "Running 'npm init -y' skips the interactive command prompt configurations, generating a default project structure instantly."
            }
        ]
    }
};

// Project Hub dataset
const projectSteps = [
    {
        num: "STEP 1",
        title: "Initialize Backend Server",
        desc: "Create directory, initialize npm, and configure dependencies.",
        details: "First, set up your folder environment. You must initialize an Express server and connect it to MongoDB Atlas using Mongoose client. Start by setting up a basic entry server.js configuration file.",
        code: `// File: server.js\nconst express = require('express');\nconst mongoose = require('mongoose');\nconst cors = require('cors');\n\nconst app = express();\napp.use(express.json());\napp.use(cors());\n\nmongoose.connect('mongodb://localhost:27017/mern_project')\n  .then(() => console.log('Database Connected Successfully'))\n  .catch(err => console.error('DB Connection Failed:', err));\n\napp.listen(5000, () => console.log('Server running on port 5000'));`
    },
    {
        num: "STEP 2",
        title: "Create DB Schema Models",
        desc: "Build Mongoose models to define collection datasets.",
        details: "Define a schemas module structure mapping standard databases. For a task manager, create a Task Model with title, description, progress status, and date timestamps.",
        code: `// File: models/Task.js\nconst mongoose = require('mongoose');\n\nconst TaskSchema = new mongoose.Schema({\n  title: { type: String, required: true },\n  description: String,\n  completed: { type: Boolean, default: false }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Task', TaskSchema);`
    },
    {
        num: "STEP 3",
        title: "Build REST Routing Controller",
        desc: "Wire up CRUD routing endpoints using Express router.",
        details: "Assemble routes inside your Express middleware pipeline. Expose endpoint urls supporting retrieval and creation functions that call database transactions.",
        code: `// File: routes/tasks.js\nconst router = require('express').Router();\nconst Task = require('../models/Task');\n\nrouter.get('/', async (req, res) => {\n  const tasks = await Task.find();\n  res.json(tasks);\n});\n\nrouter.post('/', async (req, res) => {\n  const newTask = new Task(req.body);\n  const savedTask = await newTask.save();\n  res.status(201).json(savedTask);\n});\n\nmodule.exports = router;`
    },
    {
        num: "STEP 4",
        title: "Integrate Angular Frontend Client",
        desc: "Fetch backend data and render elements dynamically using HttpClient.",
        details: "Assemble an Angular component importing HttpClientModule. Fetch tasks array on component initialization and bind components to UI elements using template loops.",
        code: `// File: app.component.ts\nimport { Component, OnInit, inject } from '@angular/core';\nimport { HttpClient } from '@angular/common/http';\nimport { Observable } from 'rxjs';\n\n@Component({\n  selector: 'app-root',\n  standalone: true,\n  template: \\\`\n    <div>\\n      <h1>My MEAN Task List</h1>\\n      @for (t of tasks$ | async; track t._id) {\\n        <p>{{ t.title }}</p>\\n      }\\n    </div>\\n  \\\`\n})\nexport class AppComponent implements OnInit {\n  private http = inject(HttpClient);\n  tasks$!: Observable<any[]>;\n\n  ngOnInit() {\n    this.tasks$ = this.http.get<any[]>('http://localhost:5000/api/tasks');\n  }\n}`
    }
];

// App State
let completedTopics = JSON.parse(localStorage.getItem('mean_completed_topics')) || [];
let activeTech = 'angular';
let serverOnline = false;
let packageInitialized = false;
let dependenciesInstalled = false;
let terminalInputMode = 'standard'; // 'standard' or 'mongo'

// Quiz States
let currentQuestionIndex = 0;
let selectedOptionIndex = null;
let quizActive = false;
let correctAnswersCount = 0;

// DOM Elements cache (loaded on DOMContentLoaded)
document.addEventListener('DOMContentLoaded', () => {
    // Nav elements
    const progressFill = document.getElementById('header-progress-fill');
    const progressText = document.getElementById('progress-text');
    const statStarted = document.getElementById('stat-started');
    const statCompleted = document.getElementById('stat-completed');
    const statOverall = document.getElementById('stat-overall');
    
    // Tech selection
    const techCards = document.querySelectorAll('.tech-card');
    
    // Modules list
    const syllabusTitle = document.getElementById('syllabus-title');
    const modulesWrapper = document.getElementById('modules-wrapper');
    
    // Flow diagram elements
    const flowNodes = document.querySelectorAll('.flow-node');
    const flowDescText = document.getElementById('flow-desc-text');
    const flowContainer = document.getElementById('flow-diagram');
    
    // Drawer panel
    const drawer = document.getElementById('drawer');
    const overlay = document.getElementById('overlay');
    const drawerClose = document.getElementById('drawer-close');
    const drawerTitle = document.getElementById('drawer-title');
    const drawerTag = document.getElementById('drawer-tag');
    const drawerDesc = document.getElementById('drawer-desc');
    const drawerCode = document.getElementById('drawer-code');
    const drawerChallenge = document.getElementById('drawer-challenge');
    
    // Quiz components
    const quizCard = document.getElementById('quiz-card');
    const quizTitle = document.getElementById('quiz-title');
    const quizIntro = document.getElementById('quiz-intro');
    const quizQuestionContainer = document.getElementById('quiz-question-container');
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const btnNext = document.getElementById('btn-next');
    const quizFeedback = document.getElementById('quiz-feedback');
    const certificateContainer = document.getElementById('certificate-container');
    const certStudentName = document.getElementById('cert-student-name');
    const certCourseName = document.getElementById('cert-course-name');
    const certUid = document.getElementById('cert-uid');
    
    // Project walkthrough components
    const projectStepsList = document.getElementById('project-steps-list');
    const projectTitle = document.getElementById('project-title');
    const projectDesc = document.getElementById('project-desc');
    const projectCode = document.getElementById('project-code');
    
    // Terminal elements
    const terminalBody = document.getElementById('terminal-body');
    const cmdInput = document.getElementById('cmd-input');
    const promptSpan = document.getElementById('prompt-span');
    const terminalTitle = document.getElementById('terminal-title');

    // Initialize CSS accents first
    updateTechAccent(activeTech);

    // Render components
    renderSyllabus(activeTech);
    renderProjectSteps();
    updateProgressDisplay();

    // 1. Navbar Tech selector bindings
    techCards.forEach(card => {
        card.addEventListener('click', () => {
            const tech = card.getAttribute('data-tech');
            setActiveTech(tech);
        });
    });

    // 2. Setting Active Tech
    function setActiveTech(tech) {
        activeTech = tech;
        
        // Remove class names from other selector active elements
        techCards.forEach(c => {
            c.classList.remove('active-mongodb', 'active-express', 'active-angular', 'active-node');
        });
        
        // Add active classes to current tech elements
        const card = document.querySelector(`.tech-card[data-tech="${tech}"]`);
        card.classList.add(`active-${tech}`);

        updateTechAccent(tech);
        renderSyllabus(tech);
        resetQuiz();
    }

    // 3. Update Tech CSS accents dynamically
    function updateTechAccent(tech) {
        let accentVal, glowVal;
        if (tech === 'mongodb') {
            accentVal = 'var(--mongodb-color)';
            glowVal = 'var(--mongodb-glow)';
        } else if (tech === 'express') {
            accentVal = 'var(--express-color)';
            glowVal = 'var(--express-glow)';
        } else if (tech === 'angular') {
            accentVal = 'var(--angular-color)';
            glowVal = 'var(--angular-glow)';
        } else if (tech === 'node') {
            accentVal = 'var(--node-color)';
            glowVal = 'var(--node-glow)';
        }

        // Write custom variables globally
        document.documentElement.style.setProperty('--tech-accent', accentVal);
        document.documentElement.style.setProperty('--tech-glow', glowVal);

        // Highlight nodes in architectural flow diagrams matching current tech
        flowNodes.forEach(node => {
            node.classList.remove('active-mongodb', 'active-express', 'active-angular');
            if (node.getAttribute('data-node') === tech) {
                node.classList.add(`active-${tech}`);
            }
        });
    }

    // 4. Render Syllabus modules mapping tech selection
    function renderSyllabus(tech) {
        const data = syllabusData[tech];
        syllabusTitle.innerHTML = `<span class="tech-dot"></span> Learning ${data.title}`;
        modulesWrapper.innerHTML = '';

        data.modules.forEach((module, mIdx) => {
            const modCard = document.createElement('div');
            modCard.className = 'module-card glass';

            const moduleHeader = document.createElement('h3');
            moduleHeader.innerHTML = `<span class="module-num">MODULE 0${mIdx + 1}</span> ${module.title}`;
            modCard.appendChild(moduleHeader);

            const moduleDesc = document.createElement('p');
            moduleDesc.className = 'module-desc';
            moduleDesc.innerText = module.desc;
            modCard.appendChild(moduleDesc);

            const topicList = document.createElement('ul');
            topicList.className = 'topic-list';

            module.topics.forEach(topic => {
                const isCompleted = completedTopics.includes(topic.id);
                const topicItem = document.createElement('li');
                topicItem.className = `topic-item ${isCompleted ? 'completed' : ''}`;
                topicItem.setAttribute('data-id', topic.id);

                topicItem.innerHTML = `
                    <div class="topic-checkbox" onclick="toggleTopic(event, '${topic.id}')">
                        <svg viewBox="0 0 24 24">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <div class="topic-title" onclick="openTopicDrawer('${tech}', '${module.id}', '${topic.id}')">${topic.title}</div>
                    <div class="topic-meta">${topic.duration}</div>
                `;

                topicList.appendChild(topicItem);
            });

            modCard.appendChild(topicList);
            modulesWrapper.appendChild(modCard);
        });

        // Trigger updates to current tech-specific card progress bars
        updateTechCardProgress();
    }

    // 5. Drawer management (open/close and syntax highlighting)
    window.openTopicDrawer = function(tech, moduleId, topicId) {
        const data = syllabusData[tech];
        const module = data.modules.find(m => m.id === moduleId);
        const topic = module.topics.find(t => t.id === topicId);

        drawerTitle.innerText = topic.title;
        drawerTag.innerText = data.title;
        drawerDesc.innerText = topic.desc;
        
        // Highlight code block
        const formattedCode = formatCodeHighlight(topic.code, topic.lang);
        drawerCode.innerHTML = formattedCode;
        drawerCode.setAttribute('data-lang', topic.lang);

        drawerChallenge.innerHTML = `
            <div class="challenge-title">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
                CHALLENGE EXERCISE
            </div>
            <div class="challenge-desc">${topic.challenge}</div>
        `;

        drawer.classList.add('open');
        overlay.classList.add('active');
    };

    window.closeTopicDrawer = function() {
        drawer.classList.remove('open');
        overlay.classList.remove('active');
    };

    drawerClose.addEventListener('click', closeTopicDrawer);
    overlay.addEventListener('click', closeTopicDrawer);

    // Simple code highlighting utility
    function formatCodeHighlight(code, lang) {
        // Simple regex-based syntax highlighter for presentation
        let highlighted = code
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        if (lang === 'javascript') {
            highlighted = highlighted
                .replace(/\b(const|let|var|function|return|import|export|from|require|module|exports|class|new|async|await|try|catch)\b/g, '<span class="keyword">$1</span>')
                .replace(/(\/\/.*)/g, '<span class="comment">$1</span>')
                .replace(/('.*?'|".*?"|`[\s\S]*?`)/g, '<span class="string">$1</span>')
                .replace(/\b([a-zA-Z0-9_]+)(?=\()/g, '<span class="function">$1</span>');
        } else if (lang === 'json') {
            highlighted = highlighted
                .replace(/(".*?"|'.*?')\s*(?=:)/g, '<span class="keyword">$1</span>')
                .replace(/:\s*(".*?"|'.*?')/g, ': <span class="string">$1</span>')
                .replace(/\b(true|false|null)\b/g, '<span class="function">$1</span>');
        }

        return highlighted;
    }

    // 6. Checkbox tracking logic
    window.toggleTopic = function(event, topicId) {
        event.stopPropagation(); // Avoid triggering details modal when clicking checkbox
        
        const idx = completedTopics.indexOf(topicId);
        if (idx > -1) {
            completedTopics.splice(idx, 1);
        } else {
            completedTopics.push(topicId);
        }

        localStorage.setItem('mern_completed_topics', JSON.stringify(completedTopics));

        // Rerender checkboxes immediately
        const topicItems = document.querySelectorAll(`li[data-id="${topicId}"]`);
        topicItems.forEach(item => {
            if (completedTopics.includes(topicId)) {
                item.classList.add('completed');
            } else {
                item.classList.remove('completed');
            }
        });

        // Update indicators
        updateProgressDisplay();
        updateTechCardProgress();
    };

    // 7. Progress calculation displays
    function updateProgressDisplay() {
        let totalTopics = 0;
        let completedCount = 0;

        Object.keys(syllabusData).forEach(techKey => {
            syllabusData[techKey].modules.forEach(mod => {
                mod.topics.forEach(topic => {
                    totalTopics++;
                    if (completedTopics.includes(topic.id)) {
                        completedCount++;
                    }
                });
            });
        });

        // Compute percentages
        const overallPercentage = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
        
        // Update elements
        progressFill.style.width = `${overallPercentage}%`;
        progressText.innerText = `${overallPercentage}% COMPLETED`;
        
        statStarted.innerText = completedCount > 0 ? "Started" : "Not Started";
        if (completedCount === totalTopics && totalTopics > 0) {
            statStarted.innerText = "Completed";
        }
        
        statCompleted.innerText = `${completedCount}/${totalTopics}`;
        statOverall.innerText = `${overallPercentage}%`;
    }

    function updateTechCardProgress() {
        Object.keys(syllabusData).forEach(techKey => {
            let techTotal = 0;
            let techCompleted = 0;

            syllabusData[techKey].modules.forEach(mod => {
                mod.topics.forEach(topic => {
                    techTotal++;
                    if (completedTopics.includes(topic.id)) {
                        techCompleted++;
                    }
                });
            });

            const techPercent = techTotal > 0 ? Math.round((techCompleted / techTotal) * 100) : 0;
            
            // Fetch relevant sub-elements of that tech card
            const percentageSpan = document.getElementById(`pct-${techKey}`);
            const progressFillDiv = document.getElementById(`fill-${techKey}`);

            if (percentageSpan) percentageSpan.innerText = `${techPercent}%`;
            if (progressFillDiv) progressFillDiv.style.width = `${techPercent}%`;
        });
    }

    // 8. Visual Data flow Diagram interactive selection
    flowNodes.forEach(node => {
        node.addEventListener('click', () => {
            // Remove selection class from other items
            flowNodes.forEach(n => {
                n.classList.remove('active-angular', 'active-express', 'active-mongodb');
            });

            const nodeType = node.getAttribute('data-node');
            
            // Add matching glow classes
            node.classList.add(`active-${nodeType}`);

            // Update description panel
            let msg = '';
            if (nodeType === 'angular') {
                msg = "<strong>ANGULAR CLIENT NODE:</strong> Sends requests (HttpClient/Observables) from browser DOM to Express. Handles components rendering, data binding, and async RxJS streams.";
                // Emit pulse anim
                triggerArrowPulse('angular-express');
            } else if (nodeType === 'express') {
                msg = "<strong>EXPRESS APPS / NODE SERVER:</strong> Listens to API port calls. Processes authorization middleware keys. Routes endpoints, fetches data via Mongoose, and formats JSON responses.";
                triggerArrowPulse('express-mongodb');
            } else if (nodeType === 'mongodb') {
                msg = "<strong>MONGODB DATABASE:</strong> Receives commands from Mongoose client connector. Performs indexed lookup queries. Saves documents, processes query aggregates, and triggers back to server Node.";
            }

            flowDescText.innerHTML = msg;
        });
    });

    function triggerArrowPulse(direction) {
        // Clear old pulses
        const pulses = document.querySelectorAll('.arrow-pulse');
        pulses.forEach(p => p.remove());

        const arrow = document.getElementById(`arrow-${direction}`);
        if (arrow) {
            const pulse = document.createElement('div');
            pulse.className = 'arrow-pulse';
            arrow.appendChild(pulse);
        }
    }

    // 9. Interactive Console Command Parser
    cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const inputVal = cmdInput.value.trim();
            cmdInput.value = '';
            
            if (inputVal === '') return;

            // Output command typed to log list
            writeTerminalLine(`${promptSpan.innerText} ${inputVal}`, 'terminal-line');

            // Handle commands
            parseCommand(inputVal);
        }
    });

    function writeTerminalLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.innerHTML = text;
        terminalBody.insertBefore(line, terminalBody.lastElementChild);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function parseCommand(cmd) {
        const args = cmd.toLowerCase().split(' ');
        const primaryCmd = args[0];

        if (terminalInputMode === 'mongo') {
            handleMongoCommand(cmd);
            return;
        }

        switch (primaryCmd) {
            case 'help':
                writeTerminalLine("Available Sandbox Commands:<br>" +
                    "- <strong>npm init -y</strong> : Creates basic node configurations package.json<br>" +
                    "- <strong>npm i express mongoose</strong> : Installs routing models and database adapter libraries<br>" +
                    "- <strong>node server.js</strong> : Runs backend HTTP server listener connection logs<br>" +
                    "- <strong>mongo</strong> : Launches MongoDB shell terminal playground emulator<br>" +
                    "- <strong>clear</strong> : Clears terminal buffer<br>" +
                    "- <strong>help</strong> : Displays guidelines", 'terminal-output');
                break;
            case 'clear':
                // Clear all except input line
                const lines = terminalBody.querySelectorAll('.terminal-line');
                lines.forEach(l => l.remove());
                break;
            case 'npm':
                if (args[1] === 'init' && args[2] === '-y') {
                    packageInitialized = true;
                    writeTerminalLine("Wrote to package.json successfully:<br>" +
                        "{\n  'name': 'mean-sandbox-app',\n  'version': '1.0.0',\n  'main': 'server.js',\n  'dependencies': {}\n}", 'terminal-output');
                } else if (args[1] === 'i' || args[1] === 'install') {
                    if (!packageInitialized) {
                        writeTerminalLine("Error: package.json missing. Run 'npm init -y' first.", 'terminal-output');
                        break;
                    }
                    if (args.includes('express') || args.includes('mongoose')) {
                        writeTerminalLine("Fetching dependencies... [████████████████████] 100%", 'terminal-output');
                        writeTerminalLine("+ express@4.19.2<br>+ mongoose@8.3.1<br>Added 2 packages, audited 80 packages in 1.45s", 'terminal-output');
                        dependenciesInstalled = true;
                    } else {
                        writeTerminalLine("Try running 'npm i express mongoose' to install MEAN dependencies.", 'terminal-output');
                    }
                } else {
                    writeTerminalLine("Usage: npm init -y | npm install &lt;package&gt;", 'terminal-output');
                }
                break;
            case 'node':
                if (args[1] === 'server.js') {
                    if (!packageInitialized || !dependenciesInstalled) {
                        writeTerminalLine("Error: Missing node_modules structure. Run 'npm i express mongoose' first.", 'terminal-output');
                        break;
                    }
                    writeTerminalLine("Starting Express application server...", 'terminal-output');
                    setTimeout(() => {
                        writeTerminalLine("[Node-Process] Connected to MongoDB Atlas Cloud Clusters.", 'terminal-output');
                        writeTerminalLine("[Node-Process] Server listening on PORT 5000.", 'terminal-output');
                        writeTerminalLine("<strong>SUCCESS: Real-time full stack connection simulated!</strong>", 'terminal-output');
                        
                        // Turn Flow Diagram Server Status Online
                        serverOnline = true;
                        flowDescText.innerHTML = "<strong>MEAN PLATFORM ONLINE:</strong> Server connections resolved. Requests will query database collections in real-time.";
                        
                        // Highlight Flow visualizer nodes
                        flowNodes.forEach(node => {
                            const nt = node.getAttribute('data-node');
                            node.classList.add(`active-${nt}`);
                        });
                    }, 800);
                } else {
                    writeTerminalLine("Usage: node server.js", 'terminal-output');
                }
                break;
            case 'mongo':
                terminalInputMode = 'mongo';
                terminalTitle.innerText = "Simulated Mongo Shell";
                promptSpan.innerText = "testdb>";
                promptSpan.style.color = "var(--mongodb-color)";
                writeTerminalLine("MongoDB Shell v6.0.5 client online. Type 'help' or 'exit'.", 'terminal-output');
                break;
            default:
                writeTerminalLine(`Command not found: ${primaryCmd}. Type 'help' for manual.`, 'terminal-output');
        }
    }

    function handleMongoCommand(cmd) {
        const cleanCmd = cmd.trim();
        const lowerCmd = cleanCmd.toLowerCase();

        if (lowerCmd === 'exit') {
            terminalInputMode = 'standard';
            terminalTitle.innerText = "Sandbox Code Terminal";
            promptSpan.innerText = "$";
            promptSpan.style.color = "var(--angular-color)";
            writeTerminalLine("Exited Mongo shell.", 'terminal-output');
            return;
        }

        if (lowerCmd === 'help') {
            writeTerminalLine("Mongo Shell Helpers:<br>" +
                "- <strong>show dbs</strong> : Lists local collections databases<br>" +
                "- <strong>db.users.find()</strong> : Fetches users list database documents<br>" +
                "- <strong>exit</strong> : Returns back to main terminal prompt CLI", 'terminal-output');
            return;
        }

        if (lowerCmd === 'show dbs') {
            writeTerminalLine("admin    0.000GB<br>config   0.000GB<br>local    0.000GB<br>testdb   0.005GB", 'terminal-output');
        } else if (lowerCmd === 'db.users.find()') {
            writeTerminalLine("[<br>" +
                "  { _id: ObjectId('1a2b'), name: 'Arthi A', role: 'Senior Trainer', academy: 'Adhithi Academy' },<br>" +
                "  { _id: ObjectId('3c4d'), name: 'Student_1', role: 'Developer' }<br>" +
                "]", 'terminal-output');
        } else {
            writeTerminalLine(`Mongo Shell error: command '${cleanCmd}' not supported in sandbox. Try 'db.users.find()'.`, 'terminal-output');
        }
    }

    // 10. Quiz system operations
    window.startQuiz = function() {
        const quizData = syllabusData[activeTech].quiz;
        if (!quizData || quizData.length === 0) return;

        quizActive = true;
        currentQuestionIndex = 0;
        correctAnswersCount = 0;
        selectedOptionIndex = null;

        quizIntro.style.display = 'none';
        certificateContainer.style.display = 'none';
        quizQuestionContainer.style.display = 'block';

        loadQuizQuestion();
    };

    function loadQuizQuestion() {
        const questions = syllabusData[activeTech].quiz;
        const qData = questions[currentQuestionIndex];

        selectedOptionIndex = null;
        btnNext.innerText = "CHECK ANSWER";
        btnNext.disabled = true;
        btnNext.style.opacity = '0.5';
        quizFeedback.style.display = 'none';

        document.getElementById('quiz-progress-text').innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        quizQuestion.innerText = qData.q;
        quizOptions.innerHTML = '';

        qData.options.forEach((opt, idx) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'quiz-option';
            optDiv.innerHTML = `
                <div class="quiz-radio"></div>
                <div>${opt}</div>
            `;
            optDiv.addEventListener('click', () => selectQuizOption(idx));
            quizOptions.appendChild(optDiv);
        });
    }

    function selectQuizOption(idx) {
        if (quizFeedback.style.display === 'block') return; // Answer checked already

        selectedOptionIndex = idx;
        const options = quizOptions.querySelectorAll('.quiz-option');
        options.forEach((opt, index) => {
            if (index === idx) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });

        btnNext.disabled = false;
        btnNext.style.opacity = '1';
    }

    btnNext.addEventListener('click', () => {
        const questions = syllabusData[activeTech].quiz;
        const qData = questions[currentQuestionIndex];

        // Step 1: Check answer
        if (quizFeedback.style.display === 'none') {
            const isCorrect = (selectedOptionIndex === qData.correct);
            
            if (isCorrect) {
                correctAnswersCount++;
                quizFeedback.className = 'quiz-feedback success';
                quizFeedback.innerHTML = `<strong>Correct!</strong> ${qData.explain}`;
            } else {
                quizFeedback.className = 'quiz-feedback error';
                quizFeedback.innerHTML = `<strong>Incorrect.</strong> ${qData.explain}`;
            }
            quizFeedback.style.display = 'block';
            
            // Toggle highlight options (show green on correct, red on wrong selection)
            const options = quizOptions.querySelectorAll('.quiz-option');
            options.forEach((opt, idx) => {
                if (idx === qData.correct) {
                    opt.style.borderColor = '#10b981';
                    opt.style.background = 'rgba(16, 185, 129, 0.05)';
                } else if (idx === selectedOptionIndex) {
                    opt.style.borderColor = '#ef4444';
                    opt.style.background = 'rgba(239, 68, 68, 0.05)';
                }
            });

            if (currentQuestionIndex === questions.length - 1) {
                btnNext.innerText = "VIEW RESULTS";
            } else {
                btnNext.innerText = "NEXT QUESTION";
            }
        } 
        // Step 2: Proceed or complete
        else {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                loadQuizQuestion();
            } else {
                finishQuiz();
            }
        }
    });

    function finishQuiz() {
        quizQuestionContainer.style.display = 'none';
        const questions = syllabusData[activeTech].quiz;

        if (correctAnswersCount === questions.length) {
            // Full marks -> Display certificate generation form
            document.getElementById('student-name-input').value = '';
            document.getElementById('cert-name-input-container').style.display = 'block';
            document.getElementById('cert-display-area').style.display = 'none';
            
            certCourseName.innerText = syllabusData[activeTech].title + " Course Certification";
            
            // Random Certificate ID
            const randomId = 'MEAN-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            certUid.innerText = `ID: ${randomId}`;
            
            certificateContainer.style.display = 'block';
        } else {
            // Display results details
            quizIntro.style.display = 'block';
            quizTitle.innerText = "Quiz Results";
            quizIntro.querySelector('p').innerHTML = `You scored <strong>${correctAnswersCount} / ${questions.length}</strong>.<br>` +
                (correctAnswersCount >= questions.length - 1 ? "Great job! Try again to score 100% and unlock your MEAN course certificate badge." : "Keep studying the syllabus details and retake the quiz to earn your credentials.");
            
            const actionBtn = quizIntro.querySelector('.btn-glow');
            actionBtn.innerText = "RETAKE QUIZ";
            quizActive = false;
        }
    }

    window.generateCertificateWithName = function() {
        const nameInput = document.getElementById('student-name-input');
        const studentName = nameInput.value.trim() || 'Adhithi Academy Student';
        
        document.getElementById('cert-student-name').innerText = studentName;
        document.getElementById('cert-name-input-container').style.display = 'none';
        document.getElementById('cert-display-area').style.display = 'block';
    };

    window.resetQuiz = function() {
        quizIntro.style.display = 'block';
        quizTitle.innerText = `Take ${syllabusData[activeTech].title} Quiz`;
        quizIntro.querySelector('p').innerText = "Test your skills on this technology to unlock your learning validation credentials.";
        
        const actionBtn = quizIntro.querySelector('.btn-glow');
        actionBtn.innerText = "START QUIZ";
        
        quizQuestionContainer.style.display = 'none';
        certificateContainer.style.display = 'none';
        
        document.getElementById('student-name-input').value = '';
        document.getElementById('cert-name-input-container').style.display = 'block';
        document.getElementById('cert-display-area').style.display = 'none';
        
        quizActive = false;
    };


    // 11. Project walkthrough steps mapping selection
    function renderProjectSteps() {
        projectStepsList.innerHTML = '';
        
        projectSteps.forEach((step, idx) => {
            const stepBtn = document.createElement('div');
            stepBtn.className = `project-step ${idx === 0 ? 'active' : ''}`;
            stepBtn.setAttribute('data-step', idx);

            stepBtn.innerHTML = `
                <div class="project-step-num">${step.num}</div>
                <div class="project-step-title">${step.title}</div>
            `;

            stepBtn.addEventListener('click', () => {
                // Deactivate others
                document.querySelectorAll('.project-step').forEach(btn => btn.classList.remove('active'));
                stepBtn.classList.add('active');

                // Render detail code blocks
                loadProjectStepDetail(idx);
            });

            projectStepsList.appendChild(stepBtn);
        });

        // Initialize display with step 0
        loadProjectStepDetail(0);
    }

    function loadProjectStepDetail(idx) {
        const step = projectSteps[idx];
        projectTitle.innerText = step.title;
        projectDesc.innerText = step.details;
        projectCode.innerHTML = formatCodeHighlight(step.code, 'javascript');
    }

    // Interactive copy code button
    window.copyCodeFromDrawer = function() {
        const codeElement = document.getElementById('drawer-code');
        const textToCopy = codeElement.innerText;
        navigator.clipboard.writeText(textToCopy).then(() => {
            const copyBtn = document.querySelector('.btn-copy');
            const originalVal = copyBtn.innerHTML;
            copyBtn.innerHTML = 'COPIED!';
            setTimeout(() => {
                copyBtn.innerHTML = originalVal;
            }, 1500);
        }).catch(err => {
            console.error('Clipboard copy failed: ', err);
        });
    };
});
