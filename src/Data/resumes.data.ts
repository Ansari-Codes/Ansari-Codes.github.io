export interface Resume {
    id: string
    role: string
    fileName: string
    blurb: string
    html: string
}

// Resume bodies mirror the PDF sources in the resumes workspace;
// the print stylesheet in PageResume.vue renders them as a 1-page A4 PDF.
export const resumes: Resume[] = [
    {
        id: "python-ai",
        role: "Python & AI Intern",
        fileName: "Abu-Bakar-Ansari-Python-AI-Intern",
        blurb: "FastAPI/Flask APIs, AI integrations, automation pipelines \u2014 for Python and AI intern roles.",
        html: `<h1>Muhammad Abu Bakar Siddique Ansari</h1>
<p class="role">Python &amp; AI Intern</p>
<p class="contact">Haroonabad, Pakistan (Open to Remote) | +92 336 0044774 | ansaricodes@gmail.com<br>GitHub: github.com/Ansari-Codes | Portfolio: ansari-codes.github.io</p>

<section>
<h2>Professional Summary</h2>
<p>Python developer who builds small services and scripts for real use: FastAPI and Flask APIs, AI model API integrations, data cleaning and JSON processing, and automation pipelines. Completed a 6-month full-stack internship at NBT Hub with code reviews and Git workflows, taught Python to 8 students, and has shipped live backends and AI tools. Reads documentation and learns new tools as needed.</p>
</section>

<section>
<h2>Technical Skills</h2>
<p><b>Python:</b> OOP, scripting, data cleaning and processing, JSON data handling, automation pipelines (pyautogui and similar libraries)</p>
<p><b>APIs &amp; AI:</b> FastAPI (async, SQLModel, data validation), Flask, REST APIs, AI model APIs, LangChain (basic), local LLMs</p>
<p><b>Databases:</b> SQL, PostgreSQL, MySQL, SQLite, Supabase (design, querying and management)</p>
<p><b>Tools &amp; Workflow:</b> Git, GitHub, Linux command line (basic), VS Code, debugging, testing, code reviews; also JavaScript, Vue.js, HTML/CSS</p>
</section>

<section>
<h2>Experience</h2>
<div class="job">
<p class="jobhead">Full-Stack Development Intern - NBT Hub <span>| September 2024 - February 2025</span></p>
<ul>
<li>Assisted in the development, testing and maintenance of web applications using Laravel with Vue.js, mostly paired with Inertia.js.</li>
<li>Built new features, fixed bugs under senior review, and took part in collaborative Git/GitHub workflows and code reviews.</li>
</ul>
</div>
<div class="job">
<p class="jobhead">Python Programming Instructor - Self-Employed <span>| 2023 (3 months)</span></p>
<ul>
<li>Designed and delivered a 3-month Python course on syntax, concepts and problem-solving, taught in person to 6 students.</li>
<li>Also taught 2 students at SM Technologies, a local training center; built practical exercises and mentored students through debugging.</li>
</ul>
</div>
</section>

<section>
<h2>Projects</h2>
<p class="proj">PAWM (Personal WorkBook LM) - AI Notebook <span>| github.com/Ansari-Codes/personal-workbook-lm</span></p>
<p>Local-first AI notebook and workspace in FastAPI, Vue 3 and TypeScript, with multi-provider AI API support (BYOK), local LLMs and pluggable Python tool execution.</p>
<p class="proj">QOD (Qwen on Desktop) - Offline AI Assistant <span>| github.com/Ansari-Codes/offline-assistant</span></p>
<p>Desktop-style AI assistant in Python and NiceGUI, running local Qwen models offline without external API latency or cloud dependencies.</p>
<p class="proj">KutLync - Full-Stack URL Shortener <span>| ansari-codes.github.io/kutlync</span></p>
<p>Structured FastAPI backend with SQLite persistence and REST API communication, deployed live with a responsive frontend.</p>
<p class="proj">ProgressivePy - Open-Source Python Library <span>| github.com/Ansari-Codes/progressive_py</span></p>
<p>Python library published on PyPI with customizable progress bars and animated spinners for terminal and Jupyter, including nested and parallel task tracking.</p>
</section>

<section>
<h2>Education &amp; Certificates</h2>
<p><b>Intermediate in Computer Science (ICS), 2nd Year (In Progress)</b> - Govt. Rizvia Islamia Graduate College</p>
<p><b>CS50x: Introduction to Computer Science</b> - Harvard University, 2026 (<a href="https://cs50.harvard.edu/certificates/a8d99f6f-8336-4512-abf2-3a4d941378c0">verified certificate</a>)</p>
<p><b>Introduction to FastAPI and Backend Development Fundamentals</b> - Packt via Coursera, Dec 2026 (<a href="https://www.coursera.org/account/accomplishments/verify/C3TST6XEP6CT">verified certificate</a>, ID: C3TST6XEP6CT)</p>
</section>

<section>
<p class="footer"><b>Availability:</b> Part-time, Remote only. Uses AI tools alongside practical programming skills, reviewing and adapting all generated output.</p>
</section>`,
    },
    {
        id: "ai-automation",
        role: "AI Automation Intern",
        fileName: "Abu-Bakar-Ansari-AI-Automation-Intern",
        blurb: "n8n workflows, Python automation, AI model APIs \u2014 for AI automation intern roles.",
        html: `<h1>Muhammad Abu Bakar Siddique Ansari</h1>
<p class="role">AI Automation Intern</p>
<p class="contact">Haroonabad, Pakistan (Open to Remote) | +92 336 0044774 | ansaricodes@gmail.com<br>GitHub: github.com/Ansari-Codes | Portfolio: ansari-codes.github.io</p>

<section>
<h2>Professional Summary</h2>
<p>Developer who automates repetitive work with Python scripts, APIs and AI tools: data pipelines, AI model API integrations, and chatbots tested with real data. Completed a 6-month internship at NBT Hub with senior code reviews and taught Python to 8 students. Hands-on n8n experience building workflows, backed by fluency in the pieces underneath it - APIs, JSON, integrations and prompt writing - and grows fast with senior review.</p>
</section>

<section>
<h2>Technical Skills</h2>
<p><b>Automation &amp; AI:</b> n8n workflows (hands-on, growing fast), Python automation pipelines (pyautogui), AI model APIs, prompt writing and checking AI answers, LangChain (basic), chatbots</p>
<p><b>APIs &amp; Data:</b> REST APIs, JSON handling, async FastAPI (SQLModel, data validation), Flask, connecting services and tools, spreadsheet data workflows</p>
<p><b>Databases:</b> SQL, PostgreSQL, MySQL, SQLite, Supabase</p>
<p><b>Tools &amp; Workflow:</b> Git, GitHub, Linux command line (basic), VS Code, testing automations, documentation; also JavaScript, Vue.js, HTML/CSS</p>
</section>

<section>
<h2>Experience</h2>
<div class="job">
<p class="jobhead">Full-Stack Development Intern - NBT Hub <span>| September 2024 - February 2025</span></p>
<ul>
<li>Development, testing and maintenance of web applications (Laravel, Vue.js, Inertia.js); features and bug fixes under senior review, Git/GitHub workflows.</li>
</ul>
</div>
<div class="job">
<p class="jobhead">Python Programming Instructor - Self-Employed <span>| 2023 (3 months)</span></p>
<ul>
<li>Designed and delivered a 3-month Python course in person to 6 students, plus 2 students at SM Technologies; practical exercises and debugging mentoring.</li>
</ul>
</div>
</section>

<section>
<h2>Projects</h2>
<p class="proj">PAWM (Personal WorkBook LM) - AI Notebook <span>| github.com/Ansari-Codes/personal-workbook-lm</span></p>
<p>Local-first AI notebook in FastAPI and Vue 3, connecting multiple AI providers (BYOK) and local LLMs, with pluggable Python tool execution.</p>
<p class="proj">QOD (Qwen on Desktop) - Offline AI Assistant <span>| github.com/Ansari-Codes/offline-assistant</span></p>
<p>Desktop-style AI chatbot/assistant in Python and NiceGUI, running local Qwen models offline; tested prompts and answers for quality without cloud dependencies.</p>
<p class="proj">KutLync - Full-Stack URL Shortener <span>| ansari-codes.github.io/kutlync</span></p>
<p>Live URL shortener service: structured FastAPI backend, SQLite persistence and REST API communication between frontend and backend, deployed and maintained online.</p>
<p class="proj">ProgressivePy - Open-Source Python Library <span>| github.com/Ansari-Codes/progressive_py</span></p>
<p>Python library published on PyPI with customizable progress bars and animated spinners for terminal and Jupyter, including nested and parallel task tracking.</p>
</section>

<section>
<h2>Education &amp; Certificates</h2>
<p><b>Intermediate in Computer Science (ICS), 2nd Year (In Progress)</b> - Govt. Rizvia Islamia Graduate College</p>
<p><b>CS50x: Introduction to Computer Science</b> - Harvard University, 2026 (<a href="https://cs50.harvard.edu/certificates/a8d99f6f-8336-4512-abf2-3a4d941378c0">verified certificate</a>)</p>
<p><b>Introduction to FastAPI and Backend Development Fundamentals</b> - Packt via Coursera, Dec 2026 (<a href="https://www.coursera.org/account/accomplishments/verify/C3TST6XEP6CT">verified certificate</a>, ID: C3TST6XEP6CT)</p>
</section>

<section>
<p class="footer"><b>Availability:</b> Part-time, Remote only. Uses AI tools alongside practical programming skills, reviewing and adapting all generated output.</p>
</section>`,
    },
    {
        id: "web-designing",
        role: "Web Designing Intern",
        fileName: "Abu-Bakar-Ansari-Web-Designing-Intern",
        blurb: "Responsive websites with Vue.js and Tailwind CSS \u2014 for web designing intern roles.",
        html: `<h1>Muhammad Abu Bakar Siddique Ansari</h1>
<p class="role">Web Designing Intern</p>
<p class="contact">Haroonabad, Pakistan (Open to Remote) | +92 336 0044774 | ansaricodes@gmail.com<br>GitHub: github.com/Ansari-Codes | Portfolio: ansari-codes.github.io</p>

<section>
<h2>Professional Summary</h2>
<p>Web developer who designs, builds and ships complete websites. Strong in HTML and CSS in detail, with responsive layouts that look right on phones, tablets and laptops. Completed a 6-month full-stack internship at NBT Hub building real interfaces with Vue.js and Tailwind CSS, and has deployed several live websites end to end, from layout to going live. Some hands-on Figma experience and basic WordPress exposure, with a track record of learning new tools fast. Neat layouts, clean spacing and attention to detail in every page.</p>
</section>

<section>
<h2>Technical Skills</h2>
<p><b>Web Design &amp; Frontend:</b> HTML5, CSS3, Responsive Web Design, JavaScript, TypeScript (basic), Vue.js, Tailwind CSS</p>
<p><b>Design Tools:</b> Figma (basic - layouts and turning designs into web pages), Browser DevTools</p>
<p><b>CMS &amp; Site Builders:</b> WordPress (basic, fast learner), modern site builders</p>
<p><b>Tools &amp; Deployment:</b> VS Code, Git, GitHub, Vite, GitHub Pages, Render - taking websites live</p>
<p><b>Also Skilled In:</b> Python, FastAPI (certified, Packt/Coursera), SQL databases (PostgreSQL, SQLite)</p>
</section>

<section>
<h2>Experience</h2>
<div class="job">
<p class="jobhead">Full-Stack Development Intern - NBT Hub <span>| September 2024 - February 2025</span></p>
<ul>
<li>Built and styled responsive web interfaces with Vue.js and Tailwind CSS, mostly paired with Inertia.js, plus Pinia for state management.</li>
<li>Worked on real project pages under team supervision - layouts, content updates, debugging and feature improvements.</li>
<li>Practised collaborative Git/GitHub workflows and real-world project structure.</li>
</ul>
</div>
</section>

<section>
<h2>Projects</h2>
<p class="proj">Personal Portfolio Website <span>| ansari-codes.github.io</span></p>
<p>Designed and built own portfolio site showcasing 18 projects, with a clean responsive layout that adapts across phone, tablet and desktop.</p>
<p class="proj">HSK Plus - Interactive Mandarin Learning Platform <span>| desihop.net/hskplus</span></p>
<p>Interactive learning website for structured Mandarin progression, designed and built with Vue.js and TypeScript, live on a custom domain.</p>
<p class="proj">DotMuted - Social Conversation Web App <span>| ansari-codes.github.io/social-app</span></p>
<p>Responsive social web app with interactive feeds and smooth state management, built with Vue / TypeScript, Pinia and Supabase.</p>
<p class="proj">KutLync - URL Shortener Web App <span>| ansari-codes.github.io/kutlync</span></p>
<p>Clean, simple product interface for a full-stack URL shortener (Vue 3 / TypeScript frontend, FastAPI backend), deployed live on GitHub Pages and Render.</p>
</section>

<section>
<h2>Education &amp; Certificates</h2>
<p><b>Intermediate in Computer Science (ICS), 2nd Year (In Progress)</b> - Govt. Rizvia Islamia Graduate College</p>
<p><b>CS50x: Introduction to Computer Science</b> - Harvard University, 2026 (<a href="https://cs50.harvard.edu/certificates/a8d99f6f-8336-4512-abf2-3a4d941378c0">verified certificate</a>)</p>
<p><b>Introduction to FastAPI and Backend Development Fundamentals</b> - Packt via Coursera, Dec 2026 (<a href="https://www.coursera.org/account/accomplishments/verify/C3TST6XEP6CT">verified certificate</a>)</p>
</section>

<section>
<p class="footer"><b>Availability:</b> Part-time, Remote only. Based in Haroonabad, Pakistan. Uses AI tools alongside practical programming skills, reviewing and adapting all generated output.</p>
</section>`,
    },
]
