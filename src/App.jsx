import { useState } from 'react'
import profilePic from './Images/1736842935319.jpg'
import './App.css'

const links = {
  cv: '/Shubham_Hariyale_Software_Engineer_CV.pdf',
  github: 'https://github.com/Shubbu1107',
  linkedin: 'https://www.linkedin.com/in/shubhamhariyale/',
  email: 'mailto:shubham.hariyale.uk@gmail.com',
  stock: 'https://github.com/Shubbu1107/Stock-management-system-',
  glass: 'https://shubhamglasshouse.com/',
  glassSource: 'https://github.com/Shubbu1107/ShubhamGlassHouse',
  voting: 'https://github.com/Shubbu1107/MSLR.web',
}

const navigation = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

const projectScreenshots = import.meta.glob(
  './assets/projects/*.{png,jpg,jpeg,webp}',
  { eager: true, query: '?url', import: 'default' },
)

const skillGroups = [
  {
    title: 'Commercial experience',
    description: 'Technologies used during my software developer role.',
    skills: ['C#', '.NET Framework', 'ASP.NET', 'Web API', 'REST APIs', 'SQL Server', 'T-SQL', 'WCF', 'WPF / XAML', 'IIS', 'Git'],
  },
  {
    title: 'Academic and personal projects',
    description: 'Technologies applied through university and business projects.',
    skills: ['ASP.NET Core', 'ASP.NET Web Forms', 'ADO.NET', 'Entity Framework Core', 'LINQ', 'HTML / CSS', 'JavaScript', 'React', 'RBAC', 'Database transactions'],
  },
  {
    title: 'Engineering practices',
    description: 'Approaches used or studied through development work and the MSc.',
    skills: ['Object-oriented programming', 'SOLID', 'Database design', 'Debugging', 'API integration', 'Agile', 'Software testing', 'Postman', 'Swagger / OpenAPI'],
  },
  {
    title: 'Developing skills',
    description: 'Foundational knowledge I am actively strengthening.',
    skills: ['Azure', 'Docker', 'CI/CD', 'Unit and integration testing', 'Python', 'LLMs'],
  },
]

