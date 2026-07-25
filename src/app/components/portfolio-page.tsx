import { ThemeToggle } from "@/components/theme-toggle";
import type { PortfolioContent } from "@/content/types";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import ProjectCard from "./project-card";

const contacts = {
  email: "mailto:gustmrg@gmail.com",
  linkedin: "https://www.linkedin.com/in/gustmrg/",
  github: "https://github.com/gustmrg",
};

function JsonLd({ content }: { content: PortfolioContent }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://gustavomiranda.dev/#person",
        name: "Gustavo Miranda",
        url: `https://gustavomiranda.dev${content.path === "/" ? "" : content.path}`,
        sameAs: [contacts.github, contacts.linkedin],
        jobTitle:
          content.locale === "en"
            ? "Backend and Platform Engineer"
            : "Engenheiro Backend e de Plataforma",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Fortaleza",
          addressCountry: "BR",
        },
        knowsAbout: ["TypeScript", "C#", "Go", ".NET", "Docker", "Platform engineering"],
      },
      {
        "@type": "ItemList",
        name: content.work.title,
        itemListElement: content.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.summary,
            codeRepository: project.repositoryUrl,
            programmingLanguage: project.technologies,
            author: { "@id": "https://gustavomiranda.dev/#person" },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function NavigationLinks({ content }: { content: PortfolioContent }) {
  return (
    <>
      <a href="#work">{content.navigation.work}</a>
      <a href="#expertise">{content.navigation.expertise}</a>
      <a href="#writing">{content.navigation.writing}</a>
      <a href="#contact">{content.navigation.contact}</a>
    </>
  );
}

export function PortfolioPage({ content }: { content: PortfolioContent }) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <JsonLd content={content} />
      <a className="skip-link" href="#main-content">
        {content.navigation.skipToContent}
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <Link className="wordmark" href={content.path} aria-label="Gustavo Miranda">
            <span>Gustavo</span>
            <span>Miranda</span>
          </Link>

          <nav className="desktop-nav" aria-label={content.navigation.menu}>
            <NavigationLinks content={content} />
          </nav>

          <div className="header-actions">
            <Link
              className="language-link"
              href={content.alternatePath}
              hrefLang={content.locale === "en" ? "pt-BR" : "en"}
              aria-label={content.navigation.languageLabel}
            >
              {content.navigation.alternateLanguage}
            </Link>
            <ThemeToggle label={content.locale === "en" ? "Theme" : "Tema"} />
            <details className="mobile-menu">
              <summary>{content.navigation.menu}</summary>
              <nav aria-label={content.navigation.menu}>
                <NavigationLinks content={content} />
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-introduction">{content.hero.introduction}</p>
            <p className="hero-meta">{content.hero.location}</p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">
                {content.hero.primaryAction}
                <ArrowDown aria-hidden="true" size={17} />
              </a>
              <a className="text-link" href="#contact">
                {content.hero.secondaryAction}
                <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
          <div className="hero-note" aria-label={content.hero.systemLabel}>
            <p>{content.hero.systemLabel}</p>
            <div className="hero-trace" aria-hidden="true">
              {content.hero.systemTrace.map((step) => (
                <div className="hero-trace-step" key={step}>
                  <span>{step}</span>
                  <i />
                </div>
              ))}
            </div>
            <p>{content.hero.systemPrinciple}</p>
          </div>
        </section>

        <section className="section-shell ruled-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">{content.work.eyebrow}</p>
            <div>
              <h2 id="work-title">{content.work.title}</h2>
              <p>{content.work.introduction}</p>
            </div>
          </div>
          <div className="project-grid">
            {content.projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} labels={content.work} index={index} />
            ))}
          </div>
        </section>

        <section
          className="section-shell ruled-section"
          id="expertise"
          aria-labelledby="expertise-title"
        >
          <div className="section-heading">
            <p className="eyebrow">{content.expertise.eyebrow}</p>
            <div>
              <h2 id="expertise-title">{content.expertise.title}</h2>
              <p>{content.expertise.introduction}</p>
            </div>
          </div>
          <div className="expertise-grid">
            {content.expertise.groups.map((group, index) => (
              <article key={group.title}>
                <span className="expertise-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>
                  {group.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell ruled-section writing" id="writing" aria-labelledby="writing-title">
          <div>
            <p className="eyebrow">{content.writing.eyebrow}</p>
            <p className="writing-status">{content.writing.status}</p>
          </div>
          <div className="writing-copy">
            <h2 id="writing-title">{content.writing.title}</h2>
            <p>{content.writing.description}</p>
            <a href={content.writing.url} target="_blank" rel="noreferrer" className="primary-link">
              {content.writing.action}
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section className="section-shell ruled-section contact" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">{content.contact.eyebrow}</p>
          <div className="contact-copy">
            <h2 id="contact-title">{content.contact.title}</h2>
            <p>{content.contact.description}</p>
            <div className="contact-links">
              <a href={contacts.email}>
                <Mail aria-hidden="true" size={17} />
                {content.contact.emailLabel}
              </a>
              <a href={contacts.linkedin} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" size={17} />
                {content.contact.linkedinLabel}
              </a>
              <a href={contacts.github} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" size={17} />
                {content.contact.githubLabel}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <p>© {currentYear} Gustavo Miranda</p>
        <p>{content.footer}</p>
      </footer>
    </>
  );
}
