import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run "vite build" first.');
  process.exit(1);
}

const templatePath = path.join(distDir, 'index.html');
if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html not found.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

// Load structured content
const profile = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/profile.json'), 'utf8'));
const showcase = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/projects/showcase.json'), 'utf8'));
const apps = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/apps.json'), 'utf8'));
const now = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/now.json'), 'utf8'));
const journey = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/journey.json'), 'utf8'));
const workflow = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/workflow.json'), 'utf8'));
const technologies = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/content/technologies.json'), 'utf8'));
const featuredOrder = ['techscript','deskmac','satvora-ai','kinotix'];
const featuredProjects = featuredOrder.map(id => showcase.find(p => p.id === id)).filter(Boolean);
const orderedShowcase = [...featuredProjects, ...showcase.filter(p => !featuredOrder.includes(p.id))];

const BASE_URL = 'https://tanmoy.is-a.dev';

const clampText = (text, max) => {
  if (!text) return '';
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
};

const STATIC_NAV = `
  <header class="border-b border-white/10 bg-[#08090d] px-6 py-4">
    <nav aria-label="Primary Navigation" class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm">
      <a href="/" class="font-bold text-white">Tanmoy Majumder (@Tcode-Motion)</a>
      <ul class="flex flex-wrap gap-4 text-gray-300">
        <li><a href="/">Home</a></li>
        <li><a href="/projects/">Projects</a></li>
        <li><a href="/apps/">Apps</a></li>
        <li><a href="/techscript/">TechScript</a></li>
        <li><a href="/technologies/">Technologies</a></li>
        <li><a href="/workflow/">Workflow</a></li>
        <li><a href="/journey/">Journey</a></li>
        <li><a href="/now/">Now</a></li>
        <li><a href="/blog/">Blog</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/connect/">Connect</a></li>
      </ul>
    </nav>
  </header>
`;

const STATIC_FOOTER = `
  <footer class="border-t border-white/10 bg-[#08090d] px-6 py-8 mt-12 text-xs text-gray-400">
    <div class="max-w-5xl mx-auto flex flex-wrap justify-between gap-6">
      <div>
        <p class="text-white font-semibold">Tanmoy Majumder, Software Engineer &amp; Systems Creator</p>
        <p>West Bengal, India · <a href="mailto:tcodemotion@gmail.com">tcodemotion@gmail.com</a></p>
      </div>
      <nav aria-label="Footer Navigation" class="flex flex-wrap gap-4">
        <a href="/projects/">All Projects</a>
        <a href="/apps/">Android &amp; Desktop Apps</a>
        <a href="/techscript/">TechScript Compiler</a>
        <a href="/resume/">Resume</a>
        <a href="/blog/">Engineering Blog</a>
        <a href="/about/">About</a>
        <a href="/connect/">Contact</a>
      </nav>
    </div>
  </footer>
`;

