import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #080808;
    --surface: #111111;
    --border: #1e1e1e;
    --accent: #c8ff00;
    --accent2: #ff4d4d;
    --text: #f0f0f0;
    --muted: #555;
    --font-display: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-display); overflow-x: hidden; cursor: none; }

  .cursor {
    width: 10px; height: 10px;
    background: var(--accent);
    border-radius: 50%;
    position: fixed; z-index: 9999;
    pointer-events: none;
    transition: transform 0.1s ease;
    mix-blend-mode: difference;
  }
  .cursor-ring {
    width: 36px; height: 36px;
    border: 1.5px solid var(--accent);
    border-radius: 50%;
    position: fixed; z-index: 9998;
    pointer-events: none;
    transition: all 0.18s cubic-bezier(.4,0,.2,1);
    mix-blend-mode: difference;
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; justify-content: space-between; align-items: center;
    padding: 28px 48px;
    border-bottom: 1px solid transparent;
    transition: border-color 0.3s, background 0.3s, backdrop-filter 0.3s;
  }
  .nav.scrolled { border-color: var(--border); background: rgba(8,8,8,0.85); backdrop-filter: blur(18px); }
  .nav-logo {
    font-size: 18px; font-weight: 800; letter-spacing: -0.5px;
    color: var(--text);
  }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 36px; }
  .nav-link {
    font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.08em;
    color: var(--muted); text-decoration: none; text-transform: uppercase;
    transition: color 0.2s; background: none; border: none; cursor: none;
  }
  .nav-link:hover { color: var(--accent); }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 0 48px 64px;
    position: relative; overflow: hidden;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(200,255,0,0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(200,255,0,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    animation: gridPulse 6s ease-in-out infinite;
  }
  @keyframes gridPulse { 0%,100%{opacity:0.5} 50%{opacity:1} }

  .hero-tag {
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.15em;
    color: var(--accent); text-transform: uppercase; margin-bottom: 24px;
    opacity: 0; animation: fadeUp 0.7s 0.3s forwards;
  }
  .hero-title {
    font-size: clamp(64px, 10vw, 140px); font-weight: 800; line-height: 0.9;
    letter-spacing: -3px; margin-bottom: 32px;
  }
  .hero-title .line {
    display: block; overflow: hidden;
  }
  .hero-title .line span {
    display: block;
    opacity: 0; transform: translateY(100%);
    animation: slideUp 0.8s cubic-bezier(.16,1,.3,1) forwards;
  }
  .hero-title .line:nth-child(1) span { animation-delay: 0.5s; }
  .hero-title .line:nth-child(2) span { animation-delay: 0.65s; }
  .hero-title .line:nth-child(3) span { animation-delay: 0.8s; }
  .hero-title .outline { -webkit-text-stroke: 1.5px var(--text); color: transparent; }
  .hero-title .accent { color: var(--accent); }

  .hero-bottom { display: flex; justify-content: space-between; align-items: flex-end; }
  .hero-desc {
    font-family: var(--font-mono); font-size: 14px; line-height: 1.7;
    color: var(--muted); max-width: 340px;
    opacity: 0; animation: fadeUp 0.7s 1.1s forwards;
  }
  .hero-cta {
    display: flex; align-items: center; gap: 12px;
    font-weight: 700; font-size: 13px; letter-spacing: 0.05em; text-transform: uppercase;
    color: var(--bg); background: var(--accent);
    padding: 16px 28px; border: none; cursor: none;
    opacity: 0; animation: fadeUp 0.7s 1.3s forwards;
    transition: transform 0.2s, box-shadow 0.2s;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
  }
  .hero-cta:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(200,255,0,0.25); }
  .hero-scroll {
    position: absolute; right: 48px; top: 50%; transform: translateY(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 12px;
    opacity: 0; animation: fadeIn 1s 1.6s forwards;
  }
  .hero-scroll-text { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.15em; color: var(--muted); writing-mode: vertical-rl; }
  .hero-scroll-line { width: 1px; height: 60px; background: linear-gradient(var(--accent), transparent); animation: scrollLine 2s ease-in-out infinite; }
  @keyframes scrollLine { 0%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} 51%{transform:scaleY(1);transform-origin:bottom} 100%{transform:scaleY(0);transform-origin:bottom} }

  @keyframes slideUp { to { opacity:1; transform: translateY(0); } }
  @keyframes fadeUp { to { opacity:1; transform: translateY(0); } from { opacity:0; transform: translateY(20px); } }
  @keyframes fadeIn { to { opacity:1; } }

  /* MARQUEE */
  .marquee-section {
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    padding: 18px 0; overflow: hidden; background: var(--surface);
  }
  .marquee-track {
    display: flex; gap: 0; white-space: nowrap;
    animation: marquee 20s linear infinite;
  }
  .marquee-item {
    display: inline-flex; align-items: center; gap: 20px;
    padding: 0 28px; font-family: var(--font-mono); font-size: 11px;
    letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
  }
  .marquee-dot { width: 5px; height: 5px; background: var(--accent); border-radius: 50%; flex-shrink: 0; }
  @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }

  /* SECTIONS */
  .section { padding: 120px 48px; }
  .section-label {
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.2em;
    color: var(--accent); text-transform: uppercase; margin-bottom: 12px;
  }
  .section-title {
    font-size: clamp(40px, 5vw, 72px); font-weight: 800; line-height: 1;
    letter-spacing: -2px; margin-bottom: 64px;
  }

  /* ABOUT */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .about-visual {
    position: relative; aspect-ratio: 3/4; max-height: 520px;
  }
  .about-card {
    position: absolute; inset: 0;
    background: var(--surface);
    border: 1px solid var(--border);
    display: flex; flex-direction: column; justify-content: flex-end; padding: 32px;
    overflow: hidden;
  }
  .about-card::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, transparent 60%, rgba(200,255,0,0.05));
  }
  .about-rings {
    position: absolute; top: -60px; right: -60px;
    width: 260px; height: 260px;
  }
  .about-ring {
    position: absolute; border-radius: 50%;
    border: 1px solid rgba(200,255,0,0.15);
    animation: ringRotate 12s linear infinite;
  }
  .about-ring:nth-child(1) { inset: 0; animation-duration: 12s; }
  .about-ring:nth-child(2) { inset: 24px; animation-duration: 20s; animation-direction: reverse; }
  .about-ring:nth-child(3) { inset: 48px; animation-duration: 30s; }
  @keyframes ringRotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .about-name { font-size: 28px; font-weight: 800; letter-spacing: -1px; }
  .about-role { font-family: var(--font-mono); font-size: 12px; color: var(--accent); margin-top: 6px; }
  .about-stat-row { display: flex; gap: 24px; margin-top: 24px; border-top: 1px solid var(--border); padding-top: 24px; }
  .about-stat-num { font-size: 32px; font-weight: 800; color: var(--accent); line-height: 1; }
  .about-stat-label { font-family: var(--font-mono); font-size: 10px; color: var(--muted); text-transform: uppercase; margin-top: 4px; }

  .about-content { }
  .about-text { font-size: 17px; line-height: 1.8; color: #aaa; margin-bottom: 40px; }
  .about-text strong { color: var(--text); font-weight: 600; }
  .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .skill-chip {
    border: 1px solid var(--border); padding: 12px 16px;
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.05em;
    color: var(--muted); display: flex; align-items: center; gap: 10px;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
    position: relative; overflow: hidden;
  }
  .skill-chip::before {
    content: ''; position: absolute; left: 0; top: 0; bottom: 0;
    width: 2px; background: var(--accent); transform: scaleY(0);
    transition: transform 0.2s; transform-origin: bottom;
  }
  .skill-chip:hover { border-color: rgba(200,255,0,0.3); color: var(--text); background: rgba(200,255,0,0.04); }
  .skill-chip:hover::before { transform: scaleY(1); }

  /* WORK */
  .work-grid { display: flex; flex-direction: column; gap: 2px; }
  .work-item {
    display: grid; grid-template-columns: 80px 1fr auto;
    align-items: center; gap: 40px;
    padding: 28px 32px; border: 1px solid var(--border);
    background: var(--surface);
    transition: background 0.2s, border-color 0.2s;
    cursor: none; position: relative; overflow: hidden;
  }
  .work-item::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(200,255,0,0.03), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .work-item:hover { background: #161616; border-color: rgba(200,255,0,0.2); }
  .work-item:hover::after { opacity: 1; }
  .work-num { font-family: var(--font-mono); font-size: 11px; color: var(--muted); }
  .work-info { }
  .work-title { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 4px; }
  .work-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
  .work-tag {
    font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.08em;
    color: var(--muted); border: 1px solid var(--border); padding: 3px 10px;
    text-transform: uppercase;
  }
  .work-year { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  .work-arrow {
    position: absolute; right: 32px; top: 50%; transform: translateY(-50%) translateX(20px);
    font-size: 20px; color: var(--accent); opacity: 0;
    transition: opacity 0.2s, transform 0.2s;
  }
  .work-item:hover .work-arrow { opacity: 1; transform: translateY(-50%) translateX(0); }

  /* PROCESS */
  .process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
  .process-card {
    background: var(--surface); border: 1px solid var(--border);
    padding: 36px 28px; position: relative; overflow: hidden;
    transition: border-color 0.3s;
  }
  .process-card:hover { border-color: rgba(200,255,0,0.25); }
  .process-num {
    font-size: 64px; font-weight: 800; letter-spacing: -3px;
    color: rgba(200,255,0,0.08); line-height: 1;
    position: absolute; top: 16px; right: 20px;
    transition: color 0.3s;
  }
  .process-card:hover .process-num { color: rgba(200,255,0,0.15); }
  .process-icon { font-size: 28px; margin-bottom: 20px; }
  .process-name { font-size: 18px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 10px; }
  .process-desc { font-family: var(--font-mono); font-size: 12px; line-height: 1.7; color: var(--muted); }

  /* CONTACT */
  .contact-section {
    background: var(--surface); border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .contact-inner {
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  .contact-big {
    font-size: clamp(48px, 6vw, 96px); font-weight: 800; line-height: 0.95; letter-spacing: -3px;
  }
  .contact-big .outline { -webkit-text-stroke: 1.5px var(--text); color: transparent; }
  .contact-links { display: flex; flex-direction: column; gap: 0; }
  .contact-link {
    display: flex; align-items: center; justify-content: space-between;
    padding: 24px 0; border-bottom: 1px solid var(--border);
    font-size: 16px; font-weight: 600; letter-spacing: -0.3px;
    color: var(--text); text-decoration: none; cursor: none;
    transition: color 0.2s; position: relative;
  }
  .contact-link::after {
    content: '→'; color: var(--accent); opacity: 0;
    transform: translateX(-10px); transition: all 0.2s;
  }
  .contact-link:hover { color: var(--accent); }
  .contact-link:hover::after { opacity: 1; transform: translateX(0); }

  /* FOOTER */
  .footer {
    padding: 32px 48px;
    display: flex; justify-content: space-between; align-items: center;
    border-top: 1px solid var(--border);
  }
  .footer-text { font-family: var(--font-mono); font-size: 11px; color: var(--muted); }

  /* FLOATING BADGE */
  .floating-badge {
    position: fixed; bottom: 40px; left: 48px; z-index: 50;
    background: var(--accent); color: var(--bg);
    font-family: var(--font-mono); font-size: 10px; font-weight: 700; letter-spacing: 0.1em;
    text-transform: uppercase; padding: 10px 16px;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
    animation: badgePulse 3s ease-in-out infinite;
  }
  @keyframes badgePulse { 0%,100%{box-shadow:0 0 0 0 rgba(200,255,0,0.4)} 50%{box-shadow:0 0 0 12px rgba(200,255,0,0)} }

  /* NOISE OVERLAY */
  .noise { position: fixed; inset: 0; pointer-events: none; z-index: 200; opacity: 0.025; }

  /* REVEAL ANIMATION */
  .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.8s cubic-bezier(.16,1,.3,1), transform 0.8s cubic-bezier(.16,1,.3,1); }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  @media (max-width: 900px) {
    .nav { padding: 20px 24px; }
    .hero { padding: 0 24px 48px; }
    .hero-scroll { display: none; }
    .section { padding: 80px 24px; }
    .about-grid { grid-template-columns: 1fr; }
    .process-grid { grid-template-columns: 1fr 1fr; }
    .contact-inner { grid-template-columns: 1fr; }
    .footer { padding: 24px; flex-direction: column; gap: 12px; }
    .floating-badge { left: 24px; }
    .work-item { grid-template-columns: 60px 1fr; }
    .work-year { display: none; }
  }
`;

const projects = [
  { num: "01", title: "Phishing Detection System", tags: ["Python", "FastAPI", "NLP", "Docker", "MongoDB"], year: "2024" },
  { num: "02", title: "IoT Anomaly Detection", tags: ["CNN-LSTM", "LLaMA", "Streamlit", "Deep Learning"], year: "2024" },
  { num: "03", title: "Smart Fitness & Posture Tracker", tags: ["Java", "MySQL", "ThingSpeak", "IoT"], year: "2023" },
];

const skills = [
  "Python", "SQL / MySQL", "Node.js", "React.js",
  "Docker & Jenkins", "MongoDB / OracleDB", "Cybersecurity Tools", "Git & CI/CD",
];

const process = [
  { icon: "◎", name: "Research", desc: "Deep dive into the problem. Understanding security threats, datasets, and system constraints." },
  { icon: "△", name: "Architect", desc: "Designing robust pipelines — from ML models to backend APIs and cloud integrations." },
  { icon: "◇", name: "Build", desc: "Writing clean, containerized code with real-world deployment in mind." },
  { icon: "□", name: "Secure", desc: "Validating with rigorous testing, CI/CD automation, and cybersecurity best practices." },
];

const marqueeItems = ["Full-Stack Dev", "Cybersecurity", "Machine Learning", "IoT Systems", "NLP & CV", "Docker & DevOps", "Deep Learning", "Open Source"];

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [activeSection, setActiveSection] = useState("home");
  const ringRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);

    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX - 5, y: e.clientY - 5 });
      ringRef.current = { x: e.clientX - 18, y: e.clientY - 18 };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animateRing = () => {
      setRing(prev => ({
        x: prev.x + (ringRef.current.x - prev.x) * 0.12,
        y: prev.y + (ringRef.current.y - prev.y) * 0.12,
      }));
      rafRef.current = requestAnimationFrame(animateRing);
    };
    rafRef.current = requestAnimationFrame(animateRing);

    // Reveal on scroll
    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    revealEls.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{style}</style>
      <svg className="noise" xmlns="http://www.w3.org/2000/svg">
        <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
        <rect width="100%" height="100%" filter="url(#noise)"/>
      </svg>

      <div className="cursor" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />

      {/* NAV */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo">US<span>.</span></div>
        <div className="nav-links">
          {["work", "about", "process", "contact"].map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)}>{s}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-scroll">
          <div className="hero-scroll-text">Scroll</div>
          <div className="hero-scroll-line" />
        </div>
        <div className="hero-tag">← B.Tech CSE · Cybersecurity · NIIT University</div>
        <h1 className="hero-title">
          <span className="line"><span>Utkarsh</span></span>
          <span className="line"><span className="outline">Singh</span></span>
          <span className="line"><span className="accent">Dev.</span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-desc">
            Full-stack developer with a cybersecurity edge — building intelligent systems
            at the intersection of ML, IoT, and secure software engineering.
          </p>
          <button className="hero-cta" onClick={() => scrollTo("work")}>
            View Work <span>→</span>
          </button>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-section">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* WORK */}
      <section className="section" id="work">
        <div className="section-label reveal">Selected Work</div>
        <div className="section-title reveal">Projects<br/>that matter</div>
        <div className="work-grid">
          {projects.map((p, i) => (
            <div className="work-item reveal" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className="work-num">{p.num}</span>
              <div className="work-info">
                <div className="work-title">{p.title}</div>
                <div className="work-tags">
                  {p.tags.map(t => <span key={t} className="work-tag">{t}</span>)}
                </div>
              </div>
              <span className="work-year">{p.year}</span>
              <span className="work-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="about-grid">
          <div className="about-visual reveal">
            <div className="about-card">
              <div className="about-rings">
                <div className="about-ring" />
                <div className="about-ring" />
                <div className="about-ring" />
              </div>
              <div className="about-name">Utkarsh Singh</div>
              <div className="about-role">// Developer · Cybersecurity · ML</div>
              <div className="about-stat-row">
                <div>
                  <div className="about-stat-num">3</div>
                  <div className="about-stat-label">Projects</div>
                </div>
                <div>
                  <div className="about-stat-num">7.0</div>
                  <div className="about-stat-label">CGPA</div>
                </div>
                <div>
                  <div className="about-stat-num">AIU</div>
                  <div className="about-stat-label">Captain</div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-content">
            <div className="section-label reveal">About Me</div>
            <div className="section-title reveal" style={{ fontSize: "clamp(36px, 4vw, 56px)", marginBottom: "32px" }}>
              Building at the<br/><span style={{ color: "var(--accent)" }}>intersection</span>
            </div>
            <p className="about-text reveal">
              I'm a <strong>B.Tech CSE student</strong> specializing in Cybersecurity at NIIT University, with hands-on experience building <strong>ML-powered security systems</strong>, IoT pipelines, and full-stack web applications.
            </p>
            <p className="about-text reveal" style={{ marginBottom: "32px" }}>
              From phishing detection with BERT to real-time IoT anomaly detection with LLMs — I bring a <strong>problem-solving mindset</strong> and a passion for applying technology to real-world security challenges. Also a national-level badminton player and active mentor.
            </p>
            <div className="skills-grid">
              {skills.map((s, i) => (
                <div className="skill-chip reveal" key={s} style={{ transitionDelay: `${i * 0.06}s` }}>
                  <span style={{ color: "var(--accent)", fontSize: "8px" }}>◆</span>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" id="process">
        <div className="section-label reveal">How I Work</div>
        <div className="section-title reveal">The process</div>
        <div className="process-grid">
          {process.map((p, i) => (
            <div className="process-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="process-icon">{p.icon}</div>
              <div className="process-name">{p.name}</div>
              <div className="process-desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-inner">
          <div>
            <div className="section-label reveal">Get In Touch</div>
            <div className="contact-big reveal">
              Let's build<br/><span className="outline">something</span><br/>great.
            </div>
          </div>
          <div className="contact-links reveal">
            {[
              { label: "Send an Email", href: "mailto:utkarsh.singh23@st.niituniversity.in" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/utkarsh-singh-a9204z" },
              { label: "GitHub", href: "https://github.com/utkarshsingh23-byte" },
            ].map(l => (
              <a key={l.label} className="contact-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
            <a
              className="contact-link"
              href={`data:application/pdf;base64,JVBERi0xLjUKJb/3ov4KMyAwIG9iago8PCAvTGluZWFyaXplZCAxIC9MIDEwOTExOSAvSCBbIDExNTEgMTYxIF0gL08gNyAvRSAxMDg1MjQgL04gMSAvVCAxMDg4MzUgPj4KZW5kb2JqCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKNCAwIG9iago8PCAvVHlwZSAvWFJlZiAvTGVuZ3RoIDg2IC9GaWx0ZXIgL0ZsYXRlRGVjb2RlIC9EZWNvZGVQYXJtcyA8PCAvQ29sdW1ucyA1IC9QcmVkaWN0b3IgMTIgPj4gL1cgWyAxIDMgMSBdIC9JbmRleCBbIDMgNzEgXSAvSW5mbyAxIDAgUiAvUm9vdCA1IDAgUiAvU2l6ZSA3NCAvUHJldiAxMDg4MzYgICAgICAgICAgICAgICAgL0lEIFs8MWVhMDljOTA2ZjFhMGI3OGQ5ZGExZWViYmE3NmI2NjY+PDA2MGMzOGI5MTQ0MTlhMDM3ZTEyNWRjNzM0MDliZGM1Pl0gPj4Kc3RyZWFtCnicY2JkYOBnYGJgYDgJIll0wOxqEMm4EMyeAiJ5toHIODYQaX8aROovBZKMsctBbN9/YL1rQCQzmGRZCyZXg0UgpAQDE+P/FBmwmQyMoySpJAAWzQ3ZCmVuZHN0cmVhbQplbmRvYmoK`}
              download="Utkarsh_Singh_CV.pdf"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-text">© 2025 Utkarsh Singh. All rights reserved.</div>
        <div className="footer-text">Designed & Built with precision.</div>
      </footer>

      {/* FLOATING BADGE */}
      <div className="floating-badge">Open to work</div>
    </>
  );
}
