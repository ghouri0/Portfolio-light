'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MapPin, Download, Check } from 'lucide-react';

const projects = [
  { n:'01', name:'CraftNest', type:'Marketplace', desc:'A multi-vendor marketplace for independent makers, with one checkout, automated seller splits and escrow-style payment handling.', stack:['Next.js','Node.js','Express','MongoDB','Stripe Connect'], tint:'mint', mark:'C', link:'#contact' },
  { n:'02', name:'HireMate', type:'AI · Career', desc:'An AI-powered career companion for resume analysis, tailored cover letters and realistic mock interview practice.', stack:['Next.js','Node.js','MongoDB','OpenAI'], tint:'lavender', mark:'H', link:'#contact' },
  { n:'03', name:'TripMind', type:'AI · Travel', desc:'A collaborative trip planner that creates cost-aware itineraries and helps groups vote on plans and split expenses.', stack:['Next.js','GraphQL','MongoDB','OpenAI'], tint:'peach', mark:'T', link:'#contact' },
  { n:'04', name:'Safra Travel', type:'Travel platform', desc:'A travel experience combining trip planning, curated guides, social sharing and personalized destination recommendations.', stack:['Next.js','Redux','Node.js','OpenAI'], tint:'blue', mark:'S', link:'#contact' },
  { n:'05', name:'Modelhaus', type:'Social platform', desc:'A platform connecting models and clients through real-time chat, bookings, contracts and secure payment workflows.', stack:['Next.js','Express','MySQL','Socket.io'], tint:'yellow', mark:'M', link:'#contact' },
  { n:'06', name:'Sports Visualization', type:'Data platform', desc:'A sports graphics platform that transforms live data into social-ready visuals with templates and campaign tools.', stack:['React','TypeScript','Express','MySQL'], tint:'rose', mark:'↗', link:'#contact' },
];
const skillGroups = [
  { title:'Frontend', desc:'Interfaces & experiences', skills:['React','Next.js','TypeScript','JavaScript','Tailwind CSS','Material UI','Redux'] },
  { title:'Backend', desc:'APIs & application logic', skills:['Node.js','NestJS','Express.js','REST APIs','GraphQL','Socket.io','JWT & RBAC'] },
  { title:'Databases', desc:'Data modelling & storage', skills:['MongoDB','PostgreSQL','MySQL','Redis','Supabase','Prisma','Sequelize'] },
  { title:'Integrations', desc:'Payments & AI features', skills:['OpenAI API','Stripe','Stripe Connect','Revolut','Cloudinary','Mapbox'] },
];
const experience = [
  { role:'Software Engineer I', company:'Altaurux', date:'Jun 2023 — Present', place:'Islamabad, Pakistan', points:['Built full-stack product features using React, Next.js and Node.js.','Worked on GraphQL APIs, payment integrations and AI-powered product features.','Improved frontend performance and supported deployment workflows.'] },
];
function SectionHeading({eyebrow,title,copy}:{eyebrow:string;title:string;copy?:string}) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div> }
export default function Home() {
  const [menuOpen,setMenuOpen] = useState(false);
  const nav = [['About','#about'],['Work','#work'],['Experience','#experience'],['Skills','#skills'],['Contact','#contact']];
  return <main>
    <header className="site-header"><a className="brand" href="#top"><span className="brand-mark">MA</span><span>Muhammad Ali<small>FULL STACK DEVELOPER</small></span></a>
      <nav className={menuOpen?'nav nav-open':'nav'}>{nav.map(([label,href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="mailto:alimuhammadghouri0@gmail.com">Let's talk <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>
    <section className="hero section-wrap" id="top">
      <motion.div className="hero-copy" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
        <div className="availability"><span/> AVAILABLE FOR SELECT OPPORTUNITIES</div>
        <p className="hero-kicker">Hello, I'm Muhammad Ali</p>
        <h1>I build digital<br/><em>products that work.</em></h1>
        <p className="hero-description">Full Stack Developer focused on building useful, reliable web applications — from polished interfaces to APIs, integrations and AI-powered features.</p>
        <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowRight size={17}/></a><a className="text-link" href="mailto:alimuhammadghouri0@gmail.com">Get in touch <ArrowUpRight size={16}/></a></div>
        <div className="hero-meta"><span><MapPin size={15}/> Rawalpindi, Pakistan</span><span>React · Next.js · Node.js</span></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}}>
        <div className="visual-top"><span>BUILDING WITH INTENTION</span><span>01 / 04</span></div>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-core"><span>MA</span><small>FULL STACK<br/>DEVELOPER</small></div>
        <div className="float-tag tag-one">⌘ Thoughtful UI</div><div className="float-tag tag-two">{`{ clean_code }`}</div><div className="float-tag tag-three">✳ Product mindset</div>
        <div className="visual-bottom"><span>DESIGN</span><i/><span>ENGINEER</span><i/><span>DELIVER</span></div>
      </motion.div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>
    <section className="intro-strip"><div className="section-wrap strip-inner"><span>WHAT I DO</span><p>I turn complex requirements into <strong>clear, maintainable software</strong> that feels simple to use.</p><span>01 — 06</span></div></section>
    <section className="section-wrap section-block" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering with a product mindset."/><div className="about-grid"><p className="about-lead">I enjoy working across the stack — understanding the problem, shaping the architecture and refining the details that make a product dependable.</p><div className="about-detail"><p>With 3+ years of experience, I build production-oriented applications using the JavaScript ecosystem. My work has included marketplaces, travel products, real-time communication, payment workflows and AI integrations.</p><p>I value clear communication, practical decisions and code that teams can confidently maintain.</p><div className="stat-row"><div><strong>3+</strong><span>Years of experience</span></div><div><strong>06</strong><span>Selected projects</span></div><div><strong>IBM</strong><span>Certified developer</span></div></div></div></div></section>
    <section className="section-wrap section-block" id="work"><SectionHeading eyebrow="SELECTED WORK · 2023—2026" title="A few things I've worked on." copy="A selection of products, platforms and experiments across different problem spaces."/><div className="project-grid">{projects.map((p,i)=><motion.article className="project-card" key={p.name} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:(i%2)*.08}}><div className={`project-art ${p.tint}`}><span className="project-number">{p.n} / 06</span><span className="project-monogram">{p.mark}</span><span className="art-caption">{p.type.toUpperCase()}</span></div><div className="project-content"><div className="project-title-row"><div><span className="eyebrow">{p.type}</span><h3>{p.name}</h3></div><a href={p.link} aria-label={`Discuss ${p.name}`}><ArrowUpRight size={19}/></a></div><p>{p.desc}</p><div className="tag-list">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></motion.article>)}</div></section>
    <section className="experience-section" id="experience"><div className="section-wrap section-block"><SectionHeading eyebrow="THE JOURNEY SO FAR" title="Experience that keeps me curious."/><div className="experience-list">{experience.map((job,i)=><div className="experience-item" key={job.company}><div className="experience-date">0{i+1} <span>{job.date}</span></div><div className="experience-main"><div className="experience-title"><div><h3>{job.role}</h3><p>{job.company} <span>·</span> {job.place}</p></div><span className="experience-index">0{i+1}</span></div><ul>{job.points.map(point=><li key={point}>{point}</li>)}</ul></div></div>)}</div></div></section>
    <section className="section-wrap section-block" id="skills"><SectionHeading eyebrow="MY TOOLKIT" title="Tools for thoughtful work." copy="The technologies I use to turn ideas into dependable products."/><div className="skills-grid">{skillGroups.map((g,i)=><div className="skill-card" key={g.title}><span className="skill-index">0{i+1}</span><h3>{g.title}</h3><p>{g.desc}</p><div className="skill-tags">{g.skills.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></section>
    <section className="education-section"><div className="section-wrap education-grid"><div><span className="eyebrow">EDUCATION & LEARNING</span><h2>Always learning.<br/><em>Always building.</em></h2></div><div className="education-items"><div><span>2019 — 2023</span><h3>BS Software Engineering</h3><p>COMSATS University, Islamabad</p></div><div><span>2016 — 2018</span><h3>Intermediate · Computer Science</h3><p>Punjab College, Rawalpindi</p></div><div><span>JUL — SEP 2026</span><h3>IBM Full-Stack JavaScript Developer</h3><p>IBM · Coursera</p></div></div></div></section>
    <section className="section-wrap contact-section" id="contact"><div className="contact-panel"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's make<br/><em>something useful.</em></h2><p>I'm open to full-stack opportunities, collaborative projects and interesting product challenges.</p></div><div className="contact-actions"><a className="button button-light" href="mailto:alimuhammadghouri0@gmail.com"><Mail size={17}/> Say hello <ArrowUpRight size={16}/></a><span>alimuhammadghouri0@gmail.com</span><div className="social-links"><a href="https://github.com/ghouri0" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/muhammad-ali1122/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div></div></div></section>
    <footer className="site-footer section-wrap"><a className="brand" href="#top"><span className="brand-mark">MA</span><span>Muhammad Ali<small>FULL STACK DEVELOPER</small></span></a><span>© {new Date().getFullYear()} Muhammad Ali</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
