// Interactive Terminal
(function () {
    const output = document.getElementById('terminal-output');
    const input = document.getElementById('terminal-input');
    if (!output || !input) return;

    const history = [];
    let historyIndex = -1;

    // Project data for terminal
    const projects = [
        'MCP-Kali-Server', 'Burp Suite Automation API', 'Bug Bounty Hunting',
        'Flash MMO Protocol RE', 'Game Asset RE Toolkit', 'Full-Stack Merchant System',
        'Yonkers Car Wash', 'Wholesome Habits', 'HackTheBox Labs', 'CodePath Blue Team',
        'Gesture-Based Fruit Ninja', 'Point Cloud Hand Destruction'
    ];

    const commands = {
        help: () => [
            '<span class="terminal-output-text">Available commands:</span>',
            '',
            '  <span class="cmd-highlight">about</span>        who I am',
            '  <span class="cmd-highlight">skills</span>       technical skills',
            '  <span class="cmd-highlight">work</span>         selected projects',
            '  <span class="cmd-highlight">findings</span>     bug bounty findings',
            '  <span class="cmd-highlight">experience</span>   work history',
            '  <span class="cmd-highlight">education</span>    academic background',
            '  <span class="cmd-highlight">certs</span>        certifications',
            '  <span class="cmd-highlight">contact</span>      get in touch',
            '  <span class="cmd-highlight">resume</span>       download my resume',
            '  <span class="cmd-highlight">clear</span>        clear terminal',
            '  <span class="cmd-highlight">whoami</span>       who are you?',
            '  <span class="cmd-highlight">ls</span>           list sections',
            '  <span class="cmd-highlight">cd &lt;section&gt;</span> navigate to section',
        ],

        about: () => [
            '<span class="terminal-success">Hamzeh Emreish</span>',
            '',
            'Security Researcher & Full-Stack Developer based in New York.',
            'CompTIA Security+ certified. CS graduate of CUNY Lehman College.',
            '',
            'I build secure systems, hunt vulnerabilities, and contribute',
            'to open-source security tools. Currently active on HackerOne',
            'and Bugcrowd with triaged findings across multiple programs.',
        ],

        skills: () => [
            '<span class="terminal-success">Technical Skills</span>',
            '',
            '  <span class="cmd-highlight">[Offensive]</span>  Burp Suite, Metasploit, SQLMap, Hydra, Nikto',
            '  <span class="cmd-highlight">[Recon]</span>      subfinder, httpx, nuclei, gobuster, shodan',
            '  <span class="cmd-highlight">[Defense]</span>    Splunk, SNORT, Auditd, NGINX/Amplify',
            '  <span class="cmd-highlight">[Code]</span>       Python, JavaScript, Bash, Java, React',
            '  <span class="cmd-highlight">[RE]</span>         Ghidra, Cheat Engine, Protocol Analysis',
            '  <span class="cmd-highlight">[Infra]</span>      Docker, Proxmox, VMware, Hyper-V',
            '  <span class="cmd-highlight">[Web]</span>        React, Node.js, Express, PostgreSQL',
        ],

        projects: () => {
            const lines = ['<span class="terminal-success">Projects</span>', ''];
            projects.forEach((name, i) => {
                lines.push(`  <span class="cmd-highlight">[${i}]</span> ${name}`);
            });
            lines.push('', 'Type <span class="cmd-highlight">project &lt;number&gt;</span> for details.');
            return lines;
        },

        work: () => commands.projects(),

        findings: () => [
            '<span class="terminal-success">Findings</span>',
            '',
            '  Parser allowlist bypass in the SQL expression engine (Intigriti)',
            '  Email injection in a Frappe-based contact form (HackerOne)',
            '  SSRF in a GenAI Knowledge Base web crawler (Intigriti)',
            '  Admin user enumeration via Cognito ForgotPassword (HackerOne)',
            '  OAuth token exposure on the public authorize page (Bugcrowd)',
            '  Hardcoded production API credentials in a public JS config (Bugcrowd)',
            '  Unauthenticated mail relay (HackerOne)',
            '',
            'Type <span class="cmd-highlight">cd findings</span> for the details.',
        ],

        experience: () => [
            '<span class="terminal-success">Experience</span>',
            '',
            '  <span class="cmd-highlight">Equinox</span>           Front Desk and Manager on Duty (2023 to Present)',
            '  <span class="cmd-highlight">Yonkers Car Wash</span>  Family Business (2025 to Present)',
            '  <span class="cmd-highlight">Central Deli</span>      Co-owner (2023 to 2025)',
            '  <span class="cmd-highlight">Bug Bounty</span>        HackerOne / Bugcrowd / Intigriti (2024 to Present)',
            '',
            'Type <span class="cmd-highlight">cd experience</span> to scroll there.',
        ],

        education: () => [
            '<span class="terminal-success">Education</span>',
            '',
            '  <span class="cmd-highlight">CUNY Lehman College</span>',
            '  B.S. Computer Science | GPA: 3.4 | May 2026',
            '',
            '  <span class="cmd-highlight">Self-Directed Cybersecurity</span>',
            '  CTFs, HackTheBox, bug bounties, PortSwigger Academy (2022 to Present)',
        ],

        certs: () => [
            '<span class="terminal-success">Certifications</span>',
            '',
            '  ✓ Anthropic Cyber Verification Program, May 2026',
            '  ✓ CompTIA Security+ SY0-701, July 2024',
            '  ✓ Google Cybersecurity Certificate, August 2024',
            '  ✓ CodePath Intermediate Cyber & Python, October 2024',
        ],

        contact: () => [
            '<span class="terminal-success">Contact</span>',
            '',
            '  <span class="cmd-highlight">LinkedIn</span>  <a href="https://www.linkedin.com/in/hamzeh-emreish" target="_blank" class="terminal-link">linkedin.com/in/hamzeh-emreish</a>',
            '  <span class="cmd-highlight">GitHub</span>    <a href="https://github.com/sh4faq" target="_blank" class="terminal-link">github.com/sh4faq</a>',
        ],

        resume: () => {
            const link = document.createElement('a');
            link.href = 'Hamzeh_Emreish_Resume.pdf';
            link.download = 'Hamzeh_Emreish_Resume.pdf';
            link.click();
            return ['<span class="terminal-success">Downloading resume...</span>'];
        },

        clear: () => {
            output.innerHTML = '';
            return [];
        },

        whoami: () => ['<span class="terminal-output-text">visitor, but feel free to explore.</span>'],

        ls: () => [
            '<span class="terminal-output-text">drwxr-xr-x  work/</span>',
            '<span class="terminal-output-text">drwxr-xr-x  findings/</span>',
            '<span class="terminal-output-text">drwxr-xr-x  experience/</span>',
            '<span class="terminal-output-text">drwxr-xr-x  education/</span>',
            '<span class="terminal-output-text">drwxr-xr-x  about/</span>',
            '<span class="terminal-output-text">drwxr-xr-x  reach/</span>',
        ],

        exit: () => ['<span class="terminal-output-text">Nice try. There is no escape.</span>'],
    };

    // Project details for "project <n>"
    const projectDetails = [
        { title: 'MCP-Kali-Server', desc: 'AI-powered pentesting framework. Added 12 recon tools, SSH sessions, reverse shells. PR #5 merged.', tech: 'Python, Flask, Docker, Git' },
        { title: 'Burp Suite Automation API', desc: 'REST API extension for Burp Suite. Automates scans and enables AI tool integration.', tech: 'Python, Jython, Burp Suite, Flask' },
        { title: 'Bug Bounty Hunting', desc: 'Active on HackerOne & Bugcrowd. Reported findings: mail relay (Medium), hardcoded API creds (High), user enumeration (High).', tech: 'Burp Suite, Recon tools' },
        { title: 'Flash MMO Protocol RE', desc: 'Reverse-engineered SmartFoxServer protocol, decompiled SWF/DLLs, found client-side anti-cheat bypass.', tech: 'Wireshark, Ghidra, Cheat Engine, JPEXS' },
        { title: 'Game Asset RE Toolkit', desc: 'Reverse-engineered VXL/HVA/MIX formats for Red Alert 2 modding. Built Blender exporter addon.', tech: 'Python, Blender API, Hex Editing' },
        { title: 'Full-Stack Merchant System', desc: 'PERN stack CRUD app with search, sort, dark mode. Deployed on Vercel + Railway.', tech: 'React, Node.js, Express, PostgreSQL' },
        { title: 'Yonkers Car Wash', desc: 'Full website & CRM. VIP signup wizard, membership management, Netlify Forms, remote monitoring.', tech: 'HTML/CSS/JS, Netlify, Responsive Design' },
        { title: 'Wholesome Habits', desc: 'Nutrition consulting site. Glassmorphism UI, 3D tilt effects, booking flows.', tech: 'React, JavaScript ES6+, CSS3' },
        { title: 'HackTheBox Labs', desc: 'Completed numerous labs focused on ethical hacking and bug bounty methodologies.', tech: 'Pentesting, CTF, Linux' },
        { title: 'CodePath Blue Team', desc: 'Infrastructure hardening: NGINX rate-limiting, SNORT IDS, Auditd, Splunk log analysis.', tech: 'NGINX, SNORT, Splunk, Wireshark' },
        { title: 'Gesture-Based Fruit Ninja', desc: 'A Fruit Ninja clone played with real fingers over a webcam. MediaPipe tracks the fingertips and face tracking adds 3D parallax.', tech: 'JavaScript, Three.js, MediaPipe, Canvas2D' },
        { title: 'Point Cloud Hand Destruction', desc: 'A TouchDesigner point cloud you break apart with your hands. MediaPipe tracks the wrist, and the form comes back together when you pull away.', tech: 'TouchDesigner, MediaPipe, GLSL' },
    ];

    function handleCommand(cmd) {
        const trimmed = cmd.trim().toLowerCase();
        const parts = trimmed.split(/\s+/);
        const base = parts[0];

        // Echo the command
        addLine(`<span class="terminal-prompt-text">visitor@hamzeh.hack:~$</span> <span class="terminal-cmd-text">${escapeHtml(cmd)}</span>`);

        if (!base) return;

        // cd <section>
        if (base === 'cd' && parts[1]) {
            const sectionMap = {
                work: 'work', projects: 'work',
                findings: 'findings', bugs: 'findings',
                experience: 'experience',
                education: 'education', credentials: 'education',
                about: 'about',
                reach: 'reach', contact: 'reach',
                home: 'top', top: 'top',
            };
            const target = sectionMap[parts[1]];
            if (target) {
                const el = document.getElementById(target);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                addLine(`<span class="terminal-success">Navigating to ${parts[1]}...</span>`);
            } else {
                addLine(`<span class="terminal-error">cd: no such directory: ${escapeHtml(parts[1])}</span>`);
            }
            return;
        }

        // sudo hire hamzeh
        if (trimmed === 'sudo hire hamzeh') {
            addLine('<span class="terminal-success">Permission granted. Sending offer letter... 📨</span>');
            return;
        }

        // project <n>
        if (base === 'project' && parts[1] !== undefined) {
            const idx = parseInt(parts[1], 10);
            if (idx >= 0 && idx < projectDetails.length) {
                const p = projectDetails[idx];
                const lines = [
                    `<span class="terminal-success">${p.title}</span>`,
                    '',
                    `  ${p.desc}`,
                    '',
                    `  <span class="cmd-highlight">Tech:</span> ${p.tech}`,
                ];
                lines.forEach((l) => addLine(l));
            } else {
                addLine(`<span class="terminal-error">project: index out of range (0-${projectDetails.length - 1})</span>`);
            }
            return;
        }

        // Known commands
        if (commands[base]) {
            const result = commands[base]();
            result.forEach((line) => addLine(line));
            return;
        }

        // Unknown
        addLine(`<span class="terminal-error">command not found: ${escapeHtml(base)}. Type 'help' for available commands.</span>`);
    }

    function addLine(html) {
        const div = document.createElement('div');
        div.className = 'terminal-line';
        div.innerHTML = html;
        output.appendChild(div);
        output.scrollTop = output.scrollHeight;
    }

    function escapeHtml(str) {
        const d = document.createElement('div');
        d.textContent = str;
        return d.innerHTML;
    }

    // Input handling
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = input.value;
            if (cmd.trim()) {
                history.push(cmd);
                historyIndex = history.length;
            }
            handleCommand(cmd);
            input.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                input.value = history[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                historyIndex++;
                input.value = history[historyIndex];
            } else {
                historyIndex = history.length;
                input.value = '';
            }
        }
    });

    // Click anywhere inside the terminal frame focuses the input
    const frame = document.querySelector('.terminal-frame');
    if (frame) {
        frame.addEventListener('click', (e) => {
            // Don't steal focus from the close button
            if (e.target.closest('.terminal-close')) return;
            input.focus();
        });
    }
})();
