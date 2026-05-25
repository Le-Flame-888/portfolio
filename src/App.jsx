import { useState, useEffect, useRef, useCallback } from "react";

const ACCENT = "#E2583E";
const BG = "#F4F3EF";
const DARK = "#0a0a0a";

/* ── DATA ──────────────────────────────────────────────────── */
const SKILLS = {
  "AI & Tools":  ["Claude API","MCP","Prompt Engineering","Anthropic Academy"],
  Frontend:      ["React.js","Next.js","Tailwind CSS","Bootstrap","Flutter","Figma"],
  Backend:       ["Laravel","FastAPI","Node.js","RESTful API","PHP"],
  Databases:     ["MySQL","PostgreSQL","Redis","SQL Server"],
  DevOps:        ["Git","Docker","Dolibarr ERP","WordPress","Wix"],
  Languages:     ["PHP","JavaScript","TypeScript","Python","Dart","SQL","C#.NET"],
};

const CERTS = [
  { title:"Building with the Claude API",     org:"Anthropic", date:"April 2026" },
  { title:"Introduction to MCP",               org:"Anthropic", date:"April 2026" },
  { title:"AI Fluency: Framework & Foundations",org:"Anthropic", date:"March 2026" },
];

const EXP = [
  {
    role:"Full-Stack Developer Intern", company:"IT Consulting", loc:"Rabat, Morocco", period:"Jul – Sep 2025",
    bullets:["Designed a quotes management portal & learning center (React.js, Laravel, Tailwind, MySQL).",
             "Customised Dolibarr ERP: full UI/UX overhaul and workflow automation scripts.",
             "Gathered requirements and pitched modular software proposals to stakeholders."],
  },
  {
    role:"Web Developer (Remote)", company:"Evostudent", loc:"Paris, France", period:"Jul – Sep 2025",
    bullets:["Structured a 20+ page student portal on Wix across multiple academic disciplines.",
             "Restructured navigation & page architecture, measurably reducing bounce rate."],
  },
  {
    role:"IT Development Intern", company:"SINONE", loc:"Rabat, Morocco", period:"Mar – May 2025",
    bullets:["Built a library management system in PHP / MySQL / Bootstrap for 1 000+ references.",
             "Optimised SQL indexing & query routines — 40 % reduction in page-load time."],
  },
];

const PROJECTS = [
  {
    name:"FraudShield AI", cat:"AI Fraud Protection",
    role: "Full-Stack Developer",
    features: ["Real-time transaction monitoring", "Microservices architecture", "Interactive analytics dashboard", "Automated fraud alerts"],
    desc:"Real-time fraud detection platform on a microservices architecture with streaming pipelines and analytics dashboards.",
    stack:["FastAPI","Next.js 14","PostgreSQL","Redis","Docker"],
    gh:"https://github.com/Le-Flame-888/fraudshieldai-mvp",
    demo: "#",
    bg:"#0d1117",
  },
  {
    name:"Stitch Fashion", cat:"Mobile E-Commerce",
    role: "Mobile Developer",
    features: ["AI-powered styling quizzes", "Real-time shopping cart", "Integrated loyalty program", "Secure Firebase authentication"],
    desc:"Cross-platform Flutter e-commerce app with styling quizzes, real-time cart, loyalty schemes, and Firebase backend.",
    stack:["Flutter","Firebase Auth","Firestore","Provider"],
    gh:"https://github.com/Le-Flame-888/flutter_ecom",
    demo: "#",
    bg:"#0f0e17",
  },
  {
    name:"LUXE.", cat:"Web E-Commerce",
    role: "Full-Stack Developer",
    features: ["Modular Django MVT architecture", "Session-based shopping cart", "Independent variant stock system", "Wishlist & address management"],
    desc:"A premium fashion e-commerce platform built with Django, featuring a modular architecture and a high-end monochrome UI inspired by luxury brands.",
    stack:["Django 5.2","Python","Tailwind CSS","SQLite","Vanilla JS"],
    gh: "https://github.com/Le-Flame-888",
    demo: "#",
    bg:"#000000",
  },
];

const EDU = [
  { deg:"Bachelor's in Web & Mobile Development", school:"iSMAGi, Rabat",              year:"Expected 2026" },
  { deg:"DTS in Software Development",             school:"MIAGE, Témara",              year:"2024" },
  { deg:"DEUG in English Studies",                 school:"Mohammed V University, Rabat",year:"2024" },
];

const MARQUEE = ["Claude API","MCP","React.js","Next.js","Laravel","FastAPI","Flutter","PostgreSQL","Redis","Docker","TypeScript","Python"];

