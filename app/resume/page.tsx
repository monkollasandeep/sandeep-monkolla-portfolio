"use client";

import Link from "next/link";
import { ArrowLeft, Github, Linkedin, Mail, Printer } from "lucide-react";
import { communityProjects, experience, personal, projects, skillGroups } from "@/lib/content";

const featuredIds = ["aida", "fintalk", "obituary-writer", "magicops", "oneportal"];
const featured = featuredIds.flatMap(id => projects.filter(project => project.id === id));
const communityNames = ["HoldMyPlace", "Blood Guard", "DigiSmart Market", "EndShelf", "OneApplication"];
const showcasedCommunity = communityNames.flatMap(name => communityProjects.filter(project => project.title === name));

export default function Resume() {
  return (
    <main className="resume-page">
      <div className="resume-toolbar">
        <Link href="/"><ArrowLeft size={17} /> Back to portfolio</Link>
        <button type="button" onClick={() => window.print()}><Printer size={17} /> Print / Save PDF</button>
      </div>
      <article className="resume-sheet">
        <header>
          <div>
            <p className="resume-kicker">SOFTWARE ENGINEER · BENGALURU, INDIA</p>
            <h1>Sandeep Monkolla</h1>
            <p>React · TypeScript · Full-stack development · AWS</p>
          </div>
          <div className="resume-contact">
            <a href={"mailto:" + personal.email}><Mail size={13} />{personal.email}</a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={13} />linkedin.com/in/monkolla-sandeep</a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer"><Github size={13} />github.com/monkollasandeep</a>
          </div>
        </header>

        <section>
          <h2>PROFILE</h2>
          <p>Software engineer with 5+ years of experience building React and TypeScript applications. Currently working with Amazon&apos;s Global Financial Technology team on AI-powered financial products, micro-frontends, GraphQL integrations and AWS deployments. Earlier work includes consumer web applications, Node.js APIs, production support and technical leadership.</p>
        </section>

        <section>
          <h2>PROFESSIONAL EXPERIENCE</h2>
          {experience.map(job => (
            <div className="resume-entry" key={job.company}>
              <div className="resume-entry-head">
                <h3>{job.role}</h3><span>{job.period}</span>
              </div>
              <strong>{job.company}</strong>
              <p>{job.description}</p>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>SELECTED WORK</h2>
          {featured.map(project => (
            <div className="resume-project" key={project.id}>
              <strong>{project.title} <span className="resume-project-category">· {project.category}</span></strong>
              <p>{project.summary}</p>
              <p className="resume-project-tech">{project.stack.slice(0,4).join(" · ")}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>COMMUNITY & COLLABORATIVE PROJECTS</h2>
          <p>I have originated software ideas and worked with others on product flows, UX, technical planning and development. Examples include:</p>
          <div className="resume-community">{showcasedCommunity.map(project => (
            <p key={project.title}><strong>{project.title}:</strong> {project.kind.toLowerCase()}.</p>
          ))}</div>
        </section>

        <section>
          <h2>TECHNICAL SKILLS</h2>
          <div className="resume-skills">{skillGroups.map(group => (
            <p key={group.title}><strong>{group.title}:</strong> {group.items.join(", ")}</p>
          ))}</div>
        </section>

        <section>
          <h2>EDUCATION & CERTIFICATION</h2>
          <p><strong>B.E., Computer Science and Engineering</strong> — Saveetha University, 2017–2021 · CGPA 9.37</p>
          <p>Gold Medalist &amp; Best Outgoing Student, CSE (2021) · Microsoft Azure Fundamentals</p>
        </section>
      </article>
    </main>
  );
}
