"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Code2, Compass, ExternalLink, Github, Linkedin, Mail, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { communityProjects, experience, personal, projects, skillGroups, type Project } from "@/lib/content";

function SpaceArt() {
  return (
    <div className="space-art" aria-hidden="true">
      <div className="space-grain"/>
      <div className="star star-one"/><div className="star star-two"/><div className="star star-three"/><div className="star star-four"/><div className="star star-five"/><div className="star star-six"/>
      <div className="orbit orbit-outer"/><div className="orbit orbit-middle"/><div className="orbit orbit-inner"/>
      <div className="planet-glow"/><div className="planet"/><div className="orbit-dot"/>
      <div className="art-coordinate top">51° 32′ 16.4″ N</div><div className="art-coordinate bottom">EXPLORATION IS A MINDSET / 001</div>
    </div>
  );
}

const nav = [
  {text:"About",href:"#about"},
  {text:"Work",href:"#work"},
  {text:"Community",href:"#community"},
  {text:"Experience",href:"#experience"},
  {text:"Expertise",href:"#expertise"},
  {text:"Contact",href:"#contact"}
];

export default function Home() {
  const [theme,setTheme]=useState<"dark"|"light">("dark");
  const [menuOpen,setMenuOpen]=useState(false);
  const [activeProject,setActiveProject]=useState<Project|null>(null);
  const [copied,setCopied]=useState(false);
  const [filter,setFilter]=useState<"All"|"Amazon"|"Earlier Work"|"Independent">("All");

  useEffect(()=>{document.documentElement.dataset.theme=theme;window.localStorage.setItem("sm-theme",theme);},[theme]);
  useEffect(()=>{
    document.body.style.overflow=activeProject?"hidden":"";
    return ()=>{document.body.style.overflow="";};
  },[activeProject]);
  useEffect(()=>{
    if(!activeProject) return;
    const keyDown=(event:KeyboardEvent)=>{if(event.key==="Escape")setActiveProject(null);};
    window.addEventListener("keydown",keyDown);
    return ()=>window.removeEventListener("keydown",keyDown);
  },[activeProject]);
  const visibleProjects=projects.filter(p=>filter==="All"||p.category===filter);
  async function copyEmail(){
    try{await navigator.clipboard.writeText(personal.email);setCopied(true);window.setTimeout(()=>setCopied(false),2400);}
    catch{window.location.href="mailto:"+personal.email;}
  }

  return (
    <main>
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Sandeep Monkolla, home"><span className="brand-symbol">S<span className="brand-dot">.</span>M</span><span className="wordmark-divider"/><span className="wordmark-label">SOFTWARE ENGINEER<br/>AND BUILDER</span></a>
          <nav aria-label="Main navigation" className="desktop-nav">{nav.map(item=><a key={item.href} href={item.href}>{item.text}</a>)}</nav>
          <div className="header-actions">
            <button className="icon-button" onClick={()=>setTheme(v=>v==="dark"?"light":"dark")} aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"} title="Toggle theme">{theme==="dark"?<Sun size={18}/>:<Moon size={18}/>}</button>
            <a className="header-connect" href={"mailto:"+personal.email}>Let&apos;s talk <ArrowUpRight size={15}/></a>
            <button className="icon-button mobile-menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen?<X size={21}/>:<Menu size={21}/>}</button>
          </div>
        </div>
        {menuOpen&&<nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(item=><a key={item.href} href={item.href} onClick={()=>setMenuOpen(false)}>{item.text}<ArrowUpRight size={16}/></a>)}</nav>}
      </header>

      <section id="top" className="hero container">
        <div className="hero-content">
          <div className="availability"><span className="availability-pulse"/><span>OPEN TO INTERESTING IDEAS & COLLABORATIONS</span></div>
          <div className="hero-overline">HELLO, I&apos;M SANDEEP MONKOLLA <span className="dash"/></div>
          <h1><span className="hero-line">Building</span><span className="hero-line text-outline">beyond</span><span className="hero-line">the <span className="gradient-word">known.</span></span></h1>
          <p className="hero-lede">I&apos;m a software engineer who enjoys turning complex problems into useful products. My work brings together <strong>React, TypeScript, AI and cloud engineering.</strong></p>
          <p className="hero-context"><span className="company-asterisk">✳</span> Currently working on financial technology at <strong>Amazon GFT</strong>.</p>
          <div className="hero-buttons"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={18}/></a><Link className="button button-outline" href="/resume">View resume <ArrowRight size={18}/></Link></div>
          <div className="hero-bottom"><div className="hero-social"><a aria-label="GitHub" href={personal.github} target="_blank" rel="noopener noreferrer"><Github size={18}/></a><a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/></a><a aria-label="Email" href={"mailto:"+personal.email}><Mail size={18}/></a></div><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={17}/></a></div>
        </div>
        <SpaceArt/>
      </section>

      <div className="statement-band"><div className="container statement-inner"><span>DESIGN WITH INTENT.</span><span className="statement-cross">✳</span><span>ENGINEER FOR SCALE.</span><span className="statement-cross">✳</span><span>STAY CURIOUS.</span></div></div>

      <section id="about" className="section container about-section">
        <div className="section-header"><span className="eyebrow"><span className="eyebrow-line"/> 01 / ABOUT ME</span></div>
        <div className="about-grid"><div><h2 className="section-title">Engineer by craft.<br/><span className="muted-title">Explorer by nature.</span></h2><div className="about-decoration"><Compass size={42} strokeWidth={1}/><span>ALWAYS IN BETA<br/>ALWAYS LEARNING</span></div></div><div className="about-copy"><p className="lead-copy">I&apos;m a software engineer based in Bengaluru with 5+ years of experience building web applications, from consumer-facing products to enterprise platforms.</p><p>I started with React and Node.js applications, moved into technical leadership and production engineering, and now work on AI-powered financial applications at Amazon.</p><p>Outside work, I build automation tools and help others shape software ideas. I like understanding the problem, sketching the flow and working through the technical details.</p><div className="about-meta"><div><span>BASED IN</span><strong>Bengaluru, India</strong></div><div><span>CURRENT FOCUS</span><strong>AI × Product Engineering</strong></div></div></div></div>
      </section>

      <section id="work" className="section work-section"><div className="container">
        <div className="section-top"><div><span className="eyebrow"><span className="eyebrow-line"/> 02 / SELECTED WORK</span><h2 className="section-title">Ideas into <span className="gradient-word">impact.</span></h2><p className="section-subtitle">Work across enterprise AI tools, earlier web applications and my own experiments.</p></div><div className="work-note">SELECTED<br/>PROJECTS <ArrowDownRight size={23}/></div></div>
        <div className="filters" aria-label="Project filter">{(["All","Amazon","Earlier Work","Independent"] as const).map(x=><button key={x} aria-pressed={filter===x} className={filter===x?"filter active":"filter"} onClick={()=>setFilter(x)}>{x} <span>{x==="All"?projects.length:projects.filter(p=>p.category===x).length}</span></button>)}</div>
        <div className="project-grid">{visibleProjects.map(project=><button className={"project-card accent-"+project.accent} key={project.id} onClick={()=>setActiveProject(project)} aria-label={"Read case study: "+project.title}><div className="project-art"><div className="project-grid-art"/><div className="project-symbol">{project.mark}</div><span className="project-art-serial">SELECTED / {project.number}</span><span className="project-art-arrow"><ArrowUpRight size={21}/></span></div><div className="project-body"><div className="project-kicker"><span>{project.category}</span><span>{project.number} / 0{projects.length}</span></div><h3>{project.title}</h3><p className="project-kind">{project.kind}</p><p className="project-summary">{project.summary}</p><div className="tech-tags">{project.stack.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div></div></button>)}</div>
        <p className="confidentiality"><Sparkles size={15}/> Work projects are summarized without sharing internal code or confidential information.</p>
      </div></section>


      <section id="community" className="section community-section"><div className="container">
        <div className="section-top"><div><span className="eyebrow"><span className="eyebrow-line"/> 03 / COMMUNITY & COLLABORATION</span>
        <h2 className="section-title">Ideas worth <span className="gradient-word">sharing.</span></h2>
        <p className="section-subtitle">Projects I&apos;ve helped shape outside work, from the first idea to product flows, architecture and development.</p></div>
        <span className="community-side">CREATIVE THINKING<br/>REAL-WORLD PROBLEMS<br/>COLLABORATIVE BUILDING</span></div>
        <div className="community-statement"><span className="community-glyph">✳</span><p>I came up with the ideas behind these projects and worked with others on their design and development. My involvement has included defining features, mapping user flows, reviewing architecture and helping with implementation.</p></div>
        <div className="community-grid">{communityProjects.map((project,i)=><article className="community-card" key={project.title}>
          <div className="community-card-top"><span>{String(i+1).padStart(2,"0")} / COMMUNITY</span><span className="community-spark">✦</span></div>
          <span className="community-kind">{project.kind}</span><h3>{project.title}</h3><p>{project.summary}</p>
          <div className="community-focus">{project.focus.map(f=><span key={f}>{f}</span>)}</div>
          <span className="community-phase">{project.phase}</span>
        </article>)}</div>
        <p className="community-privacy">These are collaborative projects. Descriptions reflect the concepts and work involved; private project materials are not shared.</p>
      </div></section>


      <section id="mshr-techbsol" className="section mshr-section">
        <div className="container">
          <span className="eyebrow"><span className="eyebrow-line"/> 04 / BUILDING SOMETHING OF MY OWN</span>
          <div className="mshr-layout">
            <div className="mshr-heading">
              <span className="mshr-kicker">INDEPENDENT INITIATIVE</span>
              <h2 className="section-title">MSHR <span className="gradient-word">TECHBSOL.</span></h2>
              <p className="mshr-tagline">Crafting Bold Tech That Helps.</p>
              <a className="mshr-profile" href="https://www.linkedin.com/company/mshrtechbsol/" target="_blank" rel="noopener noreferrer">View on LinkedIn <ArrowUpRight size={17}/></a>
            </div>
            <div className="mshr-body">
              <p className="mshr-lead">I started building MSHR TECHBSOL as a way to turn practical ideas into software and help others do the same.</p>
              <p>It is my independent digital solutions initiative, focused on shaping products for students, individuals and small businesses. The work ranges from figuring out what to build and designing user journeys to guiding development and solving technical problems.</p>
              <p>I enjoy the full process: understanding the need, creating a workable plan and helping an idea become an application that people can use.</p>
              <div className="mshr-focus">
                <div><span>01</span><strong>Product ideation</strong><small>Finding the problem and defining what to build</small></div>
                <div><span>02</span><strong>Design &amp; architecture</strong><small>Planning user flows and technical structure</small></div>
                <div><span>03</span><strong>Development support</strong><small>Building, reviewing and improving web applications</small></div>
              </div>
              <a className="mshr-work-link" href="#community">Explore community projects <ArrowRight size={17}/></a>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section container experience-section"><span className="eyebrow"><span className="eyebrow-line"/> 05 / THE JOURNEY</span><div className="section-top"><h2 className="section-title">Where I&apos;ve <span className="muted-title">been.</span></h2><span className="experience-side">BUILDING, SHIPPING & LEARNING<br/>ONE CHALLENGE AT A TIME</span></div>
        <div className="timeline">{experience.map((job,i)=><article className="timeline-row" key={job.company}><div className="timeline-number">0{i+1}</div><div className="timeline-date">{job.period}</div><div className="timeline-content"><h3>{job.role}</h3><div className="timeline-company"><BriefcaseBusiness size={15}/>{job.company}</div><p>{job.description}</p><div className="timeline-pills">{job.points.map(point=><span key={point}>{point}</span>)}</div></div><ArrowUpRight className="timeline-arrow" size={22}/></article>)}</div>
      </section>

      <section id="expertise" className="section expertise-section"><div className="container"><span className="eyebrow"><span className="eyebrow-line"/> 06 / HOW I BUILD</span><div className="section-top"><h2 className="section-title">My working <span className="gradient-word">toolkit.</span></h2><p className="section-subtitle expertise-intro">Technologies I use regularly, plus tools I&apos;ve explored in side projects.</p></div><div className="skill-grid">{skillGroups.map((group,i)=><div className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i+1} /</span>{i===0?<Code2 size={23}/>:i===1?<Compass size={23}/>:i===2?<BriefcaseBusiness size={23}/>:<Sparkles size={23}/>}</div><h3>{group.title}</h3><div className="skill-list">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div></section>

      <section className="section philosophy-section"><div className="container philosophy-inner"><span className="eyebrow"><span className="eyebrow-line"/> 07 / A LITTLE MORE PERSONAL</span><div className="quote-mark">“</div><blockquote>I&apos;m most energized by the problems that don&apos;t come with an instruction manual.</blockquote><div className="philosophy-footer"><div className="philosophy-icon"><Compass size={30} strokeWidth={1}/></div><p>I like learning by building, asking questions and improving things as I go.</p></div></div></section>

      <section id="contact" className="contact-section"><div className="container"><div className="contact-top"><span className="eyebrow"><span className="eyebrow-line"/> 08 / SAY HELLO</span><span className="contact-availability"><span className="availability-pulse"/> AVAILABLE FOR CONVERSATIONS</span></div><h2>Let&apos;s build<br/><span className="gradient-word">something meaningful.</span></h2><p>Have a role, product idea or technical challenge in mind? Get in touch.</p><div className="contact-actions"><a className="button button-primary" href={"mailto:"+personal.email+"?subject=Let's%20connect"}>Start a conversation <ArrowUpRight size={18}/></a><button className="button button-outline" onClick={copyEmail}>{copied?<Check size={18}/>:<Mail size={18}/>} {copied?"Email copied":"Copy email"}</button></div><div className="contact-email">{personal.email}</div></div></section>

      <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="footer-brand">S<span>.</span>M</a><span>© {new Date().getFullYear()} Sandeep Monkolla</span><div className="footer-links"><a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub <ExternalLink size={12}/></a><a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink size={12}/></a><a href="#top">Back to top ↑</a></div></div></footer>

      {activeProject&&<div className="modal-scrim" onClick={()=>setActiveProject(null)}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={e=>e.stopPropagation()}><button onClick={()=>setActiveProject(null)} className="modal-close" aria-label="Close case study"><X size={22}/></button><span className="eyebrow">SELECTED WORK / {activeProject.number}</span><h2 id="case-title">{activeProject.title}</h2><p className="modal-kind">{activeProject.kind} · {activeProject.category}</p><p className="modal-description">{activeProject.description}</p><h3>My contribution</h3><ul>{activeProject.contribution.map(item=><li key={item}><Check size={16}/><span>{item}</span></li>)}</ul><h3>Technologies</h3><div className="tech-tags modal-tech">{activeProject.stack.map(tag=><span key={tag}>{tag}</span>)}</div><button className="modal-bottom" onClick={()=>setActiveProject(null)}>Back to selected work <ArrowRight size={17}/></button></div></div>}
    </main>
  );
}