/* ── TERMINAL BRAIN ─────────────────────────────────────────── */
function getReply(cmd) {
  const l = cmd.toLowerCase().trim();
  if (l === "help") return "Available commands: skills, experience, certifications, projects, education, contact, date, weather, clear, help.";
  if (l === "date") return new Date().toLocaleString();
  if (l === "weather") return "Sunny with a 100% chance of code. ☀️";
  if (l === "secret") return "You found it! Mohamed once built a library system in 48 hours. 🚀";
  if (l === "clear") return "CLEAR_COMMAND";
  if (/skill|stack|tech|compe/.test(l))    return "Core stack: React.js · Next.js · Laravel · FastAPI · Flutter · Python · Docker · PostgreSQL · Redis · Claude API & MCP.";
  if (/certif|anthropic|claude|mcp/.test(l)) return "3 Anthropic certs: Building with the Claude API (Apr 2026), Introduction to MCP (Apr 2026), AI Fluency (Mar 2026).";
  if (/exp|work|intern|career/.test(l))    return "Internships: IT Consulting (React/Laravel/Dolibarr), Evostudent Paris (Wix portal, remote), SINONE (PHP/MySQL, 40% speed gain).";
  if (/contact|mail|phone/.test(l))        return "📧 aitmehaissmohamed@gmail.com  ·  📞 +212 693 109 220  ·  github.com/Le-Flame-888";
  if (/project|fraud|stitch/.test(l))      return "FraudShield AI: microservices fraud detection (FastAPI + Next.js + Redis). Stitch Fashion: Flutter cross-platform e-commerce app.";
  if (/edu|degree|school|uni/.test(l))     return "Bachelor's Web & Mobile Dev at iSMAGi (2026) · DTS Software Dev at MIAGE (2024) · DEUG English Studies at Mohammed V Univ (2024).";
  if (/hi|hello|hey/.test(l))              return "Hey! Ask me about Mohamed's skills, certifications, projects, or contact info.";
  return "Try: 'skills', 'experience', 'projects', or 'help' for more.";
}

/* ── HOOKS ─────────────────────────────────────────────────── */
function useGitHubRepos(username) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mapped = data
            .filter(r => !r.fork && r.description)
            .map(r => ({
              name: r.name.replace(/-/g, ' ').replace(/_/g, ' '),
              cat: "GitHub Repository",
              role: "Lead Contributor",
              features: ["Open-source codebase", "Version controlled", "Community project"],
              desc: r.description,
              stack: r.language ? [r.language] : ["Open Source"],
              gh: r.html_url,
              demo: r.homepage || r.html_url,
              bg: "#111"
            }));
          setRepos(mapped);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [username]);

  return { repos, loading };
}

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── COMPONENTS ─────────────────────────────────────────────── */

