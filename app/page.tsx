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
          <p className="hero-lede">Software engineer with a curiosity for what&apos;s next. I build thoughtful digital products at the intersection of <strong>frontend engineering, AI and cloud.</strong></p>
          <p className="hero-context"><span className="company-asterisk">✳</span> Currently engineering financial technology experiences at <strong>Amazon</strong>.</p>
          <div className="hero-buttons"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={18}/></a><Link className="button button-outline" href="/resume">View resume <ArrowRight size={18}/></Link></div>
          <div className="hero-bottom"><div className="hero-social"><a aria-label="GitHub" href={personal.github} target="_blank" rel="noopener noreferrer"><Github size={18}/></a><a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/></a><a aria-label="Email" href={"mailto:"+personal.email}><Mail size={18}/></a></div><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDownRight size={17}/></a></div>
        </div>
        <SpaceArt/>
      </section>

      <div className="statement-band"><div className="container statement-inner"><span>DESIGN WITH INTENT.</span><span className="statement-cross">✳</span><span>ENGINEER FOR SCALE.</span><span className="statement-cross">✳</span><span>STAY CURIOUS.</span></div></div>

      <section id="about" className="section container about-section">
        <div className="section-header"><span className="eyebrow"><span className="eyebrow-line"/> 01 / ABOUT ME</span></div>
        <div className="about-grid"><div><h2 className="section-title">Engineer by craft.<br/><span className="muted-title">Explorer by nature.</span></h2><div className="about-decoration"><Compass size={42} strokeWidth={1}/><span>ALWAYS IN BETA<br/>ALWAYS LEARNING</span></div></div><div className="about-copy"><p className="lead-copy">I&apos;m a software engineer based in Bengaluru, India, with 5+ years of experience creating digital experiences that make complex systems feel simple.</p><p>My work spans frontend architecture, enterprise financial tools, AI-powered applications and full-stack product engineering. I enjoy taking an idea from early questions to a polished, useful experience.</p><p>Outside day-to-day engineering, I experiment with automation and new product ideas. I believe the best solutions come from the courage to explore the unfamiliar.</p><div className="about-meta"><div><span>BASED IN</span><strong>Bengaluru, India</strong></div><div><span>CURRENT FOCUS</span><strong>AI × Product Engineering</strong></div></div></div></div>
      </section>

      <section id="work" className="section work-section"><div className="container">
        <div className="section-top"><div><span className="eyebrow"><span className="eyebrow-line"/> 02 / SELECTED WORK</span><h2 className="section-title">Ideas into <span className="gradient-word">impact.</span></h2><p className="section-subtitle">From early React products to enterprise AI systems and independent experiments — a wider view of what I have built.</p></div><div className="work-note">A FEW THINGS<br/>I&apos;VE BEEN BUILDING <ArrowDownRight size={23}/></div></div>
        <div className="filters" aria-label="Project filter">{(["All","Amazon","Earlier Work","Independent"] as const).map(x=><button key={x} aria-pressed={filter===x} className={filter===x?"filter active":"filter"} onClick={()=>setFilter(x)}>{x} <span>{x==="All"?projects.length:projects.filter(p=>p.category===x).length}</span></button>)}</div>
        <div className="project-grid">{visibleProjects.map(project=><button className={"project-card accent-"+project.accent} key={project.id} onClick={()=>setActiveProject(project)} aria-label={"Read case study: "+project.title}><div className="project-art"><div className="project-grid-art"/><div className="project-symbol">{project.mark}</div><span className="project-art-serial">SELECTED / {project.number}</span><span className="project-art-arrow"><ArrowUpRight size={21}/></span></div><div className="project-body"><div className="project-kicker"><span>{project.category}</span><span>{project.number} / 0{projects.length}</span></div><h3>{project.title}</h3><p className="project-kind">{project.kind}</p><p className="project-summary">{project.summary}</p><div className="tech-tags">{project.stack.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div></div></button>)}</div>
        <p className="confidentiality"><Sparkles size={15}/> Professional case studies describe my contributions at a high level and intentionally exclude confidential implementation details.</p>
      </div></section>


      <section id="community" className="section community-section"><div className="container">
        <div className="section-top"><div><span className="eyebrow"><span className="eyebrow-line"/> 03 / COMMUNITY & COLLABORATION</span>
        <h2 className="section-title">Ideas worth <span className="gradient-word">sharing.</span></h2>
        <p className="section-subtitle">Outside formal roles, I help turn other people&apos;s projects into workable product concepts, user journeys and software experiences.</p></div>
        <span className="community-side">CREATIVE THINKING<br/>REAL-WORLD PROBLEMS<br/>COLLABORATIVE BUILDING</span></div>
        <div className="community-statement"><span className="community-glyph">✳</span><p>These collaborations began with ideas I originated and developed with others. My contributions include ideation, product and UX design, architecture discussions and hands-on development support. They are <strong>not presented as solo-built or independently launched products.</strong></p></div>
        <div className="community-grid">{communityProjects.map((project,i)=><article className="community-card" key={project.title}>
          <div className="community-card-top"><span>{String(i+1).padStart(2,"0")} / COMMUNITY</span><span className="community-spark">✦</span></div>
          <span className="community-kind">{project.kind}</span><h3>{project.title}</h3><p>{project.summary}</p>
          <div className="community-focus">{project.focus.map(f=><span key={f}>{f}</span>)}</div>
          <span className="community-phase">{project.phase}</span>
        </article>)}</div>
        <p className="community-privacy">Project descriptions are based on collaboration notes and design materials. Source documents, private credentials and client information are intentionally not published.</p>
      </div></section>

      <section id="experience" className="section container experience-section"><span className="eyebrow"><span className="eyebrow-line"/> 04 / THE JOURNEY</span><div className="section-top"><h2 className="section-title">Where I&apos;ve <span className="muted-title">been.</span></h2><span className="experience-side">BUILDING, SHIPPING & LEARNING<br/>ONE CHALLENGE AT A TIME</span></div>
        <div className="timeline">{experience.map((job,i)=><article className="timeline-row" key={job.company}><div className="timeline-number">0{i+1}</div><div className="timeline-date">{job.period}</div><div className="timeline-content"><h3>{job.role}</h3><div className="timeline-company"><BriefcaseBusiness size={15}/>{job.company}</div><p>{job.description}</p><div className="timeline-pills">{job.points.map(point=><span key={point}>{point}</span>)}</div></div><ArrowUpRight className="timeline-arrow" size={22}/></article>)}</div>
      </section>

      <section id="expertise" className="section expertise-section"><div className="container"><span className="eyebrow"><span className="eyebrow-line"/> 05 / HOW I BUILD</span><div className="section-top"><h2 className="section-title">My working <span className="gradient-word">toolkit.</span></h2><p className="section-subtitle expertise-intro">The technologies I use to connect ideas, systems and people.</p></div><div className="skill-grid">{skillGroups.map((group,i)=><div className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i+1} /</span>{i===0?<Code2 size={23}/>:i===1?<Compass size={23}/>:i===2?<BriefcaseBusiness size={23}/>:<Sparkles size={23}/>}</div><h3>{group.title}</h3><div className="skill-list">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div></section>

      <section className="section philosophy-section"><div className="container philosophy-inner"><span className="eyebrow"><span className="eyebrow-line"/> 06 / A LITTLE MORE PERSONAL</span><div className="quote-mark">“</div><blockquote>I&apos;m most energized by the problems that don&apos;t come with an instruction manual.</blockquote><div className="philosophy-footer"><div className="philosophy-icon"><Compass size={30} strokeWidth={1}/></div><p>Curiosity is the starting point. Craft, collaboration and continuous learning make the difference.</p></div></div></section>

      <section id="contact" className="contact-section"><div className="container"><div className="contact-top"><span className="eyebrow"><span className="eyebrow-line"/> 07 / SAY HELLO</span><span className="contact-availability"><span className="availability-pulse"/> AVAILABLE FOR CONVERSATIONS</span></div><h2>Let&apos;s build<br/><span className="gradient-word">something meaningful.</span></h2><p>Have an interesting challenge, an opportunity or an idea worth exploring? I&apos;d love to hear about it.</p><div className="contact-actions"><a className="button button-primary" href={"mailto:"+personal.email+"?subject=Let's%20connect"}>Start a conversation <ArrowUpRight size={18}/></a><button className="button button-outline" onClick={copyEmail}>{copied?<Check size={18}/>:<Mail size={18}/>} {copied?"Email copied":"Copy email"}</button></div><div className="contact-email">{personal.email}</div></div></section>

      <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="footer-brand">S<span>.</span>M</a><span>MADE WITH CURIOSITY · © {new Date().getFullYear()} SANDEEP MONKOLLA</span><div className="footer-links"><a href={personal.github} target="_blank" rel="noopener noreferrer">GitHub <ExternalLink size={12}/></a><a href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLink size={12}/></a><a href="#top">Back to top ↑</a></div></div></footer>

      {activeProject&&<div className="modal-scrim" onClick={()=>setActiveProject(null)}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={e=>e.stopPropagation()}><button onClick={()=>setActiveProject(null)} className="modal-close" aria-label="Close case study"><X size={22}/></button><span className="eyebrow">SELECTED WORK / {activeProject.number}</span><h2 id="case-title">{activeProject.title}</h2><p className="modal-kind">{activeProject.kind} · {activeProject.category}</p><p className="modal-description">{activeProject.description}</p><h3>My contribution</h3><ul>{activeProject.contribution.map(item=><li key={item}><Check size={16}/><span>{item}</span></li>)}</ul><h3>Technologies</h3><div className="tech-tags modal-tech">{activeProject.stack.map(tag=><span key={tag}>{tag}</span>)}</div><button className="modal-bottom" onClick={()=>setActiveProject(null)}>Back to selected work <ArrowRight size={17}/></button></div></div>}
    </main>
  );
}