const qualifications = [
  {
    degree: 'MSc Advanced Computer Science',
    institution: 'University of Leicester, UK',
    dates: 'January 2025 – June 2026',
    highlight: 'Distinction',
    description: 'Dissertation: Stock Control Management System. Studied internet and cloud computing, mobile and web applications, agile cloud automation, advanced C++, big data and predictive analytics, and UX.',
  },
  {
    degree: 'MBA Marketing & Business Analytics',
    institution: 'Acropolis Institute of Technology and Research, India',
    dates: '2021 – 2023',
    description: 'Business analysis, analytics, strategy and understanding business requirements.',
  },
  {
    degree: 'BSc Computer Science',
    institution: 'Devi Ahilya Vishwavidyalaya, India',
    dates: '2018 – 2021',
    description: 'Programming, algorithms, data structures, database systems and software engineering foundations.',
  },
]

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}<span className="external-mark" aria-hidden="true">↗</span>
    </a>
  )
}

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Technologies and skills">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function SectionHeading({ id, title, description }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function ProjectScreenshot({ name, alt, caption }) {
  const asset = Object.entries(projectScreenshots).find(([path]) =>
    path.split('/').pop().split('.').slice(0, -1).join('.') === name,
  )
  if (!asset) return null

  return (
    <figure className="project-screenshot">
      <a href={asset[1]} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${alt}`}>
        <img src={asset[1]} alt={alt} loading="lazy" decoding="async" />
      </a>
      <figcaption>{caption} <span>Open full image ↗</span></figcaption>
    </figure>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#home" aria-label="Shubham Hariyale, home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">SH</span>
          <span>Shubham Hariyale</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="availability"><span aria-hidden="true" />Open to junior and graduate software engineering roles</p>
        <h1 id="hero-title">Shubham <span>Hariyale</span></h1>
        <p className="hero-role">Software Engineer (.NET)</p>
        <p className="hero-description">
          I build reliable backend services, REST APIs and database-driven business applications using C# and SQL Server.
        </p>
        <dl className="hero-credentials">
          <div>
            <dt>Commercial experience</dt>
            <dd>16 months</dd>
          </div>
          <div>
            <dt>University of Leicester</dt>
            <dd>MSc Distinction</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Leicester, UK</dd>
          </div>
        </dl>
        <div className="actions">
          <a className="button primary" href="#projects">View engineering projects <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href={links.cv} download>Download CV</a>
        </div>
        <div className="hero-links">
          <ExternalLink href={links.github}>GitHub</ExternalLink>
          <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
          <a href={links.email}>Email</a>
        </div>
      </div>
      <div className="hero-portrait">
        <img src={profilePic} alt="Shubham Hariyale" width="350" height="350" />
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section shell" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title="Engineering projects" description="Three projects demonstrating my approach to software development, business workflows and database integrity." />

      <article className="project-card featured-project" aria-labelledby="stock-title">
        <div className="project-intro">
          <p className="project-type">MSc dissertation · May 2026</p>
          <h3 id="stock-title">Stock Control Management System</h3>
          <p>A multi-user inventory application for small and medium-sized enterprises, designed to maintain accurate stock balances across purchasing, sales and operational workflows.</p>
          <Tags items={['C#', 'ASP.NET Web Forms', '.NET Framework', 'SQL Server', 'ADO.NET']} />
        </div>

        <div className="case-study-grid">
          <ProjectScreenshot
            name="stock-control-dashboard"
            alt="Stock Control application dashboard with inventory indicators, sales and purchase charts, and management navigation"
            caption="MSc application dashboard in the development environment."
          />
          <div className="case-study-text">
            <h4>Engineering challenge</h4>
            <p>Maintain data consistency when users perform multiple stock operations and approvals.</p>
            <h4>Implemented functionality</h4>
            <ul className="feature-list">
              <li>Purchase and sales orders, stock reservations and approval workflows</li>
              <li>Returns, adjustments and a stock movement ledger</li>
              <li>Role-based access: SuperAdmin, Admin, Staff and Auditor</li>
              <li>Database transactions, validation and audit logging</li>
              <li>Low-stock alerts and reporting dashboards</li>
            </ul>
          </div>
        </div>

        <div className="architecture">
          <h4>Layered application architecture</h4>
          <ol className="architecture-flow">
            <li><strong>Presentation</strong><span>ASP.NET Web Forms</span></li>
            <li><strong>Business logic</strong><span>Services and workflows</span></li>
            <li><strong>Data access</strong><span>ADO.NET</span></li>
            <li><strong>Persistence</strong><span>SQL Server</span></li>
          </ol>
        </div>

        <details className="technical-details">
          <summary>Technical decisions and validation</summary>
          <div className="details-body">
            <p><strong>Data integrity:</strong> Stock reservations and transactional validation help prevent invalid stock operations and duplicate approvals.</p>
            <p><strong>Access control:</strong> User roles separate operational, administrative and audit responsibilities.</p>
            <p><strong>Validation:</strong> I compared expected inventory quantities with recorded stock movements and tested rejected operations.</p>
          </div>
        </details>

        <div className="project-actions">
          <ExternalLink href={links.stock} className="button primary">View source code</ExternalLink>
        </div>
      </article>

      <div className="project-grid">
        <article className="project-card" aria-labelledby="sgh-title">
          <p className="project-type">Live business website</p>
          <h3 id="sgh-title">Shubham Glass House</h3>
          <p>Deployed website for an aluminium and glass enterprise, covering service information, customer enquiries and database-driven business functionality.</p>
          <ProjectScreenshot name="shubham-glass-house" alt="Shubham Glass House homepage" caption="Live business website homepage." />
          <h4>Business and delivery</h4>
          <ul className="feature-list">
            <li>Responsive website and customer enquiry workflow</li>
            <li>Database integration and hosting configuration</li>
            <li>Deployment and ongoing maintenance</li>
          </ul>
          <p className="project-note">AI-assisted development: used coding tools to support implementation, configuration and deployment.</p>
          <Tags items={['C#', 'SQL Server', 'Web development', 'IIS']} />
          <div className="project-actions">
            <ExternalLink href={links.glass} className="button primary">Live website</ExternalLink>
            <ExternalLink href={links.glassSource} className="button secondary">Source code</ExternalLink>
          </div>
        </article>

        <article className="project-card" aria-labelledby="voting-title">
          <p className="project-type">University module project</p>
          <h3 id="voting-title">MSLR Voting Platform</h3>
          <p>A web-based referendum voting application developed as part of the Mobile and Web Applications module at the University of Leicester.</p>
          <ProjectScreenshot name="mslr-voting" alt="MSLR online referendum voting application" caption="University module project." />
          <h4>Implemented functionality</h4>
          <ul className="feature-list">
            <li>User authentication and role-based access</li>
            <li>Backend API functionality and database integration</li>
            <li>Voting workflows and database-driven result processing</li>
            <li>Responsive web interface</li>
          </ul>
          <Tags items={['C#', 'ASP.NET Core', 'Web API', 'SQL Server', 'JavaScript']} />
          <div className="project-actions">
            <ExternalLink href={links.voting} className="button secondary">View source code</ExternalLink>
          </div>
        </article>
      </div>
      <p className="more-projects"><ExternalLink href={links.github}>Explore my GitHub repositories</ExternalLink></p>
    </section>
  )
}

function Experience() {
  return (
    <section className="section shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" title="Professional experience" description="Commercial software development and transferable UK workplace experience." />
      <article className="experience-card">
        <div className="experience-header">
          <div>
            <h3>Software Developer (.NET)</h3>
            <p className="company">OsiyaTech · Indore, India</p>
          </div>
          <p className="date">April 2023 – August 2024</p>
        </div>
        <ul className="feature-list">
          <li>Developed and maintained business applications using C#, ASP.NET, Web API and SQL Server.</li>
          <li>Built and integrated REST APIs to support communication between applications and business systems.</li>
          <li>Developed SQL queries, stored procedures and database components for business workflows.</li>
          <li>Investigated defects, performed root-cause analysis and supported production issue resolution.</li>
          <li>Contributed to testing, IIS deployments and maintenance, using Git in collaborative development workflows.</li>
        </ul>
        <Tags items={['C#', 'ASP.NET', 'Web API', 'REST APIs', 'SQL Server', 'T-SQL', 'Git', 'IIS']} />
      </article>
      <article className="experience-card secondary-experience">
        <div className="experience-header">
          <div>
            <h3>Store Supervisor</h3>
            <p className="company">Gelato Village · Leicester, UK</p>
          </div>
          <p className="date">August 2026 – Present</p>
        </div>
        <p>Progressed from Barista &amp; Customer Service Assistant to Supervisor, developing leadership, communication, teamwork and operational problem-solving skills.</p>
      </article>
    </section>
  )
}

function Skills() {
  return (
    <section className="section shell" id="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title="Technical skills" description="A clear distinction between commercial work, project experience and skills I am still developing." />
      <div className="skills-grid">
        {skillGroups.map(group => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <Tags items={group.skills} />
          </article>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section shell" id="education" aria-labelledby="education-title">
      <SectionHeading id="education-title" title="Education" />
      <div className="education-list">
        {qualifications.map(item => (
          <article className="education-card" key={item.degree}>
            <div className="education-title">
              <div>
                <h3>{item.degree}</h3>
                <p className="company">{item.institution}</p>
              </div>
              <p className="date">{item.dates}</p>
            </div>
            {item.highlight && <p className="qualification-highlight">{item.highlight}</p>}
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section shell" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" title="About me" />
      <div className="about-card">
        <p>I am a .NET software engineer with 16 months of commercial development experience and an MSc in Advanced Computer Science with Distinction from the University of Leicester.</p>
        <p>I enjoy understanding business requirements and building reliable software around them. My background in computer science and business analytics helps me connect technical implementation with practical business needs.</p>
        <p>My current focus is strengthening modern ASP.NET Core development, testing, cloud deployment and backend system design. I am based in Leicester and open to relocation across the UK.</p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <h2 id="contact-title">Let's connect</h2>
        <p>I'm open to junior and graduate software engineer, .NET developer and backend developer opportunities across the UK.</p>
        <div className="actions">
          <a className="button primary" href={links.email}>Email me</a>
          <ExternalLink className="button secondary" href={links.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink className="button secondary" href={links.github}>GitHub</ExternalLink>
          <a className="button secondary" href={links.cv} download>Download CV</a>
        </div>
        <p className="contact-email"><a href={links.email}>shubham.hariyale.uk@gmail.com</a></p>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>© {new Date().getFullYear()} Shubham Hariyale</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
