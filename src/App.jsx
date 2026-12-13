import { useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const education = [
  {
    period: "2023 — Present",
    qualification: "Bachelor of Computer Science",
    institution: "Northwood University",
    detail: "Building a strong foundation in software development and problem-solving.",
  },
  {
    period: "2021 — 2023",
    qualification: "Higher Secondary Education",
    institution: "Riverside Senior School",
    detail: "Focused on mathematics, computer science, and creative projects.",
  },
];

const skillGroups = [
  { category: "Front end", skills: ["HTML", "CSS", "JavaScript", "React"] },
  { category: "Tools", skills: ["Git & GitHub", "VS Code", "Figma", "Responsive design"] },
  { category: "Working on", skills: ["Accessibility", "UI design", "Problem-solving"] },
];

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navigation" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Rihan Lee, home">
        JL<span>.</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="navigation-links"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <div
        className={`navigation-links${menuOpen ? " is-open" : ""}`}
        id="navigation-links"
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Navigation />
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="availability-dot" /> Open to opportunities</p>
        <h1 id="hero-title">
          Hi, I&apos;m Rihan.
          <br />
          <span>I make things</span>
          <br />
          for the web<span className="accent">.</span>
        </h1>
        <p className="hero-intro">
          A computer science student learning to turn curious ideas into thoughtful,
          easy-to-use digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#about">
            Get to know me <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="mailto:rihan.lee@example.com">
            rihan.lee@example.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="hero-art" aria-label="Decorative portrait initials JL" role="img">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-card">
          <span className="art-card-label">STUDENT · CREATOR</span>
          <span className="art-initials">JL</span>
          <span className="art-card-foot">Curious by nature<br />Building with purpose</span>
        </div>
        <span className="art-spark spark-one" aria-hidden="true">✳</span>
        <span className="art-spark spark-two" aria-hidden="true">✳</span>
      </div>
      <a className="scroll-cue" href="#about">
        <span className="scroll-line" /> Scroll to explore
      </a>
    </section>
  );
}

function SectionHeading({ number, eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about section-wrap section-block" id="about">
      <SectionHeading number="01" eyebrow="A little about me" title="Curious mind,">
        <h2 className="heading-continuation">creative heart.</h2>
      </SectionHeading>
      <div className="about-content">
        <p className="about-lead">
          I&apos;m a student who loves the space where technology meets creativity.
        </p>
        <div className="about-details">
          <p>
            I enjoy learning how the web works and bringing ideas to life, one project
            at a time. For me, good design is more than how something looks—it&apos;s
            about making the experience feel clear and welcoming.
          </p>
          <p>
            When I&apos;m not studying, you&apos;ll find me sketching ideas, exploring
            new music, or looking for inspiration in the little details around me.
          </p>
          <a className="text-link" href="#contact">
            A bit more about me <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="about-note">
        <span className="note-mark" aria-hidden="true">“</span>
        <p>Learning out loud. Making with intention.</p>
        <span className="note-caption">MY APPROACH</span>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education section-wrap section-block" id="education">
      <SectionHeading number="02" eyebrow="Where I&apos;m learning" title="Education" />
      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-item" key={item.qualification}>
            <span className="education-index">0{index + 1}</span>
            <div className="education-main">
              <p className="education-period">{item.period}</p>
              <h3>{item.qualification}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-detail">{item.detail}</p>
            </div>
            <span className="education-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section-wrap section-block" id="skills">
      <SectionHeading number="03" eyebrow="Tools in my toolkit" title="Skills & interests" />
      <p className="skills-intro">
        A growing set of skills, built through coursework, curiosity, and hands-on practice.
      </p>
      <div className="skill-groups">
        {skillGroups.map((group, index) => (
          <article className="skill-group" key={group.category}>
            <div className="skill-group-heading">
              <span>0{index + 1}</span>
              <h3>{group.category}</h3>
            </div>
            <ul>
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-wrap section-block" id="contact">
      <div className="contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">04 &nbsp; / &nbsp; Have a project in mind?</p>
          <h2>Let&apos;s make<br />something <span>good.</span></h2>
          <p>
            I&apos;m always happy to meet new people, hear about interesting ideas,
            or just talk about what we&apos;re learning.
          </p>
        </div>
        <div className="contact-links">
          <a className="contact-email" href="mailto:rihan.lee@example.com">
            rihan.lee@example.com <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand" href="#home" aria-label="Back to top">JL<span>.</span></a>
      <p>Designed &amp; built with care by Rihan Lee.</p>
      <a className="back-to-top" href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
