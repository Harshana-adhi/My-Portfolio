import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Certificates } from "@/components/certificates";
import { ContactForm } from "@/components/contact-form";
import { Count, RotatingRole, ScrollReveal } from "@/components/interactive";
import { ProjectDeck } from "@/components/project-deck";
import { Services } from "@/components/services";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SkillWall } from "@/components/skill-wall";
import { Wave } from "@/components/wave";
import { SkillIcon } from "@/lib/skill-icons";
import { ToolIcon, toolColor } from "@/lib/tool-icons";
import { about, beyond, certifications, education, hero, projects, services, site, skills, toolkit, type Entry, type Project } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Letters are decorative copies; screen readers get the whole text once. */
function Letters({ words }: { words: string[] }) {
  let order = 0;
  return (
    <>
      <span className="sr-only">{words.join(" ")}</span>
      {words.map((word) => (
        <span key={word} className="word" aria-hidden>
          {[...word].map((letter, i) => (
            <span key={i} className="letter" style={{ "--i": order++ } as CSSProperties}><span>{letter}</span></span>
          ))}
        </span>
      ))}
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <Image src={site.heroImage} alt="" fill priority sizes="(max-width: 699px) 340vw, 100vw" />
      </div>
      <div className="wrap hero-text">
        <RotatingRole roles={hero.roles} />
        <h1 className="name"><Letters words={site.name} /></h1>
        <p className="intro large">{hero.intro}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#projects">View my projects<ArrowRight className="arrow" size={18} aria-hidden /></a>
          <a className="btn secondary" href={site.resume} download="Harshana Praveen CV.pdf"><Download size={18} aria-hidden />Download CV</a>
        </div>
        <div className="hero-icons">
          <a className="icon-btn" href={site.github} aria-label="GitHub" {...external}><Github size={20} aria-hidden /></a>
          <a className="icon-btn" href={site.linkedin} aria-label="LinkedIn" {...external}><Linkedin size={20} aria-hidden /></a>
          <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Email"><Mail size={20} aria-hidden /></a>
          <p className="available">Available for work</p>
        </div>
      </div>
    </section>
  );
}