// Define static routes to prerender
const routes = [
  {
    path: '',
    title: 'Tanmoy Majumder | Software Engineer & Creator',
    description: 'Tanmoy Majumder (Tcode-Motion), software engineer building Rust compilers (TechScript), desktop tools (DockDeck), and Android apps.',
    bodyHtml: `
      ${STATIC_NAV}
      <main class="min-h-screen bg-[#08090d] text-white p-8 max-w-5xl mx-auto space-y-12">
        <header class="space-y-4">
          <p class="text-xs font-mono text-[#c4ff36] uppercase tracking-wider">Developer Portfolio &amp; Knowledge Base</p>
          <h1 class="text-5xl font-extrabold">Tanmoy Majumder</h1>
          <p class="text-xl text-gray-300">Software Engineer, AI App Builder &amp; Open Source Creator (@Tcode-Motion)</p>
          <p class="text-sm text-gray-400 max-w-2xl leading-relaxed">
            Engineering programming languages in Rust, high-performance Windows desktop environments, native Android applications on Google Play, and modern web architectures.
          </p>
        </header>

        <section class="space-y-4">
          <h2 class="text-2xl font-bold">Featured Works</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${featuredProjects.map(p => `
              <article class="p-4 rounded-xl border border-white/10 bg-[#0e1017]">
                <h3 class="text-lg font-bold"><a href="/projects/${p.id}/" class="hover:underline">${p.title}</a></h3>
                <p class="text-xs text-gray-400">${p.tagline}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="text-2xl font-bold">Frequently Asked Questions</h2>
          <h3>Who is Tanmoy Majumder?</h3>
          <p>Tanmoy Majumder, also known online as Tcode-Motion, is an independent software engineer and AI app builder from West Bengal, India. He is the creator of TechScript and the developer of KinotiX, Satvora AI, DockDeck, Zuri AI, Sketlo and Echro.</p>
          <h3>What is TechScript?</h3>
          <p>TechScript is a programming language created by Tanmoy Majumder with a Rust compiler core, lexer, parser, bytecode VM and CLI.</p>
          <h3>What apps has Tanmoy Majumder built?</h3>
          <p>KinotiX and Satvora AI on Google Play, and DockDeck, Zuri AI, Sketlo and Echro on the Microsoft Store.</p>
          <h3>How can I contact Tanmoy Majumder?</h3>
          <p>Email tcodemotion@gmail.com or visit the connect page.</p>
        </section>
        <section class="space-y-4">
          <h2 class="text-2xl font-bold">Explore Directory</h2>
          <ul class="flex flex-wrap gap-4 text-sm font-mono text-[#c4ff36]">
            <li><a href="/projects/" class="hover:underline">/projects/</a></li>
            <li><a href="/apps/" class="hover:underline">/apps/</a></li>
            <li><a href="/techscript/" class="hover:underline">/techscript/</a></li>
            <li><a href="/technologies/" class="hover:underline">/technologies/</a></li>
            <li><a href="/now/" class="hover:underline">/now/</a></li>
            <li><a href="/workflow/" class="hover:underline">/workflow/</a></li>
            <li><a href="/journey/" class="hover:underline">/journey/</a></li>
            <li><a href="/blog/" class="hover:underline">/blog/</a></li>
            <li><a href="/about/" class="hover:underline">/about/</a></li>
            <li><a href="/connect/" class="hover:underline">/connect/</a></li>
          </ul>
        </section>
      </main>
      ${STATIC_FOOTER}
    `,
  },
  {
    path: 'about',
    title: 'About Tanmoy Majumder | TechScript Creator',
    description: 'Learn about Tanmoy Majumder (Tcode-Motion): independent software engineer from West Bengal, India. Creator of TechScript programming language, Android developer of KinotiX on Google Play and Satvora AI.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">About Tanmoy Majumder</h1>
          <p class="text-lg text-gray-300 mt-2">Also known online as Tcode-Motion</p>
        </header>
        <section class="space-y-4 text-gray-300 leading-relaxed">
          <h2 class="text-2xl font-bold text-white">Who I Am</h2>
          <p>I am an independent software engineer and coder based in West Bengal, India. I build programming language toolchains in Rust, native Android applications on Google Play, Windows desktop applications on the Microsoft Store, and interactive web architectures.</p>
          <h2 class="text-2xl font-bold text-white">What I Build</h2>
          <p>My work spans low-level systems programming (TechScript compiler &amp; VM in Rust), native Android graphics (KinotiX wallpaper engine with OpenGL ES), multimodal computer vision applications (Satvora AI), a private Kotlin and C++ photo editing experiment (NeoSketch), and web operating systems (NovOS).</p>
          <h2 class="text-2xl font-bold text-white">Verified Profiles</h2>
          <ul class="list-disc pl-6 space-y-1">
            <li>GitHub: <a href="https://github.com/Tcode-Motion" class="text-[#c4ff36]">github.com/Tcode-Motion</a></li>
            <li>Google Play Developer: <a href="https://play.google.com/store/apps/dev?id=8946471561851740040" class="text-[#c4ff36]">Developer ID 8946471561851740040</a></li>
            <li>ORCID: <a href="https://orcid.org/0009-0007-9079-130X" class="text-[#c4ff36]">0009-0007-9079-130X</a></li>
            <li>Email: <a href="mailto:tcodemotion@gmail.com" class="text-[#c4ff36]">tcodemotion@gmail.com</a></li>
          </ul>
        </section>
      </main>
    `,
  },
  {
    path: 'now',
    title: "Now | Tanmoy Majumder",
    description: 'Current focus, active software development projects, maintenance tasks, and technical experiments by Tanmoy Majumder as of September 2026.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">What I'm Doing Now</h1>
          <p class="text-sm text-gray-400 mt-2">Location: West Bengal, India // Current Focus: ${now.currentFocus}</p>
        </header>
        <section class="space-y-6">
          ${now.sections.map(s => `
            <div class="space-y-3">
              <h2 class="text-xl font-bold text-[#c4ff36]">${s.category}</h2>
              <div class="space-y-3">
                ${s.items.map(item => `
                  <div class="p-4 rounded-xl bg-[#121520] border border-white/5">
                    <h3 class="font-bold text-white">${item.title}</h3>
                    <p class="text-xs text-gray-300 mt-1">${item.description}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'projects',
    title: 'Projects | Tanmoy Majumder',
    description: 'Comprehensive project knowledge base and case studies by Tanmoy Majumder. Featuring TechScript (Rust compiler), Satvora AI, KinotiX 4K live wallpaper on Google Play, NovOS web operating system, and open source repositories.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-5xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Open Source Projects &amp; Case Studies</h1>
          <p class="text-gray-300 mt-2">Architected and built by Tanmoy Majumder (Tcode-Motion)</p>
        </header>
        <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${orderedShowcase.map(p => `
            <article class="p-6 rounded-2xl bg-[#0d0e14] border border-white/8 space-y-3">
              <span class="text-xs font-mono text-[#c4ff36]">${p.category}</span>
              <h2 class="text-xl font-bold text-white"><a href="/projects/${p.id}/" class="hover:underline">${p.title}</a></h2>
              <p class="text-xs text-gray-300">${p.description || p.tagline}</p>
              <div class="text-xs font-mono text-gray-500">${p.techStack.join(' • ')}</div>
            </article>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'apps',
    title: 'Apps | Tanmoy Majumder',
    description: 'Official Android application directory by Tanmoy Majumder (Google Play Developer ID: 8946471561851740040). Explore KinotiX 4K live wallpaper, Satvora AI food scanner, NeoSketch, and Vortyx.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-5xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Android Applications Hub</h1>
          <p class="text-gray-300 mt-2">Published &amp; Staged by Tanmoy Majumder on Google Play</p>
        </header>
        <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${apps.map(a => `
            <article class="p-6 rounded-2xl bg-[#0d0e14] border border-white/8 space-y-3">
              <span class="text-xs font-mono text-[#c4ff36]">${a.category} • ${a.status}</span>
              <h2 class="text-xl font-bold text-white"><a href="/apps/${a.id}/" class="hover:underline">${a.name}</a></h2>
              <p class="text-xs text-gray-300">${a.summary}</p>
              ${a.packageId ? `<p class="text-[11px] font-mono text-gray-400">Package: ${a.packageId}</p>` : ''}
              <div class="text-xs font-mono text-gray-500">${a.techStack.join(' • ')}</div>
            </article>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'techscript',
    title: 'TechScript | Programming Language by Tanmoy Majumder',
    description: 'TechScript is an open-source programming language created by Tanmoy Majumder and built in Rust. Features a custom lexer, recursive-descent parser, AST representation, stack-based bytecode VM, and CLI driver.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-5xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">TechScript 2.0 Ecosystem</h1>
          <p class="text-lg text-gray-300 mt-2">Created by Tanmoy Majumder (Tcode-Motion)</p>
        </header>
        <section class="space-y-4 text-gray-300 leading-relaxed">
          <h2 class="text-2xl font-bold text-white">What is TechScript?</h2>
          <p>TechScript is an open-source compiled programming language designed to make code read like structured English while retaining native systems performance. The compiler and runtime toolchain are built in Rust.</p>
          <h2 class="text-2xl font-bold text-white">Compiler Pipeline</h2>
          <ol class="list-decimal pl-6 space-y-2">
            <li><strong>Lexer &amp; Tokenizer:</strong> Converts source code into discrete typed tokens with source span coordinates.</li>
            <li><strong>Recursive Descent Parser:</strong> Generates a strict Abstract Syntax Tree (AST) validating grammar rules.</li>
            <li><strong>Bytecode Compiler:</strong> Lowers the AST into compact bytecode instructions.</li>
            <li><strong>Stack-Based Virtual Machine:</strong> Executes bytecode with NaN-boxed value representations and lexical call frames.</li>
            <li><strong>CLI Driver ('tsc'):</strong> Unified developer tooling for run, build, check, format, and lint commands.</li>
          </ol>
          <p>Source Repository: <a href="https://github.com/Tcode-Motion/techscript" class="text-[#c4ff36]">github.com/Tcode-Motion/techscript</a></p>
        </section>
      </main>
    `,
  },
  {
    path: 'technologies',
    title: 'Technologies | Tanmoy Majumder',
    description: 'Contextual breakdown of technologies, programming languages, and frameworks used by Tanmoy Majumder (Tcode-Motion). Explore why Rust, Kotlin, TypeScript, Flutter, and Three.js were chosen across real projects.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-5xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Technologies &amp; Toolchains</h1>
          <p class="text-gray-300 mt-2">Contextual architectural relationships across projects by Tanmoy Majumder</p>
        </header>
        <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${technologies.map(t => `
            <article class="p-6 rounded-2xl bg-[#0d0e14] border border-white/8 space-y-3">
              <h2 class="text-xl font-bold text-white">${t.name}</h2>
              <span class="text-xs font-mono text-[#c4ff36]">${t.category}</span>
              <p class="text-xs text-gray-300">${t.description}</p>
              <div class="p-3 rounded-lg bg-[#121520] text-xs text-gray-400">
                <strong>Why Selected:</strong> ${t.whyChosen}
              </div>
            </article>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'workflow',
    title: 'Workflow | Tanmoy Majumder',
    description: 'A transparent look into how Tanmoy Majumder architects, implements, tests, and deploys compilers, Android applications, and technical software from first principles.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Engineering Workflow</h1>
          <p class="text-gray-300 mt-2">Methodology and development philosophy of Tanmoy Majumder</p>
        </header>
        <section class="space-y-6">
          ${workflow.stages.map(st => `
            <div class="p-6 rounded-2xl bg-[#0d0e14] border border-white/8 space-y-2">
              <span class="text-xs font-mono text-indigo-400">${st.step}</span>
              <h2 class="text-xl font-bold text-white">${st.name}</h2>
              <p class="text-xs text-gray-300">${st.summary}</p>
            </div>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'journey',
    title: 'Journey | Tanmoy Majumder',
    description: 'The technical evolution of Tanmoy Majumder: from early programming in C and Python to architecting compilers in Rust and publishing Android apps on Google Play.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Engineering Journey</h1>
          <p class="text-gray-300 mt-2">Verified milestones from 2021 to 2026</p>
        </header>
        <section class="space-y-6">
          ${journey.milestones.map(m => `
            <div class="p-6 rounded-2xl bg-[#0d0e14] border border-white/8 space-y-2">
              <span class="text-xs font-mono text-[#c4ff36]">${m.year} // ${m.phase}</span>
              <h2 class="text-xl font-bold text-white">${m.highlight}</h2>
              <p class="text-xs text-gray-300">${m.summary}</p>
              <div class="text-xs font-mono text-gray-500">${m.technologies.join(', ')}</div>
            </div>
          `).join('')}
        </section>
      </main>
    `,
  },
  {
    path: 'connect',
    title: 'Connect | Tanmoy Majumder',
    description: 'Get in touch with Tanmoy Majumder (Tcode-Motion) for software engineering roles, open source collaboration, or technical inquiries. Verified profiles on GitHub, Google Play, and X.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Connect &amp; Contact</h1>
          <p class="text-gray-300 mt-2">Direct channels to reach Tanmoy Majumder</p>
        </header>
        <section class="space-y-4 text-gray-300">
          <p>Email: <a href="mailto:${profile.contactEmail}" class="text-[#c4ff36] font-mono">${profile.contactEmail}</a></p>
          <p>GitHub: <a href="https://github.com/Tcode-Motion" class="text-[#c4ff36]">github.com/Tcode-Motion</a></p>
          <p>X (Twitter): <a href="https://x.com/Tcodemotion" class="text-[#c4ff36]">@Tcodemotion</a></p>
          <p>about.me: <a href="https://about.me/Tanmoy.majumder" class="text-[#c4ff36]">about.me/Tanmoy.majumder</a></p>
          <p>ORCID: <a href="https://orcid.org/0009-0007-9079-130X" class="text-[#c4ff36]">0009-0007-9079-130X</a></p>
        </section>
      </main>
    `,
  },
  {
    path: 'resume',
    title: 'Resume | Tanmoy Majumder',
    description: 'Download or view the professional resume of Tanmoy Majumder, software engineer, Rust programmer, TechScript language creator, AI developer, and open source builder from West Bengal, India.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Tanmoy Majumder, Professional Resume</h1>
          <p class="text-gray-300 mt-2">Coder, AI App Builder &amp; Open Source Contributor</p>
        </header>
        <section class="space-y-4 text-gray-300">
          <p>Specializing in Rust systems programming, compiler toolchains, Android development (Kotlin/Compose), and high-performance web graphics.</p>
        </section>
      </main>
    `,
  },
  {
    path: 'blog',
    title: 'Blog | Tanmoy Majumder',
    description: 'Articles on compiler design, Rust, WebGL shaders, React performance optimization, and AI application development by Tanmoy Majumder.',
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header>
          <h1 class="text-4xl font-extrabold">Technical Blog &amp; Research</h1>
          <p class="text-gray-300 mt-2">Engineering deep dives into compiler design and systems programming</p>
        </header>
      </main>
    `,
  }
];

// Add each showcase project as a prerendered route
showcase.forEach(project => {
  routes.push({
    path: `projects/${project.id}`,
    title: `${project.title} | Tanmoy Majumder`,
    description: `${project.title}: ${project.tagline} A project built by Tanmoy Majumder (Tcode-Motion) using ${project.techStack.join(', ')}.`,
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header class="space-y-2">
          <span class="text-xs font-mono text-[#c4ff36]">${project.category}</span>
          <h1 class="text-4xl font-extrabold">${project.title}</h1>
          <p class="text-lg text-gray-300">${project.tagline}</p>
          <p class="text-xs text-gray-400">Architected &amp; Built by Tanmoy Majumder (Tcode-Motion)</p>
        </header>
        <section class="space-y-4 text-gray-300">
          <h2 class="text-2xl font-bold text-white">Overview</h2>
          <p>${project.description || project.tagline}</p>
          ${project.architecture ? `
            <h2 class="text-2xl font-bold text-white">Architecture</h2>
            <pre class="p-4 rounded-xl bg-[#06070a] border border-white/5 font-mono text-xs text-[#c4ff36]">${project.architecture}</pre>
          ` : ''}
          ${project.githubUrl ? `
            <p>Source Code: <a href="${project.githubUrl}" class="text-indigo-400">${project.githubUrl}</a></p>
          ` : ''}
        </section>
      </main>
    `
  });
});

// Add each app as a prerendered route
apps.forEach(app => {
  routes.push({
    path: `apps/${app.id}`,
    title: `${app.name} | Tanmoy Majumder`,
    description: `${app.name}: ${app.tagline}. Developed by Tanmoy Majumder (Google Play Developer ID: 8946471561851740040) using ${app.techStack.join(', ')}.`,
    bodyHtml: `
      <main class="min-h-screen bg-[#090a0f] text-white p-8 max-w-4xl mx-auto space-y-8">
        <header class="space-y-2">
          <span class="text-xs font-mono text-[#c4ff36]">${app.category} • ${app.status}</span>
          <h1 class="text-4xl font-extrabold">${app.name}</h1>
          <p class="text-lg text-gray-300">${app.tagline}</p>
          <p class="text-xs text-gray-400">Developed by Tanmoy Majumder (Google Play Dev ID: 8946471561851740040)</p>
        </header>
        <section class="space-y-4 text-gray-300">
          <h2 class="text-2xl font-bold text-white">Summary</h2>
          <p>${app.summary}</p>
          ${app.playStoreUrl ? `
            <p>Google Play Store: <a href="${app.playStoreUrl}" class="text-[#c4ff36]">${app.playStoreUrl}</a></p>
          ` : ''}
          ${app.packageId ? `<p class="font-mono text-xs text-gray-400">Package ID: ${app.packageId}</p>` : ''}
        </section>
      </main>
    `
  });
});

console.log(`Prerendering ${routes.length} static routes for crawlable HTML output...`);

routes.forEach(route => {
  const canonicalUrl = route.path ? `${BASE_URL}/${route.path}/` : `${BASE_URL}/`;
  const safeTitle = String(route.title).replace(/\s+/g, ' ').trim().replace(/"/g, '&quot;');
  const safeDesc = clampText(route.description, 152).replace(/"/g, '&quot;');
  const wrappedBody = route.bodyHtml.includes('aria-label="Primary Navigation"')
    ? route.bodyHtml
    : `${STATIC_NAV}\n${route.bodyHtml}\n${STATIC_FOOTER}`;

  let html = templateHtml;

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace Description
  html = html.replace(/<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="description" content="${safeDesc}" />`);

  // Replace Canonical Link
  html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);

  // Replace OpenGraph & Twitter Title & Description
  html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`);
  html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`);
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`);
  html = html.replace(/<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`);
  html = html.replace(/<meta\s+property=["']og:image:alt["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:image:alt" content="${safeTitle}" />`);
  html = html.replace(/<meta\s+name=["']twitter:image:alt["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="twitter:image:alt" content="${safeTitle}" />`);

  // Inject semantic HTML into <noscript> for crawlers while preserving the instant inline dark loader in #root
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, `<noscript>\n${wrappedBody}\n    </noscript>`);

  // Target directory
  const targetDir = route.path ? path.join(distDir, route.path) : distDir;
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, html, 'utf8');
  console.log(`✓ Prerendered: ${route.path ? `/${route.path}/` : '/'} -> ${path.relative(rootDir, targetFile)}`);
});

// Create 404.html fallback for GitHub Pages SPA routing
const notFoundTarget = path.join(distDir, '404.html');
const notFoundHtml = templateHtml.replace(/<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/i, '<meta name="robots" content="noindex, nofollow" />').replace(/<title>.*?<\/title>/i, '<title>404 | Tanmoy Majumder</title>');
fs.writeFileSync(notFoundTarget, notFoundHtml, 'utf8');
console.log(`✓ Generated: 404.html SPA fallback -> ${path.relative(rootDir, notFoundTarget)}`);

console.log('✅ Route prerendering completed successfully.');
