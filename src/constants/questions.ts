export const QUESTIONS_SEED = [
    // DIFFICULTY 1: Basics
    { id: "d1_1", difficulty: 1, prompt: "Which language styles web pages?", choices: ["HTML", "CSS", "Python", "SQL"], correctAnswerHash: "CSS" },
    { id: "d1_2", difficulty: 1, prompt: "What does 'M' stand for in MERN?", choices: ["MySQL", "MongoDB", "MariaDB", "Memcached"], correctAnswerHash: "MongoDB" },
    { id: "d1_3", difficulty: 1, prompt: "Which tag is used for the largest heading?", choices: ["<h6>", "<h1>", "<head>", "<header>"], correctAnswerHash: "<h1>" },
    { id: "d1_4", difficulty: 1, prompt: "Which command initializes a new npm project?", choices: ["npm start", "npm install", "npm init", "npm test"], correctAnswerHash: "npm init" },
    { id: "d1_5", difficulty: 1, prompt: "Which keyword declares a block-scoped variable?", choices: ["var", "let", "const", "Both let and const"], correctAnswerHash: "Both let and const" },

    // DIFFICULTY 2: Fundamental React
    { id: "d2_1", difficulty: 2, prompt: "Purpose of 'key' prop in React lists?", choices: ["Style", "DOM access", "Identify changes", "Set index"], correctAnswerHash: "Identify changes" },
    { id: "d2_2", difficulty: 2, prompt: "Which hook manages state in a functional component?", choices: ["useEffect", "useContext", "useState", "useRef"], correctAnswerHash: "useState" },
    { id: "d2_3", difficulty: 2, prompt: "Which array method returns a new transformed array?", choices: ["forEach", "filter", "map", "reduce"], correctAnswerHash: "map" },
    { id: "d2_4", difficulty: 2, prompt: "What is the default port for a React dev server?", choices: ["8080", "3000", "5000", "80"], correctAnswerHash: "3000" },
    { id: "d2_5", difficulty: 2, prompt: "Which keyword is used for constants in ES6?", choices: ["var", "let", "const", "def"], correctAnswerHash: "const" },

    // DIFFICULTY 3: Intermediate System Design
    { id: "d3_1", difficulty: 3, prompt: "Which is NOT a RESTful API characteristic?", choices: ["Stateless", "Cacheable", "Layered", "Permanent Socket"], correctAnswerHash: "Permanent Socket" },
    { id: "d3_2", difficulty: 3, prompt: "What does SQL stand for?", choices: ["Simple Query Lang", "Structured Query Lang", "Sheet Query Lang", "Style Query Lang"], correctAnswerHash: "Structured Query Lang" },
    { id: "d3_3", difficulty: 3, prompt: "Which HTTP status code represents 'Created'?", choices: ["200", "201", "404", "500"], correctAnswerHash: "201" },
    { id: "d3_4", difficulty: 3, prompt: "What is the primary purpose of Middleware?", choices: ["Data Storage", "Logic between Req/Res", "UI Rendering", "DNS Routing"], correctAnswerHash: "Logic between Req/Res" },
    { id: "d3_5", difficulty: 3, prompt: "Which Git command switches to a different branch?", choices: ["git push", "git commit", "git checkout", "git add"], correctAnswerHash: "git checkout" },

    // DIFFICULTY 4: Architecture
    { id: "d4_1", difficulty: 4, prompt: "In Redis, which data structure is best for leaderboards?", choices: ["String", "Hash", "List", "Sorted Set (ZSET)"], correctAnswerHash: "Sorted Set (ZSET)" },
    { id: "d4_2", difficulty: 4, prompt: "Primary benefit of a SQL Index?", choices: ["Encryption", "Performance", "Storage Reduction", "Backups"], correctAnswerHash: "Performance" },
    { id: "d4_3", difficulty: 4, prompt: "Which principle focuses on avoiding a single point of failure?", choices: ["Redundancy", "Inheritance", "Encapsulation", "Polymorphism"], correctAnswerHash: "Redundancy" },
    { id: "d4_4", difficulty: 4, prompt: "Which HTTP header handles CORS?", choices: ["Authorization", "Content-Type", "Access-Control-Allow-Origin", "User-Agent"], correctAnswerHash: "Access-Control-Allow-Origin" },
    { id: "d4_5", difficulty: 4, prompt: "What is the role of a Reverse Proxy?", choices: ["Code compilation", "Forwarding requests", "Password storage", "Cookie management"], correctAnswerHash: "Forwarding requests" },

    // DIFFICULTY 5: Advanced Logic
    { id: "d5_1", difficulty: 5, prompt: "What is 'Eventual Consistency'?", choices: ["Never consistent", "Consistent over time", "Immediate consistency", "Only on Sundays"], correctAnswerHash: "Consistent over time" },
    { id: "d5_2", difficulty: 5, prompt: "Mitigation for 'Thundering Herd' problem in caching?", choices: ["Cache Busting", "Backoff", "Jitter / Random TTL", "In-memory sessions"], correctAnswerHash: "Jitter / Random TTL" },
    { id: "d5_3", difficulty: 5, prompt: "Main trade-off of Microservices over Monolith?", choices: ["Easier deployment", "Operational simplicity", "Network latency/complexity", "No databases"], correctAnswerHash: "Network latency/complexity" },
    { id: "d5_4", difficulty: 5, prompt: "In CAP theorem, what does 'A' stand for?", choices: ["Atomicity", "Availability", "Authentication", "Aggregation"], correctAnswerHash: "Availability" },
    { id: "d5_5", difficulty: 5, prompt: "Typical use case for a Webhook?", choices: ["UI styling", "Server-to-server notifications", "Form validation", "Browser state"], correctAnswerHash: "Server-to-server notifications" }
];