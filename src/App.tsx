import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Brain,
  Database,
  Globe,
  Code2,
  Cpu,
  Wrench,
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  Users,
  Rocket,
  Briefcase,
  GraduationCap,
  Bot,
  ScanSearch,
  Languages,
  AudioWaveform,
  Radio,
  Hotel,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { ParticleBackground } from './components/ParticleBackground';
import { portfolioData } from './data';
import type { Project } from './data';

function LinkedinIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function GithubIcon({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}


const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 56 }}>
      <div className="glow-divider" />
      <Reveal>
        <h2 className="section-heading">
          <span className="gradient-text">{title}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="section-sub">{subtitle}</p>
      </Reveal>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.35s ease',
        background: scrolled ? 'rgba(7,7,20,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(168,85,247,0.12)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px' }}>
        <a href="#home" style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.02em' }}>
          <span className="gradient-text">TS</span>
          <span style={{ color: '#e8e8f0' }}>.</span>
        </a>
        <div className="nav-links" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{ color: '#cfcfe0', fontSize: '0.92rem', letterSpacing: '0.02em', transition: 'color 0.25s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#e879f9')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#cfcfe0')}
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          style={{ display: 'none', color: '#e8e8f0', padding: 6, background: 'transparent', border: 'none' }}
        >
          <div style={{ width: 24, height: 2, background: '#c084fc', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 24, height: 2, background: '#c084fc', marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 24, height: 2, background: '#c084fc', borderRadius: 2 }} />
        </button>
      </div>
      {open && (
        <div className="nav-mobile" style={{ padding: '10px 24px 24px', background: 'rgba(7,7,20,0.96)', borderBottom: '1px solid rgba(168,85,247,0.15)' }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ display: 'block', padding: '12px 0', color: '#d8d8ea', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
      <style>{`
        @media (max-width: 820px) {
          .nav-links { display: none !important; }
          .nav-toggle { display: block !important; }
        }
        @media (min-width: 821px) {
          .nav-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero() {
  const { name, title, tagline, heroSpecialties, heroDomains } = portfolioData;
  const domainIcon = (icon: string) => {
    const props = { size: 28, color: '#e9d5ff' };
    if (icon === 'brain') return <Brain {...props} />;
    if (icon === 'data') return <Database {...props} />;
    return <Globe {...props} />;
  };
  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '120px 24px 80px', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{ position: 'absolute', top: '10%', left: '15%', width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.28) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div aria-hidden="true" style={{ position: 'absolute', bottom: '10%', right: '10%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.22) 0%, transparent 70%)', filter: 'blur(50px)' }} />
      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          style={{ display: 'inline-block', padding: '8px 18px', borderRadius: 999, border: '1px solid rgba(168,85,247,0.35)', background: 'rgba(168,85,247,0.08)', color: '#d8b4fe', fontSize: '0.85rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 28 }}>
          Welcome to my portfolio
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
          style={{ fontSize: 'clamp(2.6rem, 8vw, 5.6rem)', lineHeight: 1.05, fontWeight: 700, margin: '0 0 20px', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          <span className="gradient-text">{name}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          style={{ fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)', color: '#d4d4e4', maxWidth: 760, margin: '0 auto 36px', lineHeight: 1.8 }}>
          {tagline}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 22, marginBottom: 36, flexWrap: 'wrap' }}>
          {heroDomains.map((d, i) => (
            <div key={d.label} style={{ textAlign: 'center' }}>
              <div style={{ width: 74, height: 74, borderRadius: '50%', background: 'linear-gradient(180deg, rgba(168,85,247,0.25), rgba(236,72,153,0.15))', border: '1px solid rgba(192,132,252,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', boxShadow: '0 0 30px rgba(168,85,247,0.25), inset 0 0 20px rgba(168,85,247,0.1)', transform: `translateY(${i === 1 ? -8 : 0}px)` }}>
                {domainIcon(d.icon)}
              </div>
              <span style={{ fontSize: '0.72rem', color: '#c4b5d6', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{d.label}</span>
            </div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
          <p style={{ fontSize: '1.4rem', fontWeight: 600, color: '#fff', marginBottom: 14, fontFamily: 'Space Grotesk' }}>{title}</p>
          <p style={{ color: '#b8a9d4', fontSize: '1rem', display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', alignItems: 'center' }}>
            {heroSpecialties.map((s, i) => (
              <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#d8b4fe' }}>{s}</span>
                {i < heroSpecialties.length - 1 && <span style={{ color: '#ec4899', fontSize: '0.7rem' }}>◆</span>}
              </span>
            ))}
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} style={{ marginTop: 54, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#projects" style={{ padding: '14px 32px', borderRadius: 10, background: 'linear-gradient(135deg, #7c3aed, #db2777)', color: '#fff', fontWeight: 600, fontSize: '0.95rem', boxShadow: '0 10px 30px rgba(168,85,247,0.35)', transition: 'transform 0.25s, box-shadow 0.25s', display: 'inline-flex', alignItems: 'center', gap: 8 }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 36px rgba(168,85,247,0.45)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(168,85,247,0.35)'; }}>
            Explore My Work <ArrowUpRight size={18} />
          </a>
          <a href="#contact" style={{ padding: '14px 32px', borderRadius: 10, border: '1px solid rgba(168,85,247,0.5)', color: '#e9d5ff', fontWeight: 600, fontSize: '0.95rem', background: 'rgba(168,85,247,0.06)', transition: 'all 0.25s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.background = 'rgba(168,85,247,0.14)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(168,85,247,0.06)'; }}>
            Let's Connect
          </a>
        </motion.div>
        <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}
          style={{ display: 'inline-flex', marginTop: 56, color: '#a78bfa', alignItems: 'center', gap: 6, fontSize: '0.8rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown size={22} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}

function About() {
  const { about } = portfolioData;
  const traitIcon = (icon: string) => {
    const p = { size: 20, color: '#f0abfc' };
    if (icon === 'spark') return <Sparkles {...p} />;
    if (icon === 'users') return <Users {...p} />;
    return <Rocket {...p} />;
  };
  return (
    <section id="about" className="section-pad" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeading title="About Me" subtitle="A glimpse into who I am, what I build, and what drives me." />
        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 380px) 1fr', gap: 48, alignItems: 'center' }}>
          <Reveal>
            <div style={{ position: 'relative', maxWidth: 360, margin: '0 auto' }}>
              <div style={{ position: 'absolute', inset: -8, borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7, #ec4899, #6366f1)', filter: 'blur(18px)', opacity: 0.55 }} />
              <div style={{ position: 'relative', borderRadius: '50%', padding: 6, background: 'linear-gradient(135deg, #c084fc, #ec4899, #818cf8)' }}>
                <div style={{ borderRadius: '50%', overflow: 'hidden', background: '#1a1330', aspectRatio: '1 / 1' }}>
                  <img src={about.photo} alt="Thrusha S Shetty portrait placeholder" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>
              <div style={{ position: 'absolute', bottom: 18, right: 10, background: 'rgba(10,10,25,0.9)', border: '1px solid rgba(168,85,247,0.4)', padding: '10px 16px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8, backdropFilter: 'blur(8px)' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80' }} />
                <span style={{ fontSize: '0.78rem', color: '#e9d5ff' }}>Open to opportunities</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <p style={{ color: '#f0abfc', fontWeight: 600, letterSpacing: '0.06em', marginBottom: 10, fontSize: '0.95rem' }}>Hello, I'm Thrusha</p>
              <h3 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', lineHeight: 1.25, margin: '0 0 20px', color: '#f5f3ff', fontFamily: 'Space Grotesk' }}>{about.headline}</h3>
              {about.paragraphs.map((p, i) => (
                <p key={i} style={{ color: '#c9c9d8', lineHeight: 1.9, marginBottom: 16, fontSize: '1rem' }}>{p}</p>
              ))}
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', margin: '28px 0' }}>
                {about.traits.map((t) => (
                  <div key={t.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 10, background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)' }}>
                    {traitIcon(t.icon)}
                    <span style={{ fontSize: '0.88rem', color: '#e9d5ff' }}>{t.label}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: '18px 22px', borderLeft: '3px solid #c084fc', background: 'rgba(168,85,247,0.06)', borderRadius: '0 10px 10px 0', color: '#d8c8f0', fontStyle: 'italic', lineHeight: 1.8 }}>
                {about.quote}
              </div>
            </div>
          </Reveal>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .about-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function projectIcon(icon: string, color: string) {
  const p = { size: 24, color };
  switch (icon) {
    case 'scan': return <ScanSearch {...p} />;
    case 'languages': return <Languages {...p} />;
    case 'audio': return <AudioWaveform {...p} />;
    case 'radio': return <Radio {...p} />;
    case 'hotel': return <Hotel {...p} />;
    case 'globe': return <Globe {...p} />;
    default: return <Code2 {...p} />;
  }
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <motion.div
        whileHover={{ y: -8, boxShadow: '0 20px 50px rgba(168,85,247,0.22)' }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="glass"
        style={{ borderRadius: 18, padding: 28, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 280 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: `${project.color}1f`, border: `1px solid ${project.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 20px ${project.color}33` }}>
            {projectIcon(project.icon, project.color)}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub" style={{ color: '#a1a1b5', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f0abfc')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1b5')}>
                <GithubIcon size={20} />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live demo" style={{ color: '#a1a1b5', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f0abfc')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1b5')}>
                <ArrowUpRight size={20} />
              </a>
            )}
          </div>
        </div>
        <h3 style={{ margin: '0 0 12px', fontSize: '1.25rem', color: '#f5f3ff', fontFamily: 'Space Grotesk', lineHeight: 1.3 }}>{project.title}</h3>
        <p style={{ color: '#b8b8ca', lineHeight: 1.75, fontSize: '0.94rem', margin: '0 0 20px', flexGrow: 1 }}>{project.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto' }}>
          {project.tech.map((t) => (
            <span key={t} style={{ padding: '6px 12px', borderRadius: 999, fontSize: '0.72rem', color: '#e9d5ff', background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.25)', letterSpacing: '0.02em' }}>
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-pad" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeading title="Featured Projects" subtitle="A selection of projects that reflect my passion for AI, problem-solving, and building useful tools." />
        <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 28 }}>
          {portfolioData.projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
        <style>{`
          @media (max-width: 1100px) { .projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
          @media (max-width: 680px) { .projects-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

function Experience() {
  const items = portfolioData.experience;
  return (
    <section id="experience" className="section-pad" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeading title="Experience" subtitle="My professional journey building real-world solutions and growing through hands-on work." />
        <div style={{ position: 'relative', padding: '10px 0' }}>
          <div className="timeline-line" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 3, transform: 'translateX(-50%)', background: 'linear-gradient(180deg, #a855f7, #ec4899, #6366f1)', borderRadius: 4, boxShadow: '0 0 18px rgba(168,85,247,0.6)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {items.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <div key={item.role + item.company} className="timeline-row" style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', alignItems: 'stretch' }}>
                  <div style={{ padding: left ? '0 20px 0 0' : '0 0 0 20px', gridColumn: left ? 1 : 3, gridRow: 1 }}>
                    <Reveal delay={i * 0.1}>
                      <motion.div whileHover={{ y: -6 }} className="glass" style={{ padding: 28, borderRadius: 16, position: 'relative' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                          <div style={{ width: 46, height: 46, borderRadius: 12, background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            {item.icon === 'work' ? <Briefcase size={22} color="#d8b4fe" /> : <GraduationCap size={22} color="#f9a8d4" />}
                          </div>
                          <div>
                            <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#f5f3ff', fontFamily: 'Space Grotesk' }}>{item.role}</h3>
                            <p style={{ margin: '4px 0 0', color: '#c084fc', fontWeight: 600, fontSize: '0.95rem' }}>{item.company}</p>
                          </div>
                        </div>
                        <p style={{ margin: '0 0 14px', color: '#a78bfa', fontSize: '0.82rem', letterSpacing: '0.04em', fontWeight: 500 }}>{item.period}</p>
                        <p style={{ margin: '0 0 14px', color: '#c9c9d8', lineHeight: 1.75, fontSize: '0.94rem' }}>{item.summary}</p>
                        <ul style={{ margin: '0 0 16px', paddingLeft: 18, color: '#b8b8ca', lineHeight: 1.7, fontSize: '0.88rem' }}>
                          {item.highlights.map((h) => <li key={h} style={{ marginBottom: 6 }}>{h}</li>)}
                        </ul>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {item.tags.map((t) => (
                            <span key={t} style={{ padding: '5px 11px', borderRadius: 999, fontSize: '0.7rem', color: '#f0d7ff', background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.28)' }}>{t}</span>
                          ))}
                        </div>
                      </motion.div>
                    </Reveal>
                  </div>
                  <div className="timeline-node" style={{ gridColumn: 2, gridRow: 1, display: 'flex', justifyContent: 'center', paddingTop: 28, position: 'relative' }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'linear-gradient(135deg, #c084fc, #ec4899)', boxShadow: '0 0 0 5px rgba(168,85,247,0.15), 0 0 22px rgba(236,72,153,0.8)', zIndex: 2 }} />
                  </div>
                  <div className="timeline-spacer" style={{ gridColumn: left ? 3 : 1, gridRow: 1 }} />
                </div>
              );
            })}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .timeline-line { left: 18px !important; transform: none !important; }
            .timeline-row { grid-template-columns: 40px 1fr !important; gap: 0 !important; }
            .timeline-node { grid-column: 1 !important; justify-content: flex-start !important; padding-left: 10px; }
            .timeline-row > div:first-child { grid-column: 2 !important; padding: 0 0 0 8px !important; }
            .timeline-spacer { display: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.88rem' }}>
        <span style={{ color: '#e6e0f0' }}>{name}</span>
        <span style={{ color: '#c084fc', fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: 9, background: 'rgba(255,255,255,0.07)', borderRadius: 999, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #ec4899, #a855f7, #6366f1)', boxShadow: '0 0 14px rgba(168,85,247,0.7)', position: 'relative' }}
        >
          <span style={{ position: 'absolute', right: 0, top: -2, width: 6, height: 13, borderRadius: 6, background: '#fff', opacity: 0.7, filter: 'blur(1px)' }} />
        </motion.div>
      </div>
    </div>
  );
}

function Skills() {
  const iconFor = (icon: string) => {
    const p = { size: 24, color: '#e9d5ff' };
    if (icon === 'code') return <Code2 {...p} />;
    if (icon === 'brain') return <Brain {...p} />;
    if (icon === 'database') return <Cpu {...p} />;
    return <Wrench {...p} />;
  };
  return (
    <section id="skills" className="section-pad" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeading title="Tech Stack" subtitle="The tools and technologies I use to bring ideas to life." />
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 28 }}>
          {portfolioData.skillCategories.map((cat, ci) => (
            <Reveal key={cat.title} delay={ci * 0.1}>
              <div className="glass" style={{ borderRadius: 18, padding: 28, height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(236,72,153,0.2))', border: '1px solid rgba(168,85,247,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {iconFor(cat.icon)}
                  </div>
                  <h3 style={{ margin: 0, fontFamily: 'Space Grotesk', fontSize: '1.2rem', color: '#f5f3ff' }}>{cat.title}</h3>
                </div>
                {cat.skills.map((s, si) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} delay={0.15 + si * 0.1} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <style>{`
          @media (max-width: 900px) { .skills-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

function Contact() {
  const { contact, socialsNote } = portfolioData;
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setTimeout(() => setStatus('idle'), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  const contactCards = [
    { icon: <Mail size={20} color="#d8b4fe" />, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: <Phone size={20} color="#d8b4fe" />, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, '')}` },
    { icon: <LinkedinIcon size={20} color="#d8b4fe" />, label: 'LinkedIn', value: 'linkedin.com/in/thrusha', href: contact.linkedin },
    ...(contact.github ? [{ icon: <GithubIcon size={20} color="#d8b4fe" />, label: 'GitHub', value: contact.github.replace('https://', ''), href: contact.github }] : []),
    { icon: <MapPin size={20} color="#d8b4fe" />, label: 'Location', value: contact.location, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}` },
  ];

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(168,85,247,0.22)',
    color: '#f3f0f8',
    fontSize: '0.94rem',
    outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s',
  };

  return (
    <section id="contact" className="section-pad" style={{ position: 'relative' }}>
      <div className="container">
        <SectionHeading title="Let's Connect" subtitle="Have a project in mind, an opportunity, or just want to say hi? I'd love to hear from you." />
        <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'stretch' }}>
          <Reveal>
            <div className="glass" style={{ borderRadius: 20, padding: 32, height: '100%' }}>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'Space Grotesk', fontSize: '1.5rem', color: '#f5f3ff' }}>Send a Message</h3>
              <p style={{ margin: '0 0 24px', color: '#a8a8bc', fontSize: '0.9rem' }}>I'll get back to you as soon as possible.</p>
              <form onSubmit={onSubmit}>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontSize: '0.84rem', color: '#d6d0e4' }}>Your Name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#c084fc'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.22)'; e.target.style.boxShadow = 'none'; }} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontSize: '0.84rem', color: '#d6d0e4' }}>Your Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@example.com" style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = '#c084fc'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.22)'; e.target.style.boxShadow = 'none'; }} />
                </div>
                <div style={{ marginBottom: 22 }}>
                  <label style={{ display: 'block', marginBottom: 8, fontSize: '0.84rem', color: '#d6d0e4' }}>Message</label>
                  <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or just say hello..." rows={5}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 130 }}
                    onFocus={(e) => { e.target.style.borderColor = '#c084fc'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.12)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.22)'; e.target.style.boxShadow = 'none'; }} />
                </div>
                <button type="submit" style={{ width: '100%', padding: '14px 20px', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)', color: '#fff', fontWeight: 700, fontSize: '0.95rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer', boxShadow: '0 10px 30px rgba(168,85,247,0.35)', transition: 'transform 0.25s, box-shadow 0.25s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 36px rgba(168,85,247,0.45)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(168,85,247,0.35)'; }}>
                  <Send size={18} /> {status === 'sent' ? 'Opening your mail app...' : 'Launch Message'}
                </button>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="glass" style={{ borderRadius: 20, padding: 28, display: 'flex', alignItems: 'center', gap: 22 }}>
                <div style={{ width: 110, height: 110, borderRadius: '50%', flexShrink: 0, background: 'radial-gradient(circle at 30% 30%, rgba(192,132,252,0.35), rgba(99,102,241,0.15) 60%, rgba(236,72,153,0.2))', border: '1px solid rgba(168,85,247,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(168,85,247,0.3), inset 0 0 30px rgba(168,85,247,0.15)', position: 'relative' }}>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}>
                    <Bot size={48} color="#e9d5ff" />
                  </motion.div>
                  <span style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: '1px dashed rgba(168,85,247,0.35)' }} />
                </div>
                <div>
                  <p style={{ margin: 0, color: '#c4b5fd', fontSize: '0.78rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Let's build something</p>
                  <p style={{ margin: '8px 0 0', color: '#efeaff', fontFamily: 'Space Grotesk', fontSize: '1.25rem', lineHeight: 1.4 }}>Turning ideas into intelligent reality.</p>
                  <p style={{ margin: '10px 0 0', color: '#a8a8bc', fontSize: '0.86rem', lineHeight: 1.7, fontStyle: 'italic' }}>"{socialsNote}"</p>
                </div>
              </div>

              <div className="glass" style={{ borderRadius: 20, padding: 28, flexGrow: 1 }}>
                <h3 style={{ margin: '0 0 18px', fontFamily: 'Space Grotesk', fontSize: '1.2rem', color: '#f5f3ff' }}>Connect With Me</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {contactCards.map((c) => (
                    <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                      style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(168,85,247,0.14)', transition: 'all 0.25s', textDecoration: 'none' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168,85,247,0.1)'; e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(168,85,247,0.14)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(168,85,247,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {c.icon}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: '0.74rem', color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{c.label}</p>
                        <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#e8e4f2', wordBreak: 'break-word' }}>{c.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <style>{`
          @media (max-width: 980px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ position: 'relative', zIndex: 2, padding: '28px 24px 40px', borderTop: '1px solid rgba(168,85,247,0.15)', background: 'rgba(5,5,14,0.7)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <p style={{ margin: 0, color: '#a8a8bc', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} <span style={{ color: '#d8b4fe' }}>{portfolioData.name}</span>. Crafted with curiosity & code.
        </p>
        <div style={{ display: 'flex', gap: 14 }}>
          <a href={portfolioData.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ color: '#a8a8bc' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#e879f9')} onMouseLeave={(e) => (e.currentTarget.style.color = '#a8a8bc')}>
            <LinkedinIcon size={20} />
          </a>
          <a href={`mailto:${portfolioData.contact.email}`} aria-label="Email" style={{ color: '#a8a8bc' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#e879f9')} onMouseLeave={(e) => (e.currentTarget.style.color = '#a8a8bc')}>
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#070714' }}>
      <ParticleBackground />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Nav />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