function About() {
  const counters = [
    [projects.length, "projects built"],
    [skills.length, "skill areas"],
  ] as const;
  return (
    <section id="about" className="wrap section">
      <h2>About me</h2>
      <p className="lead">
        {about.lead.split(" ").map((word, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
      <div className="about-grid">
        <div className="about-copy">
          {about.paragraphs.map((p) => <p key={p} className="mb-5">{p}</p>)}
          <div className="counters">
            {counters.map(([value, label]) => (
              <div key={label}><Count to={value} /><span className="small">{label}</span></div>
            ))}
          </div>
        </div>
        <div className="about-tiles">
          <div className="about-tile tone heading"><h3>Where I&apos;m heading</h3><p>{about.heading}</p></div>
          <div className="about-tile interests">
            <h3>Technical interests</h3>
            <ul className="stickers">{about.interests.map((item, i) => <li key={item} className="tone" style={{ "--i": i } as CSSProperties}>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="project tone">
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tech" aria-label="Technologies">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="project-links">
          {project.live && (
            <a className="btn primary" href={project.live} aria-label={`Open live site: ${project.title}`} {...external}>Open live site<ArrowRight className="arrow" size={18} aria-hidden /></a>
          )}
          <a className="btn secondary" href={project.code} aria-label={`Code: ${project.title}`} {...external}><Github size={18} aria-hidden />Code</a>
        </div>
      </div>
      <div className="shot" style={{ "--focus": project.focus } as CSSProperties}>
        <Image {...project.image} alt={`Screenshot of ${project.title}`} sizes="(min-width: 700px) 900px, 200vw" />
        <details className="did">
          <summary>What I did<ChevronDown size={18} aria-hidden /></summary>
          <p>{project.did}</p>
        </details>
      </div>
    </li>
  );
}

function Timeline({ id, title, intro, entries }: { id: string; title: string; intro?: string; entries: Entry[] }) {
  return (
    <div id={id} className={id === "education" ? "wrap-end" : undefined}>
      <h2>{title}</h2>
      {intro && <p className="large journey-intro">{intro}</p>}
      <ol className="entries">
        {entries.map((entry) => (
          <li key={entry.title} className="entry">
            <h3>{entry.title}</h3>
            <span className="place">{entry.place}</span>
            <span className="small muted">{entry.meta}</span>
            {entry.detail && <p className="muted">{entry.detail}</p>}
            {entry.photos && (
              <div className="moments">
                {entry.photos.map(({ alt, ...photo }) => (
                  <div key={photo.src} className="moment" style={{ "--ratio": photo.width / photo.height } as CSSProperties}>
                    <Image {...photo} alt={alt} sizes="300px" />
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

// A skill listed under two areas appears once on the wall and lights up for both.
const wall = [...new Set(skills.flatMap(([, items]) => items))].map((name) => ({
  name,
  areas: skills.flatMap(([, items], i) => (items.includes(name) ? [i] : [])),
  icon: <SkillIcon name={name} />,
}));

const trail = "M80 0C10 90 10 170 80 240S150 400 80 480 10 700 80 800";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <ScrollReveal />
      <Hero />
      <About />

      <section id="services" className="wrap section">
        <h2>Services</h2>
        <Services services={services} />
      </section>

      <section id="skills" className="wrap section">
        <h2>Skills and technologies</h2>
        <SkillWall areas={skills.map(([area]) => area)} skills={wall} />
      </section>

      <section id="toolkit" className="band">
        <Wave />
        <div className="wrap">
          <h2>Toolkit</h2>
          <div className="toolkit">
            {toolkit.map(({ group, tools }, g) => (
              <div key={group} className="tool-group" style={{ "--g": g } as CSSProperties}>
                <h3>{group}</h3>
                <ul>
                  {tools.map(([name, detail], i) => (
                    <li key={name} className="tool" style={{ "--i": i, "--brand": toolColor(name) } as CSSProperties}>
                      <span className="tool-logo"><ToolIcon name={name} /></span>
                      <strong>{name}</strong>
                      <span className="tool-detail">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Wave flip />
      </section>

      <section id="projects" className="section">
        <ProjectDeck titles={projects.map((project) => project.title)}>
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </ProjectDeck>
        <div className="wrap">
          <a className="btn secondary all" href={`${site.github}?tab=repositories`} {...external}>All projects on GitHub<ArrowRight className="arrow" size={18} aria-hidden /></a>
        </div>
      </section>

      {certifications.length > 0 && (
        <section id="certifications" className="wrap section">
          <h2>Certifications</h2>
          <Certificates items={certifications} />
        </section>
      )}

      <section className="wrap section journey">
        <svg className="trail" viewBox="0 0 160 800" preserveAspectRatio="none" aria-hidden>
          <path d={trail} />
          <path d={trail} className="drawn" />
        </svg>
        <Timeline id="beyond-coding" title="Beyond coding" intro={beyond.intro} entries={beyond.entries} />
        <Timeline id="education" title="Education" entries={education} />
      </section>

      <section id="contact" className="band finale">
        <Wave />
        <div className="wrap">
          <h2 className="shout"><Letters words={["Let's", "build", "something", "great !"]} /></h2>
          <p className="large shout-note">Have an idea or an opportunity? Contact me and I&apos;ll get back to you.</p>
          <div className="contact-grid">
            <div>
              <ul className="contact-links">
                <li><a href={`mailto:${site.email}`}><Mail size={20} aria-hidden />{site.email}</a></li>
                <li><a href={site.github} {...external}><Github size={20} aria-hidden />{site.github.replace("https://", "")}</a></li>
                <li><a href={site.linkedin} {...external}><Linkedin size={20} aria-hidden />{site.linkedin.replace("https://www.", "")}</a></li>
              </ul>
            </div>
            <ContactForm email={site.email} />
            <a className="cv" href={site.resume} download="Harshana Praveen CV.pdf">
              <span className="cv-sheet" aria-hidden><b>{site.name.join(" ")}</b><i /><i /><i /><i /></span>
              <span className="cv-pocket">
                <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden><path d="M0 14C50 -8 95 34 150 18S250 -4 300 14V100H0Z" /></svg>
                <span>Download my CV<small>PDF, 3 pages</small></span>
                <span className="cv-icon"><Download size={20} aria-hidden /></span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
