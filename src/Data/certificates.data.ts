export interface CertificateMilestone {
    title: string
    description?: string
}

export interface CertificateSections {
    about: string
    whatILearned: string
    skillsGained: string
    howIUseIt: string
}

export interface Certificate {
    id: string
    title: string
    issuer: string
    platform?: string
    date: string
    credentialId?: string
    verifyUrl: string
    image: string
    imageAlt: string
    description: string
    skills: string[]
    sections: CertificateSections
    milestones: CertificateMilestone[]
}

export const certificates: Certificate[] = [
    {
        id: 'fastapi-backend-fundamentals',
        title: 'Introduction to FastAPI and Backend Development Fundamentals',
        issuer: 'Packt',
        platform: 'Coursera',
        date: 'December 2026',
        credentialId: 'C3TST6XEP6CT',
        verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/C3TST6XEP6CT',
        image: new URL('../assets/certificates/fastapi-certificate.svg', import.meta.url).href,
        imageAlt: 'Packt Coursera certificate for Introduction to FastAPI and Backend Development Fundamentals, awarded to Muhammad Abu Bakar Siddique on 14 December 2026',
        description: 'Building scalable REST APIs with FastAPI — async programming, SQLModel database integration, and robust, validated API design.',
        skills: [
            'FastAPI',
            'REST APIs',
            'Async Programming',
            'SQLModel',
            'ORM',
            'PostgreSQL',
            'SQLite',
            'SQL',
            'Data Validation',
            'Backend Development',
        ],
        sections: {
            about: 'This Packt course on Coursera is a structured introduction to backend development with FastAPI, the modern Python web framework. I took it to put formal, verified foundations under the FastAPI work I was already shipping in projects like PAWM and KutLync — moving from "it works" to understanding why the patterns work, and how to design APIs that stay clean as they grow.',
            whatILearned: 'The course covers building scalable and efficient REST APIs with FastAPI end to end: handling HTTP methods, path and query parameters, and exceptions in a robust API design; integrating databases such as SQLite and PostgreSQL through SQLModel and object-relational mapping; validating request and response data so bad input fails early and clearly; and using async programming to build high-performance backend systems that do not block on I/O.',
            skillsGained: 'FastAPI application structure, RESTful API design, async/await in Python backends, SQLModel and ORM-based database access, PostgreSQL and SQLite integration, SQL fundamentals in an API context, data validation, and the development-environment habits around a backend project. Coursera lists the credential under Databases, API, Database Management, ORM, SQL, PostgreSQL, RESTful API, Data Validation, Python Programming, and Back-End Web Development.',
            howIUseIt: 'These are the exact tools behind my shipped backends: PAWM runs a FastAPI service connecting multiple AI providers, and KutLync pairs a structured FastAPI backend with SQLite persistence. The async and validation patterns from this course are how I now design new endpoints, and SQLModel is my default when a Python service needs a database.',
        },
        milestones: [
            { title: 'REST API design with FastAPI', description: 'HTTP methods, parameters, and exception handling.' },
            { title: 'Database integration', description: 'SQLite and PostgreSQL through SQLModel and ORM patterns.' },
            { title: 'Async backend programming', description: 'Non-blocking endpoints for high-performance services.' },
            { title: 'Certificate issued', description: 'Packt via Coursera, 14 December 2026. Credential ID C3TST6XEP6CT.' },
        ],
    },
    {
        id: 'cs50x',
        title: 'CS50x: Introduction to Computer Science',
        issuer: 'Harvard University',
        date: '2026',
        verifyUrl: 'https://cs50.harvard.edu/certificates/a8d99f6f-8336-4512-abf2-3a4d941378c0',
        image: new URL('../assets/certificates/cs50x-certificate.svg', import.meta.url).href,
        imageAlt: 'Harvard CS50x certificate awarded to Muhammad Abu Bakar Siddique in 2026 for completing ten problem sets and one final project',
        description: "Harvard's introduction to computer science — programming foundations in Scratch, C, and Python, data structures, algorithms, and a first taste of Flask web development.",
        skills: [
            'Computer Science Fundamentals',
            'C',
            'Python',
            'Scratch',
            'Data Structures',
            'Algorithms',
            'Flask',
            'Problem Solving',
        ],
        sections: {
            about: 'CS50x is Harvard University\'s introduction to computer science, taught by David J. Malan. It is the developer\'s foundation course: instead of teaching one framework, it teaches how computing actually works underneath — how programs represent data, how algorithms trade time against memory, and how to think through a problem before writing code. Completing it meant finishing ten problem sets and one final project.',
            whatILearned: 'The course starts with Scratch for the core ideas of programming — functions, conditionals, loops, and variables — then moves to C, where memory, pointers, and data representation stop being abstractions. From there it builds into data structures (arrays, linked lists, hash tables, trees) and algorithms (searching, sorting, and their efficiency), before switching to Python and finishing with Flask for web development. Each problem set forced the theory into working code.',
            skillsGained: 'Programming fundamentals that transfer to every language, C and low-level memory understanding, Python, data structures and algorithm analysis, systematic debugging, and the basics of building web applications with Flask. More than any single topic, CS50x built the habit of breaking a hard problem into smaller, testable pieces.',
            howIUseIt: 'Everything since stands on this foundation: the Python services, the language experiments like ManimScript and PJX, and the data-structure thinking behind tools like ProgressivePy. When I learn a new framework now — FastAPI included — CS50x is why the concepts underneath feel familiar instead of magical.',
        },
        milestones: [
            { title: 'Scratch and programming basics', description: 'Functions, conditionals, loops, and variables.' },
            { title: 'C and memory', description: 'Pointers, arrays, and how data is represented.' },
            { title: 'Data structures and algorithms', description: 'Linked lists, hash tables, trees, searching, and sorting.' },
            { title: 'Python and Flask', description: 'Higher-level programming and web development basics.' },
            { title: 'Final project and certificate', description: 'Ten problem sets and one final project, awarded 2026.' },
        ],
    },
]