function Modal({ project, onClose }) {
  if (!project) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <div style={{ background: project.bg, height: 260, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "12px 12px 0 0" }}>
           <h2 style={{ color: "white", fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.04em", margin: 0, opacity: 0.9 }}>{project.name}</h2>
        </div>
        <div style={{ padding: "40px 48px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.18em", color: ACCENT, marginBottom: 8 }}>{project.cat}</div>
              <h3 style={{ fontSize: 32, fontWeight: 700, margin: 0 }}>{project.name}</h3>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "#aaa", marginBottom: 4 }}>My Role</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{project.role}</div>
            </div>
          </div>

          <p style={{ color: "#666", lineHeight: 1.8, fontSize: 16, marginBottom: 40 }}>{project.desc}</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>Key Features</div>
              <ul style={{ paddingLeft: 20, color: "#555", fontSize: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                {project.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.05em" }}>Tech Stack</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {project.stack.map(s => <span key={s} style={{ padding: "6px 14px", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 100, fontFamily: "monospace", fontSize: 10, textTransform: "uppercase", color: "#444", background: "#f8f8f8" }}>{s}</span>)}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
            <MagBtn href={project.gh} style={{ flex: 1, display: "inline-flex", alignItems: "center", gap: 10, background: "#f4f4f4", color: "#111", padding: "16px 20px", borderRadius: 100, fontFamily: "monospace", fontSize: 11, fontWeight: 600, textTransform: "uppercase", textDecoration: "none", justifyContent: "center", border: "1px solid rgba(0,0,0,0.05)" }}>
              Source Code <span style={{ fontSize: 14 }}>↗</span>
            </MagBtn>
            <MagBtn href={project.demo} style={{ flex: 1, display: "inline-flex", alignItems: "center", gap: 10, background: "#111", color: "white", padding: "16px 20px", borderRadius: 100, fontFamily: "monospace", fontSize: 11, fontWeight: 600, textTransform: "uppercase", textDecoration: "none", justifyContent: "center" }}>
              Live Demo <span style={{ fontSize: 14 }}>↗</span>
            </MagBtn>
          </div>
        </div>
      </div>
    </div>
  );
}

function Reveal({ children, delay = 0, y = 32, style = {} }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "none" : `translateY(${y}px)`,
      transition: `opacity 0.75s ease ${delay}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function MagBtn({ children, onClick, href, style = {}, className = "" }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.25;
    const dy = (e.clientY - r.top  - r.height / 2) * 0.25;
    ref.current.style.transform = `translate(${dx}px,${dy}px)`;
  };
  const handleLeave = () => { ref.current.style.transform = "translate(0,0)"; };
  const shared = {
    ref, onMouseMove: handleMove, onMouseLeave: handleLeave,
    style: { transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)", ...style },
    className,
  };
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" {...shared}>{children}</a>;
  return <button onClick={onClick} {...shared}>{children}</button>;
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring_pos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    const move = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
    };
    const lerp = () => {
      ring_pos.current.x += (mouse.current.x - ring_pos.current.x) * 0.18;
      ring_pos.current.y += (mouse.current.y - ring_pos.current.y) * 0.18;
      if (ring.current) { ring.current.style.left = ring_pos.current.x + "px"; ring.current.style.top = ring_pos.current.y + "px"; }
      rafId.current = requestAnimationFrame(lerp);
    };
    window.addEventListener("mousemove", move);
    rafId.current = requestAnimationFrame(lerp);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(rafId.current); };
  }, []);

  const baseStyle = { position:"fixed", borderRadius:"50%", pointerEvents:"none", zIndex:9998, transform:"translate(-50%,-50%)" };
  return <>
    <div ref={dot}  style={{ ...baseStyle, width:8,  height:8,  background:ACCENT, transition:"background 0.2s" }} />
    <div ref={ring} style={{ ...baseStyle, width:36, height:36, border:`1.5px solid ${ACCENT}`, opacity:0.5, transition:"width 0.25s, height 0.25s, opacity 0.25s" }} />
  </>;
}

function Canvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d");
    let w, h, pts = [], raf;
    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; };
    resize(); window.addEventListener("resize", resize);
    for (let i = 0; i < 55; i++) pts.push({ x:Math.random()*w, y:Math.random()*h, vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4, r:Math.random()*1.4+.4 });
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x<0) p.x=w; if (p.x>w) p.x=0; if (p.y<0) p.y=h; if (p.y>h) p.y=0;
        for (let j = i+1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot(p.x-q.x,p.y-q.y);
          if (d < 130) { ctx.strokeStyle=`rgba(100,100,100,${.12*(1-d/130)})`; ctx.lineWidth=.8; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); }
        }
        ctx.fillStyle="rgba(130,130,130,0.55)"; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize",resize); };
  }, []);
  return <canvas ref={ref} style={{ position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",opacity:.5 }} />;
}

function Terminal() {
  const [hist, setHist] = useState([{ t:"info", text:"➜  System online. Ask: 'What are your skills?' or type 'help'." }]);
  const [val, setVal] = useState(""); const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) {
      endRef.current?.scrollIntoView({ behavior:"smooth", block: "nearest" });
    } else {
      mounted.current = true;
    }
  }, [hist, busy]);
  const run = async (cmd) => {
    if (!cmd.trim() || busy) return;
    const input = cmd.trim();
    setHist(h => [...h, { t:"cmd", text:input }]); setVal(""); setBusy(true);
    await new Promise(r => setTimeout(r, 650));
    const reply = getReply(input);
    if (reply === "CLEAR_COMMAND") {
      setHist([{ t:"info", text:"➜  History cleared. System ready." }]);
    } else {
      setHist(h => [...h, { t:"resp", text:reply }]);
    }
    setBusy(false);
  };
  const QUICK = ["Skills?","Experience?","Projects?","Help?"];
  return (
    <div style={{ background:"#0a0a0a", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, overflow:"hidden", boxShadow:"0 60px 100px rgba(0,0,0,0.6)" }}>
      {/* title bar */}
      <div style={{ background:"#141414", padding:"12px 16px", display:"flex", alignItems:"center", gap:16, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display:"flex", gap:6 }}>
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c,opacity:.7 }} />)}
        </div>
        <span style={{ flex:1,textAlign:"center",fontFamily:"monospace",fontSize:11,color:"#555" }}>mohamed-agent — claude-mcp — 80×24</span>
      </div>
      {/* body */}
      <div style={{ padding:"20px 24px", fontFamily:"'Courier New',monospace", fontSize:13, height:360, display:"flex", flexDirection:"column" }}>
        <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:14, paddingBottom:8 }}>
          {hist.map((item,i) => (
            <div key={i} style={
              item.t==="cmd"  ? { color:"#ddd" } :
              item.t==="info" ? { color:"#f97316", opacity:.9 } :
              { color:"#e5e5e5", borderLeft:`2px solid ${ACCENT}`, paddingLeft:14, paddingBlock:6, lineHeight:1.6 }
            }>
              {item.t==="cmd" && <span style={{ color:"#60a5fa" }}>➜  </span>}{item.text}
            </div>
          ))}
          {busy && <div style={{ color:"#555", fontStyle:"italic", fontSize:11 }}>Processing…</div>}
          <div ref={endRef} />
        </div>
        <div style={{ display:"flex", gap:10, paddingTop:14, borderTop:"1px solid rgba(255,255,255,0.07)", alignItems:"center" }}>
          <span style={{ color:ACCENT }}>➜</span>
          <span style={{ color:"#60a5fa" }}>~</span>
          <input type="text" value={val} onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&run(val)}
            style={{ background:"transparent", border:"none", color:"white", width:"100%", fontFamily:"'Courier New',monospace", fontSize:13, outline:"none", caretColor:ACCENT }}
            placeholder="Type a question and press Enter…" />
        </div>
      </div>
      {/* quick prompts */}
      <div style={{ padding:"12px 24px 18px", display:"flex", flexWrap:"wrap", gap:8, borderTop:"1px solid rgba(255,255,255,0.04)" }}>
        {QUICK.map(q => (
          <button key={q} onClick={()=>run(q)} style={{ padding:"6px 14px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:6, fontFamily:"monospace", fontSize:11, color:"#888", cursor:"pointer" }}
            onMouseEnter={e=>{ e.target.style.background="rgba(255,255,255,0.1)"; e.target.style.color="white"; }}
            onMouseLeave={e=>{ e.target.style.background="rgba(255,255,255,0.04)"; e.target.style.color="#888"; }}>
            "{q}"
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── MAIN APP ─────────────────────────────────────────────────── */
export default function Portfolio() {
  const [pct, setPct]       = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [heroVis, setHeroVis] = useState(false);
  const [selProj, setSelProj] = useState(null);

  const { repos, loading: reposLoading } = useGitHubRepos("Le-Flame-888");
  
  // Filter and merge logic
  const allProjects = [
    ...PROJECTS,
    ...repos.filter(r => {
      const cleanName = r.name.toLowerCase();
      const isStatic = PROJECTS.some(p => p.name.toLowerCase() === cleanName);
      const isDupe = cleanName.includes("fraudshieldai mvp") || cleanName.includes("fraudshieldai-mvp");
      return !isStatic && !isDupe;
    })
  ];

  /* loader */
  useEffect(() => {
    let v = 0;
    const iv = setInterval(() => {
      v += Math.random() * 12 + 4;
      if (v >= 100) { clearInterval(iv); setPct(100); setTimeout(() => { setLoaded(true); window.scrollTo(0, 0); setTimeout(() => setHeroVis(true), 150); }, 450); }
      else setPct(Math.floor(v));
    }, 70);
    return () => clearInterval(iv);
  }, []);

  const heroItem = (delay) => ({
    opacity: heroVis ? 1 : 0,
    transform: heroVis ? "none" : "translateY(40px)",
    filter: heroVis ? "blur(0px)" : "blur(6px)",
    transition: `opacity .9s ease ${delay}s, transform .9s cubic-bezier(0.22,1,0.36,1) ${delay}s, filter .9s ease ${delay}s`,
  });

  const S = styles();

  return (
    <div style={{ fontFamily:"'DM Sans','Helvetica Neue',sans-serif", background:BG, color:"#111", overflowX:"hidden", overflowY:"auto" }}>
      <style>{CSS}</style>
      <Cursor />
      <Modal project={selProj} onClose={() => setSelProj(null)} />

      {/* ── LOADER ─────────────────────── */}
      <div style={{
        position:"fixed", inset:0, background:DARK, zIndex:9999,
        display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:24,
        transition: loaded ? "opacity .5s ease .1s, transform .6s cubic-bezier(0.76,0,.24,1) .1s" : "none",
        opacity: loaded ? 0 : 1, transform: loaded ? "translateY(-100%)" : "none", pointerEvents: loaded ? "none" : "all",
      }}>
        <div style={{ fontFamily:"'Courier New',monospace", fontSize:"clamp(52px,11vw,108px)", fontWeight:700, color:"white", letterSpacing:"-0.04em", lineHeight:1 }}>{pct}%</div>
        <div style={{ width:140, height:1, background:"#2a2a2a", position:"relative", overflow:"hidden", borderRadius:4 }}>
          <div style={{ position:"absolute", inset:0, background:ACCENT, width:`${pct}%`, transition:"width .1s ease", borderRadius:4 }} />
        </div>
        <div style={{ fontFamily:"monospace", fontSize:10, color:"#444", letterSpacing:"0.25em", textTransform:"uppercase" }}>Loading Portfolio</div>
      </div>

      {/* ── NAV ─────────────────────────── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, padding:"20px 40px", display:"flex", justifyContent:"space-between", alignItems:"center", mixBlendMode:"difference" }}>
        <div style={{ fontFamily:"monospace", fontSize:12, color:"white", letterSpacing:"0.06em", lineHeight:1.4, fontWeight:600 }}>
          Mohamed<br />Ait Mehaiss
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:28 }}>
          <div style={{ display:"flex", gap:28, background:"rgba(255,255,255,0.07)", backdropFilter:"blur(12px)", padding:"10px 26px", borderRadius:100, border:"1px solid rgba(255,255,255,0.08)" }}>
            {[["work","Projects"],["about","About"],["ai","Console"],["contact","Contact"]].map(([id,label]) => (
              <span key={id} onClick={()=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"})}
                style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.18em", color:"white", cursor:"pointer", transition:"color .2s" }}
                onMouseEnter={e=>e.target.style.color=ACCENT} onMouseLeave={e=>e.target.style.color="white"}>{label}</span>
            ))}
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────── */}
      <section style={{ minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", position:"relative", overflow:"hidden", padding:"100px 40px 60px", textAlign:"center" }}>
        <Canvas />
        {/* radial glow */}
        <div style={{ position:"absolute", top:"38%", left:"50%", transform:"translate(-50%,-50%)", width:700, height:700, background:`radial-gradient(circle, ${ACCENT}14 0%, transparent 70%)`, pointerEvents:"none" }} />

        <div style={{ position:"relative", zIndex:2, maxWidth:1100, width:"100%" }}>
          {/* badge */}
          <div style={{ ...heroItem(0.2), display:"inline-flex", alignItems:"center", gap:10, padding:"8px 20px", borderRadius:100, background:"rgba(255,255,255,0.55)", backdropFilter:"blur(12px)", border:"1px solid rgba(255,255,255,0.35)", marginBottom:48 }}>
            <span className="pulse-dot" style={{ width:7, height:7, borderRadius:"50%", background:ACCENT, display:"inline-block" }} />
            <span style={{ fontFamily:"monospace", fontSize:10, letterSpacing:"0.22em", textTransform:"uppercase" }}>Available for Internship & Remote Roles</span>
          </div>

          {/* title — character split */}
          <div style={{ overflow:"hidden", marginBottom:8 }}>
            <h1 style={{ ...heroItem(0.35), fontSize:"clamp(52px,9.5vw,140px)", fontWeight:700, letterSpacing:"-0.05em", lineHeight:0.88, textTransform:"uppercase", margin:0 }}>
              Mohamed
            </h1>
          </div>
          <div style={{ overflow:"hidden", marginBottom:48 }}>
            <h1 style={{ ...heroItem(0.5), fontSize:"clamp(52px,9.5vw,140px)", fontWeight:700, letterSpacing:"-0.05em", lineHeight:0.88, textTransform:"uppercase", margin:0, color:"transparent", WebkitTextStroke:`2px #111` }}>
              Ait Mehaiss
            </h1>
          </div>

          {/* subtitle */}
          <p style={{ ...heroItem(0.65), fontSize:"clamp(15px,1.5vw,20px)", color:"#666", maxWidth:520, margin:"0 auto 48px", lineHeight:1.75, fontWeight:300 }}>
            Full-Stack Developer crafting robust web & mobile products with{" "}
            <strong style={{ color:"#111", fontWeight:600 }}>Laravel</strong>,{" "}
            <strong style={{ color:"#111", fontWeight:600 }}>React.js</strong>, and modern{" "}
            <strong style={{ color:"#111", fontWeight:600 }}>Claude API & MCP</strong> AI integrations.
          </p>

          {/* CTAs */}
          <div style={{ ...heroItem(0.8), display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <MagBtn onClick={()=>document.getElementById("work")?.scrollIntoView({behavior:"smooth"})} style={S.btnPrimary}>
              View Work <span style={{ fontSize:14 }}>↗</span>
            </MagBtn>
            <MagBtn href="https://github.com/Le-Flame-888" style={S.btnOutline}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              GitHub
            </MagBtn>
            <MagBtn href="https://linkedin.com/in/mohamed-ait-mehaiss" style={S.btnOutline}>LinkedIn</MagBtn>
          </div>
        </div>

        {/* scroll cue */}
        <div className="bounce-y" style={{ ...heroItem(1.0), position:"absolute", bottom:36, left:"50%", transform:"translateX(-50%)" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="1.5"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────── */}
      <div style={{ background:"#111", color:"white", padding:"18px 0", overflow:"hidden", borderTop:"1px solid #1e1e1e" }}>
        <div className="marquee-wrap">
          <div className="marquee-inner" style={{ fontFamily:"monospace", fontSize:11, letterSpacing:"0.3em", textTransform:"uppercase", whiteSpace:"nowrap" }}>
            {[...MARQUEE,...MARQUEE].map((item,i) => (
              <span key={i}><span style={{ margin:"0 24px" }}>{item}</span><span style={{ color:ACCENT }}>•</span></span>
            ))}
          </div>
        </div>
      </div>

      {/* ── PROJECTS ─────────────────────── */}
      <section id="work" style={{ padding:"110px 60px", maxWidth:1500, margin:"0 auto" }}>
        <Reveal>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", borderBottom:"1px solid rgba(0,0,0,0.08)", paddingBottom:24, marginBottom:90 }}>
            <h2 style={{ fontSize:"clamp(32px,5vw,78px)", fontWeight:700, letterSpacing:"-0.05em", textTransform:"uppercase", margin:0 }}>Selected Work</h2>
            <span style={{ fontFamily:"monospace", fontSize:12, color:"#999" }}>(2024 — 2026)</span>
          </div>
        </Reveal>

        {reposLoading && <div style={{ textAlign:"center", padding:40, fontFamily:"monospace", color:"#999" }}>Fetching GitHub repositories...</div>}

        {allProjects.map((proj, i) => (
          <Reveal key={proj.name} delay={0.1}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center", marginBottom:100 }}
              className="proj-row">
              {i%2===0 ? <>
                <ProjectVisual proj={proj} onOpen={() => setSelProj(proj)} />
                <ProjectInfo  proj={proj} onOpen={() => setSelProj(proj)} />
              </> : <>
                <ProjectInfo  proj={proj} onOpen={() => setSelProj(proj)} />
                <ProjectVisual proj={proj} onOpen={() => setSelProj(proj)} />
              </>}
            </div>
          </Reveal>
        ))}
      </section>

      {/* ── SKILLS ─────────────────────── */}
      <section style={{ background:"white", padding:"90px 60px" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <Reveal>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", borderBottom:"1px solid rgba(0,0,0,0.07)", paddingBottom:24, marginBottom:64 }}>
              <h2 style={{ fontSize:"clamp(28px,4vw,62px)", fontWeight:700, letterSpacing:"-0.05em", textTransform:"uppercase", margin:0 }}>Technical Skills</h2>
            </div>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
            {Object.entries(SKILLS).map(([cat,items], ci) => (
              <Reveal key={cat} delay={ci*0.07}>
                <div style={{ padding:"22px 24px", background:BG, borderRadius:12, border:"1px solid rgba(0,0,0,0.06)" }}>
                  <div style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.18em", color:ACCENT, marginBottom:14 }}>{cat}</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {items.map(s => <span key={s} style={S.tag}>{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI TERMINAL ─────────────────── */}
      <section id="ai" style={{ background:DARK, padding:"110px 60px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(to right,#191919 1px,transparent 1px),linear-gradient(to bottom,#191919 1px,transparent 1px)", backgroundSize:"48px 48px", opacity:.18, pointerEvents:"none" }} />
        <div style={{ maxWidth:920, margin:"0 auto", position:"relative", zIndex:1 }}>
          <Reveal>
            <div style={{ textAlign:"center", marginBottom:60 }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"7px 18px", borderRadius:100, border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.04)", marginBottom:24 }}>
                <span className="pulse-dot" style={{ width:6, height:6, borderRadius:"50%", background:"#f97316", display:"inline-block" }} />
                <span style={{ fontFamily:"monospace", fontSize:10, letterSpacing:"0.22em", textTransform:"uppercase", color:"white" }}>Anthropic Powered</span>
              </div>
              <h2 style={{ fontSize:"clamp(28px,5vw,64px)", fontWeight:700, letterSpacing:"-0.05em", color:"white", margin:"0 0 16px" }}>Query My Agent</h2>
              <p style={{ color:"#666", fontWeight:300, maxWidth:420, margin:"0 auto", fontSize:16 }}>Ask about my skills, experience, certifications, and capabilities.</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}><Terminal /></Reveal>
        </div>
      </section>

      {/* ── ABOUT / EXPERIENCE ─────────────────────── */}
      <section id="about" style={{ background:"white", padding:"110px 60px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:90 }}>
          {/* Left sticky */}
          <div>
            <div style={{ position:"sticky", top:120 }}>
              <Reveal>
                <h2 style={{ fontSize:"clamp(28px,3.5vw,54px)", fontWeight:700, letterSpacing:"-0.04em", textTransform:"uppercase", marginBottom:24 }}>Career &<br />Education</h2>
                <div style={{ width:52, height:3, background:ACCENT, marginBottom:28 }} />
                <p style={{ color:"#666", lineHeight:1.8, fontWeight:300, marginBottom:40, fontSize:16 }}>
                  Full-stack developer blending system architecture with modern front-end platforms. Specialising in microservices design patterns and Anthropic Claude integrations.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.18em", color:ACCENT, marginBottom:16 }}>Academic Foundation</div>
                <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:32 }}>
                  {EDU.map(e => (
                    <div key={e.deg} style={{ padding:"16px 20px", background:BG, borderRadius:10, borderLeft:`3px solid rgba(0,0,0,0.06)` }}>
                      <div style={{ fontWeight:600, fontSize:14, marginBottom:4 }}>{e.deg}</div>
                      <div style={{ fontFamily:"monospace", fontSize:11, color:"#999" }}>{e.school} / {e.year}</div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.18em", color:ACCENT, marginBottom:16 }}>Anthropic Credentials</div>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {CERTS.map(c => (
                    <div key={c.title} style={{ padding:"16px 20px", background:"white", borderRadius:10, border:"1px solid rgba(0,0,0,0.07)", borderLeft:`3px solid ${ACCENT}` }}>
                      <div style={{ fontWeight:600, fontSize:13, marginBottom:5 }}>{c.title}</div>
                      <div style={{ fontFamily:"monospace", fontSize:10, color:"#aaa" }}>{c.org} · {c.date}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right timeline */}
          <div style={{ borderLeft:"1px solid rgba(0,0,0,0.08)", paddingLeft:52, display:"flex", flexDirection:"column", gap:52 }}>
            {EXP.map((e, i) => (
              <Reveal key={e.role} delay={i*0.1}>
                <div style={{ position:"relative" }} className="timeline-item">
                  <div style={{ position:"absolute", left:-58, top:5, width:10, height:10, borderRadius:"50%", border:`2px solid ${i===0?ACCENT:"#ccc"}`, background:"white", transition:"background .2s" }} className="tl-dot" />
                  <h3 style={{ fontSize:22, fontWeight:700, letterSpacing:"-0.03em", marginBottom:8 }}>{e.role}</h3>
                  <div style={{ fontFamily:"monospace", fontSize:11, color:i===0?ACCENT:"#aaa", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:18 }}>{e.company}, {e.loc} · {e.period}</div>
                  <ul style={{ paddingLeft:20, color:"#666", lineHeight:1.75, display:"flex", flexDirection:"column", gap:8 }}>
                    {e.bullets.map(b => <li key={b} style={{ fontSize:14 }}>{b}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div style={{ position:"relative" }}>
                <div style={{ position:"absolute", left:-58, top:5, width:10, height:10, borderRadius:"50%", border:"2px solid #ccc", background:"white" }} />
                <h3 style={{ fontSize:22, fontWeight:700, letterSpacing:"-0.03em", marginBottom:18 }}>Languages</h3>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  {[["Arabic","Native"],["French","Fluent"],["English","Fluent"]].map(([l,v]) => (
                    <div key={l} style={{ padding:"14px 22px", background:BG, borderRadius:10, textAlign:"center" }}>
                      <div style={{ fontWeight:700, fontSize:15 }}>{l}</div>
                      <div style={{ fontSize:11, color:ACCENT, fontFamily:"monospace", marginTop:4 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────── */}
      <section id="contact" style={{ background:BG, padding:"130px 60px", borderTop:"1px solid rgba(0,0,0,0.06)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", textAlign:"center" }}>
          <Reveal>
            <div style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.28em", color:ACCENT, marginBottom:28 }}>Status: Open to Internships & Remote Contracts</div>
            <h2 style={{ fontSize:"clamp(48px,10vw,130px)", fontWeight:700, letterSpacing:"-0.06em", textTransform:"uppercase", lineHeight:0.88, marginBottom:70 }}>
              Let's Work<br />Together
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <div style={{ display:"flex", justifyContent:"center", gap:48, flexWrap:"wrap", marginBottom:90 }}>
              <a href="mailto:aitmehaissmohamed@gmail.com" style={{ display:"flex", alignItems:"center", gap:10, fontSize:18, fontWeight:500, color:"#111", textDecoration:"none", borderBottom:"1px solid rgba(0,0,0,0.12)", paddingBottom:4, transition:"color .2s, border-color .2s" }}
                onMouseEnter={e=>{e.currentTarget.style.color=ACCENT;e.currentTarget.style.borderColor=ACCENT;}}
                onMouseLeave={e=>{e.currentTarget.style.color="#111";e.currentTarget.style.borderColor="rgba(0,0,0,0.12)";}}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                aitmehaissmohamed@gmail.com
              </a>
              <a href="tel:+212693109220" style={{ display:"flex", alignItems:"center", gap:10, fontSize:18, fontWeight:500, color:"#111", textDecoration:"none", borderBottom:"1px solid rgba(0,0,0,0.12)", paddingBottom:4 }}>
                +212 693 109 220
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32, borderTop:"1px solid rgba(0,0,0,0.06)", paddingTop:48 }}>
              <div>
                <div style={{ fontFamily:"monospace", fontSize:9, textTransform:"uppercase", letterSpacing:"0.22em", color:"#bbb", marginBottom:16 }}>Links</div>
                {[["LinkedIn","https://linkedin.com/in/mohamed-ait-mehaiss"],["GitHub","https://github.com/Le-Flame-888"]].map(([lbl,url]) => (
                  <a key={lbl} href={url} target="_blank" rel="noopener noreferrer" style={{ display:"block", fontWeight:600, color:"#111", textDecoration:"none", marginBottom:8, transition:"color .2s" }}
                    onMouseEnter={e=>e.target.style.color=ACCENT} onMouseLeave={e=>e.target.style.color="#111"}>{lbl}</a>
                ))}
              </div>
              <div>
                <div style={{ fontFamily:"monospace", fontSize:9, textTransform:"uppercase", letterSpacing:"0.22em", color:"#bbb", marginBottom:16 }}>Location</div>
                <div style={{ fontWeight:600, marginBottom:4 }}>Témara, Morocco</div>
                <div style={{ color:"#999" }}>Remote · Global</div>
              </div>
              <div>
                <div style={{ fontFamily:"monospace", fontSize:9, textTransform:"uppercase", letterSpacing:"0.22em", color:"#bbb", marginBottom:16 }}>Stack</div>
                <div style={{ fontWeight:600, marginBottom:4 }}>Laravel / FastAPI</div>
                <div style={{ color:"#999" }}>React / Flutter</div>
              </div>
              <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"flex-end" }}>
                <MagBtn onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{ width:50, height:50, borderRadius:"50%", border:"1px solid rgba(0,0,0,0.1)", background:"white", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", transition:"background .2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background=ACCENT}
                  onMouseLeave={e=>e.currentTarget.style.background="white"}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="1.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
                </MagBtn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer style={{ background:"#111", padding:"24px 40px", textAlign:"center" }}>
        <p style={{ fontFamily:"monospace", fontSize:10, color:"rgba(255,255,255,0.25)", letterSpacing:"0.18em", textTransform:"uppercase" }}>© 2026 Mohamed Ait Mehaiss · Built with React</p>
      </footer>
    </div>
  );
}

/* ── SUB-COMPONENTS ────────────────────────────────────── */
function ProjectVisual({ proj, onOpen }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onOpen}
      style={{ borderRadius:10, overflow:"hidden", aspectRatio:"16/10", background:proj.bg, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", cursor:"pointer",
        transform: hov ? "scale(1.02) translateY(-4px)" : "scale(1) translateY(0)",
        transition:"transform .5s cubic-bezier(0.22,1,0.36,1), box-shadow .5s ease",
        boxShadow: hov ? "0 40px 80px rgba(0,0,0,0.25)" : "0 10px 30px rgba(0,0,0,0.1)" }}>
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(255,255,255,0.04) 0%,transparent 60%)" }} />
      <div style={{ textAlign:"center", color:"white", padding:32, position:"relative", zIndex:1 }}>
        <div style={{ fontSize:"clamp(32px,4vw,56px)", fontWeight:800, letterSpacing:"-0.05em", opacity: hov?.3:.1, transition:"opacity .4s ease", textTransform:"uppercase" }}>{proj.name}</div>
        <div style={{ fontFamily:"monospace", fontSize:11, letterSpacing:"0.22em", textTransform:"uppercase", color:ACCENT, marginTop:14, opacity: hov?1:.6, transition:"opacity .4s ease" }}>{proj.cat}</div>
      </div>
      {/* corner accent */}
      <div style={{ position:"absolute", bottom:0, right:0, width:120, height:120, borderTop:`1px solid rgba(255,255,255,0.06)`, borderLeft:`1px solid rgba(255,255,255,0.06)`, opacity: hov?1:0, transition:"opacity .3s ease" }} />
    </div>
  );
}

function ProjectInfo({ proj, onOpen }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.18em", color:ACCENT }}>{proj.cat}</div>
      <h3 style={{ fontSize:"clamp(28px,3vw,52px)", fontWeight:700, letterSpacing:"-0.04em", lineHeight:1, margin:0, cursor:"pointer" }} onClick={onOpen}>{proj.name}</h3>
      <p style={{ color:"#666", lineHeight:1.75, fontWeight:300, fontSize:16 }}>{proj.desc}</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
        {proj.stack.map(s => <span key={s} style={{ padding:"5px 14px", border:"1px solid rgba(0,0,0,0.09)", borderRadius:100, fontFamily:"monospace", fontSize:10, textTransform:"uppercase", color:"#666", background:"white", letterSpacing:"0.08em" }}>{s}</span>)}
      </div>
      <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
        <MagBtn onClick={onOpen} style={{ display:"inline-flex", alignItems:"center", gap:8, fontFamily:"monospace", fontSize:11, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", color:"#111", textDecoration:"none", marginTop:8, border:"none", background:"none", padding:0, cursor:"pointer", transition:"color .2s" }}
          onMouseEnter={e=>e.currentTarget.style.color=ACCENT} onMouseLeave={e=>e.currentTarget.style.color="#111"}>
          Details <span style={{ fontSize:14 }}>+</span>
        </MagBtn>
        <MagBtn href={proj.gh} style={{ display:"inline-flex", alignItems:"center", gap:8, fontFamily:"monospace", fontSize:11, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", color:"#111", textDecoration:"none", marginTop:8, border:"none", background:"none", padding:0, cursor:"pointer", transition:"color .2s" }}
          onMouseEnter={e=>e.currentTarget.style.color=ACCENT} onMouseLeave={e=>e.currentTarget.style.color="#111"}>
          GitHub <span style={{ fontSize:14 }}>↗</span>
        </MagBtn>
      </div>
    </div>
  );
}

/* ── STYLES ───────────────────────────────────────────── */
function styles() {
  return {
    btnPrimary: {
      display:"inline-flex", alignItems:"center", gap:8,
      background:"#111", color:"white", padding:"13px 30px", borderRadius:100,
      fontFamily:"monospace", fontSize:11, fontWeight:600, letterSpacing:"0.14em", textTransform:"uppercase",
      border:"none", cursor:"pointer", textDecoration:"none",
      transition:"background .22s ease, box-shadow .22s ease",
    },
    btnOutline: {
      display:"inline-flex", alignItems:"center", gap:8,
      background:"white", color:"#111", padding:"12px 26px", borderRadius:100,
      fontFamily:"monospace", fontSize:11, fontWeight:600, letterSpacing:"0.14em", textTransform:"uppercase",
      border:"1px solid rgba(0,0,0,0.11)", cursor:"pointer", textDecoration:"none",
      transition:"background .22s ease",
    },
    tag: {
      padding:"5px 13px", border:"1px solid rgba(0,0,0,0.08)", borderRadius:100,
      fontFamily:"monospace", fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", color:"#666", background:"white",
    },
  };
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,600;0,9..40,700;0,9..40,800&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 4px; }
body { font-family: 'DM Sans', sans-serif; }
.pulse-dot { animation: pulse-a 2s ease-in-out infinite; }
@keyframes pulse-a { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.85)} }
.bounce-y { animation: bounce-y 2.2s ease-in-out infinite; }
@keyframes bounce-y { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(10px)} }
.marquee-wrap { overflow:hidden; white-space:nowrap; }
.marquee-inner { display:inline-block; animation:marquee 26s linear infinite; }
@keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
.timeline-item:hover .tl-dot { background:${ACCENT} !important; border-color:${ACCENT} !important; }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); z-index: 10000; display: flex; alignItems: center; justifyContent: center; padding: 20px; animation: fade-in 0.3s ease; }
.modal-content { background: white; width: 100%; maxWidth: 700px; borderRadius: 12px; position: relative; animation: slide-up 0.4s cubic-bezier(0.22, 1, 0.36, 1); overflow: hidden; }
.modal-close { position: absolute; top: 20px; right: 20px; background: rgba(0,0,0,0.1); border: none; width: 32px; height: 32px; borderRadius: 50%; cursor: pointer; display: flex; alignItems: center; justifyContent: center; fontSize: 20px; color: white; transition: background 0.2s; z-index: 10; }
.modal-close:hover { background: rgba(0,0,0,0.2); }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes slide-up { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
a:hover, button:hover { outline:none; }

/* ── RESPONSIVENESS ────────────────────── */
@media (max-width: 1024px) {
  section { padding: 80px 40px !important; }
  .proj-row { gap: 40px !important; }
}

@media (max-width: 768px) {
  nav { padding: 15px 20px !important; }
  nav > div:last-child { display: none !important; } /* Hide desktop nav menu */
  
  .proj-row { grid-template-columns: 1fr !important; gap: 32px !important; margin-bottom: 60px !important; }
  .proj-row > *:nth-child(1) { order: 2; }
  .proj-row > *:nth-child(2) { order: 1; }
  
  #about > div { grid-template-columns: 1fr !important; gap: 60px !important; }
  #about > div > div:first-child { position: static !important; }
  
  #contact > div > div:last-child { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
  
  .modal-content { height: 100%; maxHeight: 100%; borderRadius: 0; overflow-y: auto; }
  .modal-content > div:last-child { padding: 30px 24px !important; }
  .modal-content > div:last-child > div:nth-child(3) { grid-template-columns: 1fr !important; }
}

@media (max-width: 480px) {
  section { padding: 60px 20px !important; }
  h1 { font-size: 52px !important; }
  #contact > div > div:last-child { grid-template-columns: 1fr !important; text-align: center; }
  #contact > div > div:last-child > div:last-child { justify-content: center !important; }
}
`;
