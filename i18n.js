/* i18n: el español vive en el HTML (default, SEO). Acá está el inglés y los textos de la UI dinámica. */
(() => {
  "use strict";
  const EN = {
    k412: "Puck saves a note in Memos with its tags and confirms what it saved. Sped-up video.",
    k414: "Puck lists the Planka boards and creates a card in the requested column. Sped-up video.",
    k413: "Puck creates a task in Vikunja, lists the pending ones and marks it as completed. Sped-up video.",
    k220: "Screenshots: observability and power",
    k221: "Screenshots: security and network",
    k222: "Screenshots: automation",
    k223: "Screenshots: productivity and cloud",
    k224: "Screenshots: home dashboards",
    k76: "Uptime Kuma panel with the infrastructure, network and media stack monitors",
    k77: "Uptime Kuma (1/3): infrastructure, network and media",
    k225: "Uptime Kuma panel with the observability and productivity monitors",
    k226: "Uptime Kuma (2/3): observability and productivity",
    k227: "Uptime Kuma panel with the security and core monitors",
    k228: "Uptime Kuma (3/3): security and core",
    k160: "Semaphore with the Ansible task templates: update Docker, provision and harden LXC, create LXC via API, deploy monitoring and Portainer agents, and sync Uptime Kuma",
    k161: "Semaphore: Ansible templates for both nodes (provision and harden, monitoring and SIEM agents, Portainer and Uptime Kuma)",
    k229: "Seafile dashboard with the user's file library",
    k230: "Seafile: private file cloud with sync",
    k231: "Memos with Markdown notes organised by tags",
    k232: "Memos: quick Markdown notes with tags",
    k233: "Planka Kanban board for the Homelab and Infrastructure project",
    k234: "Planka: homelab Kanban board",
    k235: "Vikunja with the task overview and the Homelab project",
    k236: "Vikunja: tasks and projects",
    k237: "Stirling-PDF library ready to upload and process documents",
    k238: "Stirling-PDF: PDF editing and OCR without leaving the network",
    k239: "Radicale calendar shown in the Homepage dashboard",
    k240: "Radicale: CalDAV/CardDAV calendars and contacts",
    k241: "AdGuard Home general statistics: DNS queries, blocks and response time",
    k242: "AdGuard Home: last 24 hours statistics",
    k185: "Virtualization and continuity",
    k186: "Networking and access",
    k187: "Security and identity",
    k188: "Observability",
    k189: "IaC and CI/CD",
    k190: "Local AI and operations",
    k191: "Productivity",
    k192: "Media and own apps",
    k64: "Homelab — Proxmox cluster, IaC and SecOps",
    k182: "Proxmox · IaC · SecOps · Observability · AIOps",
    k66: "A two-node Proxmox VE cluster running 20 LXC containers where I practice the infrastructure used in real environments: declarative provisioning, observability, security and AI-assisted operations. I'm not just interested in installing services but in understanding how they're deployed, monitored, protected and recovered. Every service is documented in the repo with its installation, networking, persistence, problems found and possible improvements.",
    k183: "Hardware",
    k184: "By the numbers",
    k193: "3 tiers: NVMe · SSD · HDD",
    k194: "UPS + staggered NUT shutdown",
    k195: "Cluster",
    k195v: "2 nodes · 20 LXC",
    k196: "Monitoring",
    k196v: "46 checks · 24+ targets",
    k197: "SIEM",
    k197v: "Wazuh · 21 agents",
    k198: "Ingress",
    k198v: "26 TLS hosts",
    k199: "Docker",
    k199v: "5 environments · Portainer",
    k200: "Backups",
    k200v: "Nightly incremental PBS",
    k67: "Main node",
    k68: "Secondary node",
    k69: "GPU",
    k70: "Storage",
    k71: "Network and VPN",
    k72: "Power backup",
    k201: "Design decisions",
    k202: "Nextcloud → modular suite",
    k203: "I replaced the monolith with specialised services (<b>Seafile, Radicale, Vikunja, Planka, Memos, Stirling-PDF</b>): less RAM, faster responses and REST APIs that Puck can consume.",
    k204: "AI without shell access",
    k205: "Local models never touch the infrastructure directly: they go through a FastAPI middleware (<b>Puck</b>) and a <b>read-only</b> MCP bridge (<b>Hermes</b>) with audit tokens and typed tools.",
    k206: "IaC from Day 1 to Day 2",
    k207: "A <code>git push</code> to Forgejo triggers a self-hosted runner: <b>OpenTofu</b> creates the VM or LXC with Cloud-Init and scoped RBAC, and <b>Ansible</b> applies hardening and enrols it in Wazuh, Prometheus and Loki.",
    k208: "Defense in depth",
    k209: "Stateful firewall with default <code>drop</code> on MikroTik, per-peer WireGuard rules, <b>NPM + CrowdSec</b> at the edge, <b>Authentik</b> SSO and <b>Wazuh</b> HIDS/FIM across the whole fleet.",
    k210: "Wazuh SIEM dashboard with 20 active agents and the last 24 hours of alerts",
    k211: "Wazuh SIEM: 21 registered agents, HIDS, FIM and configuration assessment",
    k212: "AdGuard Home panel with DNS queries and blocks",
    k213: "AdGuard Home: internal split-DNS and network-level filtering",
    k214: "Homepage: media, productivity and applications sections with live widgets",
    k215: "Homepage: media, productivity and own apps",
    k74: "Architecture diagram of the homelab on Proxmox: LXC containers with GPU passthrough, Docker, Ollama, Authentik, Forgejo, Ansible and services",
    k75: "Architecture: Proxmox orchestrates LXC containers (some with GPU passthrough) that host Docker and the services. Diagram made with Excalidraw.",
    k216: "On the roadmap",
    k217: "k3s: lightweight Kubernetes",
    k218: "ESP32 rack sensors",
    k219: "SSO across the whole stack with Authentik",
    k0: "Skip to content", k1: "About", k2: "Stack", k3: "Projects", k4: "Journey", k5: "Contact",
    k7: "I study the Programming Technical Degree at UTN and learn by building: I run my own <strong>homelab</strong>, a two-node Proxmox cluster with IaC, SIEM and observability, and built <strong>Puck</strong>, a local AI assistant that talks to my infrastructure.",
    k8: "View projects", k9: "Download CV", k10: "Get in touch",
    k11: "self-hosted services", k12: "active monitors and security agents", k13: "commits across repos", k14: "local AI tokens used",
    k16: "About me",
    k17: "I'm a student of the <strong>University Technical Degree in Programming (UTN)</strong> and my profile points to <strong>Linux infrastructure</strong>, <strong>DevOps</strong> culture and <strong>Backend</strong> development.",
    k18: "I run my own homelab where I practice Infrastructure as Code, virtualization and automation of self-hosted services. I document every technical decision, break things on purpose and fix them: it's the fastest way I've found to understand how real systems work.",
    k19: "Before tech I worked in a production plant and in administration (bank transfers, invoicing and cash reconciliation), which gave me discipline, people skills and a lot of care with numbers.",
    k20: "Location", k21: "Buenos Aires, Argentina", k22: "Studies", k23: "TUP · UTN (ongoing, 2nd year)",
    k24: "Looking for", k25: "DevOps · SRE · Backend Trainee/Jr.", k26: "English", k27: "B2: fluent technical reading",
    k28: "Approach", k29: "Self-taught, analytical, proactive",
    k32: "All", k33: "Languages", k34: "Backend & data", k35: "Infrastructure", k36: "Observability", k37: "Local AI", k38: "Learning",
    k40: "Projects", k42: "Repository ↗", k65: "Repository ↗", k85: "Repository ↗",
    k43: "A Python middleware that works as a virtual SRE for my homelab. It unifies telemetry from Proxmox, Docker, Prometheus, Grafana and Loki, plus the media stack status, in a single API that a language model uses as tools. The models run 100% locally and I swap them depending on the task (the main ones: <code>qwen3:14b</code>, <code>qwen3.5:9b</code>, quantized <code>qwen3.8:27b</code>, <code>glm-4.7-flash</code> and <code>deepseek-r1:14b</code>) so my network topology never leaves for third-party services.",
    k44: "🚨 Proactive alerts",
    k45: "A <b>FastAPI</b> endpoint receives Grafana Alertmanager webhooks, pulls the affected service's error logs from <b>Loki</b>, hands them to Ollama and posts a natural-language summary of up to 4 lines to Discord.",
    k46: "🧠 Function Calling",
    k47: "10+ Open WebUI tools give the model live access to the <b>Proxmox API</b>, Docker, Prometheus, Grafana, Loki and Jellyfin: \"how's the server doing?\" returns CPU, RAM and every storage, already tagged <code>[a vigilar]</code> or <code>[CRÍTICO]</code>.",
    k48: "🔧 Troubleshooting",
    k49: "Facing an almost-full disk, Puck doesn't just warn: it proposes the exact <code>bash</code> and LVM commands (<code>lvdisplay</code>, <code>lvextend</code>, <code>resize2fs</code>) to fix it.",
    k50: "💻 Desktop automation",
    k51: "Allowlisted app control, playback and volume on Linux/Wayland (<code>wpctl</code>, <code>pactl</code>, <code>playerctl</code>), music from Navidrome and local voice with Piper TTS.",
    k52: "Puck answering about the Proxmox server status in Open WebUI",
    k53: "Server status query through Open WebUI",
    k54: "Puck proposing LVM commands for an almost-full disk",
    k55: "Incident resolution: almost-full disk",
    k56: "Grafana alerts written by Puck in Discord",
    k57: "Grafana alerts delivered to Discord",
    k58: "Grafana alert rules: CPU, RAM, disks, GPU and M.2",
    k59: "Grafana alert rules",
    k60: "Puck startup message in Discord",
    k61: "Puck boot: monitoring protocols",
    k62: "Model usage metrics in Open WebUI",
    k73: "Services I run",
            k78: "Grafana dashboard with CPU, RAM, temperatures and power supply",
    k79: "Metrics of an LXC: resources and temperatures",
    k80: "CPU and memory usage per container of the monitoring stack",
    k81: "Per-container usage of the monitoring stack",
    k82: "UPS metrics exported with NUT: load, input voltage and battery",
    k83: "UPS monitoring with NUT",
    k84: "Academic projects — TUPaD UTN",
    k86: "Repository that gathers all the practice work and capstone assignments of the program, organized by term. Backend with Object-Oriented Programming and integration with relational and NoSQL databases.",
    k87: "1st term <em>completed</em>", k94: "2nd term <em>completed</em>", k100: "3rd term <em>in progress</em>",
    k88: "Recursion", k89: "Conditionals and control structures", k90: "Functions", k91: "File handling",
    k92: "Math for programming", k93: "Virtualization on a Debian VM",
    k95: "Databases I final project (DDL, DML, triggers, views)", k96: "OOP: encapsulation, inheritance, polymorphism",
    k97: "UML: class diagrams", k98: "Java collections (List, Set, Map)", k99: "Statistical analysis with R",
    k101: "Projects in development",
    k103: "Journey",
    k104: "Aug 2025 — present", k105: "University Technical Degree in Programming", k106: "National Technological University (UTN)",
    k107: "Object-oriented programming, databases, algorithms and version control with Git/GitHub.",
    k108: "Feb 2025 — Sep 2026", k109: "Administrative staff",
    k111: "Bank transfer handling, invoicing, cash handling and cash reconciliation.",
    k113: "Production operator", k115: "Packaging, labeling, sorting and secondary packaging area.",
    k117: "High School Diploma in Natural Sciences", k118: "Apostolado Católico Institute",
    k120: "Contact",
    k121: "Looking for someone who learns fast, documents what they do and isn't afraid of the terminal? Write to me.",
    k124: "Click to copy", k127: "Open profile ↗", k130: "View repositories ↗",
    k131: "Résumé", k132: "Download CV (PDF)", k133: "Updated 2026 · English",
    k134: "Handmade with HTML, CSS and JavaScript · no frameworks",
    k138: "Available for a first job opportunity", k139: "Aspiring", k140: "Portrait of Franco Ghiossi", k152: "🪵 Logs with Loki", k153: "Read-only log queries with LogQL: Puck first discovers which services have logs, then pulls the latest ones. With a single \"check them all\" it ran 12 queries and returned a diagnosis per service.", k154: "🔒 Secure by design", k155: "Every route requires an API key, application allowlist, validated Loki queries, secrets masked in logs, logs treated as untrusted data (prompt-injection defense) and a read-only Proxmox token. Puck watches and reports: it never changes anything on its own.", k156: "Puck architecture diagram: Grafana alerts, Open WebUI tools, Ollama, Loki, Proxmox and desktop control", k157: "Puck architecture: alerts, read-only queries, desktop control and local voice", k158: "Puck diagnosing logs from several services in Open WebUI", k159: "Log diagnosis: 12 Loki queries from a single request",
        k150: "Homelab home dashboard: Proxmox, Portainer, Nginx Proxy Manager, Semaphore and Forgejo with their metrics", k151: "Home dashboard: infrastructure", k143: "Homelab home dashboard: status of Grafana, Uptime Kuma, Prometheus and Authentik", k144: "Home dashboard: observability", k145: "Name", k146: "Your email", k147: "Message", k148: "Send message", k149: "Your message reaches me directly and I will reply by email.", k141: "Homepage: quick-access dashboard for the homelab services", k142: "Homepage dashboard with quick access to the self-hosted services of the homelab",
    k162: "📰 Daily report",
    k163: "An endpoint builds a consolidated report with Proxmox, each disk's SMART health, Watchtower and backups, and posts it to Discord by itself. Every section fails independently: if one source doesn't answer, the rest of the report still goes out.",
    k164: "🗂️ Incident memory",
    k165: "A background process checks the homelab every 5 minutes and stores each incident (alert, container down, high temperature) in <b>SQLite</b> exactly once, with its severity and date, until it's resolved. It also keeps 90 days of metrics.",
    k166: "🐳 Docker, hardware and UPS",
    k167: "Detects containers that are down, <code>unhealthy</code> or restart-looping (in a test it found Watchtower stopped for 5 days) and reads per-chip temperatures and UPS status from Prometheus.",
    k168: "🎬 Media",
    k169: "Checks the status of the media services and reports what was recently added to Jellyfin.",
    k170: "Puck reporting SMART health, temperatures and UPS status",
    k171: "SMART health, temperatures and UPS in a single answer",
    k172: "Puck detecting a stopped Watchtower container among 14 Docker containers",
    k173: "Docker: detects a container stopped for 5 days",
    k174: "Consolidated daily infrastructure report published by Puck in Discord",
    k175: "Daily infrastructure report in Discord",
    k176: "Puck querying its persistent incident memory in Open WebUI",
    k177: "Incident memory: formal log vs. things to watch",
    k178: "Puck auditing the download stack in Open WebUI",
    k179: "Download stack audit",
    k180: "Puck listing what was recently added to Jellyfin",
    k181: "What's new in Jellyfin",
  };
  // Textos revisados o agregados en la última actualización (pisan a los anteriores)
  Object.assign(EN, {
    k400: "What it does", k411: "One question: Puck queries Docker, disks, temperatures, UPS and backups, and builds a diagnosis with what to keep an eye on. Sped-up video.", k401: "Architecture and design decisions", k402: "Services", k403: "Screenshots", k404: "Semesters", k405: "Hardware and numbers",
    k157: "Puck architecture: alerts, read-only queries and integrations",
    k156: "Puck architecture diagram: Grafana alerts, Open WebUI and MCP tools, Ollama, Loki, Proxmox and the integrations",
    k41: "Puck: AI SysAdmin & Infrastructure Middleware",
    k64: "Homelab: Proxmox cluster, IaC and SecOps",
    k84: "Academic projects: TUPaD UTN",
    k43: "A Python middleware that works as a virtual SRE for my homelab. It brings together telemetry from Proxmox, Docker, Prometheus, Grafana and Loki, plus the media stack status, in a single API that a language model uses as tools. Models run 100% locally with Ollama and I swap them depending on the task (the main ones: <code>qwen3:14b</code>, <code>qwen3.5:9b</code>, quantized <code>qwen3.8:27b</code>, <code>glm-4.7-flash</code> and <code>deepseek-r1:14b</code>), so my network topology never reaches third-party services. It can also be used from Hermes Agent through MCP.",
    k44: "Proactive alerts", k46: "Function Calling", k48: "Troubleshooting", k152: "Logs with Loki", k162: "Daily report",
    k164: "Incident memory and push alerts", k166: "Docker, hardware and UPS", k168: "Media", k154: "Security by design",
    k47: "15 Open WebUI tools give the model live access to the <b>Proxmox API</b>, Docker, Prometheus, Grafana, Loki and Jellyfin: \"how's the server doing?\" returns CPU, RAM and every storage, already tagged <code>[a vigilar]</code> or <code>[CRÍTICO]</code>.",
    k165: "A background process checks the homelab every 5 minutes and stores each incident (alert, stopped container, high temperature) in <b>SQLite</b> only once, with its severity and date, until it is resolved. Every new incident sends a push to my phone through self-hosted <b>ntfy</b>; one that stays open does not alert again. It also keeps 90 days of metrics.",
    k300: "Notes, tasks and boards",
    k301: "Three optional routers let the model jot notes in <b>Memos</b>, schedule tasks in <b>Vikunja</b> and build cards with checklists in <b>Planka</b> v2, all from the chat. Boards and columns are resolved by name, so the model never handles IDs. They only write inside those apps.",
    k302: "MCP for Hermes",
    k303: "A read-only MCP server (FastMCP, over stdio) exposes 15 tools to <b>Hermes Agent</b>, a second agent that runs in its own LXC and talks over Matrix. Five cron jobs use it to check disks, UPS, backups and Docker, and the API key is read from a file with <code>600</code> permissions.",
    k51t: "Music (optional)",
    k51: "A separate module lets the model play music from Navidrome on the machine that outputs the audio, with <code>mpv</code> and volume control through <code>wpctl</code>, <code>pactl</code> and <code>playerctl</code>. It is the only part of Puck that acts on a machine.",
    k155: "Every route requires an API key (compared in constant time), Loki queries are validated against the real service list, secrets are masked in logs, and alerts and logs are treated as untrusted data (defence against <em>prompt injection</em>). The Proxmox token is read-only and Docker is queried through a read-only proxy. Puck watches and warns: if something needs changing, it proposes the command and a person runs it.",
    k304: "Architecture and screenshots",
    k305: "Screenshots: notes, tasks and boards",
    k306: "Puck saving a tagged note in Memos from Open WebUI", k307: "Puck saves a note in Memos with its tags",
    k308: "The note created in Memos with the homelab and idea tags", k309: "The note, already created in Memos",
    k310: "Creating, listing and completing a Vikunja task from the chat", k311: "Create, list and complete a Vikunja task from the same chat",
    k312: "Vikunja with three pending tasks", k313: "Vikunja with 3 pending tasks",
    k314: "Vikunja after Puck completed a task", k315: "After asking Puck to complete one",
    k316: "Puck reading the Planka boards and creating a card with a checklist", k317: "Puck reads the Planka boards and creates a card in Backlog with its checklist",
    k318: "The card created by Puck on the Planka board, with a 4-step checklist", k319: "The card on the board, with the native 4-step checklist",
    k320: "Next steps", k321: "Predicting days until a disk fills up", k322: "Detailed SMART: NVMe wear", k323: "HTTP/TCP availability checks", k324: "Voice input with Whisper"
  });


  const UI = {
    es: {
      title: "Franco Ghiossi · DevOps / SRE / Backend Jr.",
      desc: "Portfolio de Franco Stefano Ghiossi Hrebin: infraestructura Linux, homelab con Proxmox y Docker, observabilidad y backend. Estudiante de la Tecnicatura en Programación (UTN).",
      roles: ["DevOps Engineer", "Site Reliability Engineer", "Backend Developer", "SysAdmin Linux"],
      aria: { burger: "Abrir menú", theme: "Cambiar tema", lang: "Cambiar idioma a inglés", close: "Cerrar", prev: "Anterior", next: "Siguiente", viewer: "Visor de imágenes", term: "Terminal interactiva" },
      placeholder: "probá: help", fSending: "Enviando…", fOk: "¡Mensaje enviado! Te respondo pronto.", fErr: "No pude enviarlo. Probá por LinkedIn, por favor.", formLine: "formulario en la sección Contacto", act: "act. ", locale: "es-AR",
      boot: ["Debian GNU/Linux 13 · tty1", "[ OK ] Proxmox VE, Docker y stack de monitoreo en línea", "[ OK ] Puck conectado a Ollama", "", "Bienvenido. Escribí help para ver los comandos."],
      notFound: "comando no encontrado:", try: "probá", sudo: "Buen intento 😄 Este usuario no tiene permisos de sudo.", dl: "Descargando CV…", theme: "Tema:", langSet: "Idioma: español",
      help: [["whoami", "quién soy"], ["stack", "tecnologías que uso"], ["homelab", "resumen de mi infraestructura"], ["puck", "mi asistente de IA local"], ["uptime", "estado de mis servicios"], ["fetch", "info del sistema"], ["contact", "cómo contactarme"], ["cv", "descargar mi CV"], ["theme", "cambiar tema claro/oscuro"], ["lang", "cambiar idioma (es/en)"], ["clear", "limpiar la terminal"]],
      helpTitle: "Comandos disponibles",
      whoami: ["Estudiante de la TUP (UTN) · Buenos Aires, AR", "Busco: DevOps / SRE / Backend Trainee-Jr."],
      stackL: ["lenguajes", "infra", "observab.", "IA local"], seeProject: "ver el proyecto",
      hl: ["Hipervisor", "Servicios", "Respaldo"], ups: "UPS monitoreada con NUT", uptimeNote: "(valores de la captura de Uptime Kuma)",
      ls: "about/  stack/  proyectos/  trayectoria/  contacto/  CV.pdf"
    },
    en: {
      title: "Franco Ghiossi · DevOps / SRE / Backend Jr.",
      desc: "Portfolio of Franco Stefano Ghiossi Hrebin: Linux infrastructure, Proxmox & Docker homelab, observability and backend. Student of the Programming Technical Degree (UTN).",
      roles: ["DevOps Engineer", "Site Reliability Engineer", "Backend Developer", "Linux SysAdmin"],
      aria: { burger: "Open menu", theme: "Toggle theme", lang: "Switch language to Spanish", close: "Close", prev: "Previous", next: "Next", viewer: "Image viewer", term: "Interactive terminal" },
      placeholder: "try: help", fSending: "Sending…", fOk: "Message sent! I will reply soon.", fErr: "Could not send it. Please try LinkedIn.", formLine: "form in the Contact section", act: "upd. ", locale: "en-US",
      boot: ["Debian GNU/Linux 13 · tty1", "[ OK ] Proxmox VE, Docker and monitoring stack online", "[ OK ] Puck connected to Ollama", "", "Welcome. Type help to see the commands."],
      notFound: "command not found:", try: "try", sudo: "Nice try 😄 This user has no sudo privileges.", dl: "Downloading CV…", theme: "Theme:", langSet: "Language: English",
      help: [["whoami", "who I am"], ["stack", "technologies I use"], ["homelab", "my infrastructure at a glance"], ["puck", "my local AI assistant"], ["uptime", "status of my services"], ["fetch", "system info"], ["contact", "how to reach me"], ["cv", "download my CV"], ["theme", "toggle light/dark theme"], ["lang", "switch language (es/en)"], ["clear", "clear the terminal"]],
      helpTitle: "Available commands",
      whoami: ["TUP (UTN) student · Buenos Aires, AR", "Looking for: DevOps / SRE / Backend Trainee-Jr."],
      stackL: ["languages", "infra", "observ.", "local AI"], seeProject: "see the project",
      hl: ["Hypervisor", "Services", "Backup"], ups: "UPS monitored with NUT", uptimeNote: "(values from the Uptime Kuma screenshot)",
      ls: "about/  stack/  projects/  journey/  contact/  CV.pdf"
    }
  };

  const root = document.documentElement;
  const listeners = [];
  const store = new Map();
  let lang = root.lang === "en" ? "en" : "es";

  // guardar el español original una sola vez
  document.querySelectorAll("[data-i18n]").forEach(el => store.set(el, el.innerHTML));
  document.querySelectorAll("[data-i18n-alt]").forEach(el => store.set(el, el.alt));

  const CHIP_EN = { "Redes": "Networking", "Virtualización": "Virtualization" };
  document.querySelectorAll("#chips li span").forEach(el => store.set(el, el.textContent));
  const apply = () => {
    document.querySelectorAll("#chips li span").forEach(el => { const o = store.get(el); el.textContent = lang === "en" && CHIP_EN[o] ? CHIP_EN[o] : o; });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const en = EN[el.dataset.i18n];
      el.innerHTML = lang === "en" && en != null ? en : store.get(el);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const en = EN[el.dataset.i18nAlt];
      el.alt = lang === "en" && en != null ? en : store.get(el);
    });
    const u = UI[lang];
    root.lang = lang;
    document.title = u.title;
    document.querySelector('meta[name="description"]').content = u.desc;
    const set = (sel, k, attr = "aria-label") => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, k); };
    set("#burger", u.aria.burger); set("#theme", u.aria.theme); set("#lang", u.aria.lang);
    set("#lbClose", u.aria.close); set("#lbPrev", u.aria.prev); set("#lbNext", u.aria.next);
    set("#lightbox", u.aria.viewer); set("#terminal", u.aria.term); set("#termCmd", u.placeholder, "placeholder");
    document.querySelectorAll("#lang b").forEach(b => b.classList.toggle("on", b.textContent.toLowerCase() === lang));
    listeners.forEach(fn => fn(lang));
  };

  window.I18N = {
    get lang() { return lang; },
    get ui() { return UI[lang]; },
    set(l) { if (l !== "es" && l !== "en") return; lang = l; try { localStorage.setItem("lang", l); } catch {} apply(); },
    toggle() { this.set(lang === "es" ? "en" : "es"); },
    onChange(fn) { listeners.push(fn); },
    apply
  };
})();
