import { useEffect, useMemo, useState } from "react";
import ThreeHeadquarters from "./ThreeHeadquarters";
import { Activity, ArrowRight, Bell, BookOpen, Box, Check, ChevronRight, Command, Cpu, Gamepad2, Github, Home, Laptop, Layers3, Monitor, Plus, Settings2, ShieldCheck, Smartphone, Sparkles, Terminal, X } from "lucide-react";

type Setup = { company: string; baseName: string; completed: boolean };
type Project = { id: number; name: string; family: string; template: string; updated: string };
const STORAGE_KEY = "osc-studio-v1";
const defaultSetup: Setup = { company: "C00LKIDD Systems", baseName: "NovaOS", completed: false };
const initialProjects: Project[] = [
  { id: 1, name: "NovaOS Concept", family: "Desktop", template: "Linux-inspired", updated: "Starter project" },
  { id: 2, name: "PocketOS", family: "Mobile", template: "Mobile minimal", updated: "Starter project" }
];

type SavedWorkspace = { setup: Setup; projects: Project[]; tutorialDone: boolean };

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "number" &&
    typeof item.name === "string" &&
    typeof item.family === "string" &&
    typeof item.template === "string" &&
    typeof item.updated === "string";
}

function readSaved(): SavedWorkspace | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;

    const record = parsed as Record<string, unknown>;
    const rawSetup = record.setup && typeof record.setup === "object"
      ? record.setup as Record<string, unknown>
      : {};
    const setup: Setup = {
      company: typeof rawSetup.company === "string" && rawSetup.company.trim()
        ? rawSetup.company
        : defaultSetup.company,
      baseName: typeof rawSetup.baseName === "string" && rawSetup.baseName.trim()
        ? rawSetup.baseName
        : defaultSetup.baseName,
      completed: rawSetup.completed === true
    };
    const projects = Array.isArray(record.projects)
      ? record.projects.filter(isProject)
      : initialProjects;

    return {
      setup,
      projects,
      tutorialDone: record.tutorialDone === true
    };
  } catch {
    // A damaged or blocked localStorage entry must never prevent the studio from opening.
    return null;
  }
}

export default function App() {
  const saved = useMemo(readSaved, []);
  const [phase, setPhase] = useState<"boot" | "loading" | "app">("boot");
  const [setup, setSetup] = useState<Setup>(saved?.setup || defaultSetup);
  const [companyInput, setCompanyInput] = useState(saved?.setup?.company || defaultSetup.company);
  const [baseInput, setBaseInput] = useState(saved?.setup?.baseName || defaultSetup.baseName);
  const [projects, setProjects] = useState<Project[]>(saved?.projects || initialProjects);
  const [active, setActive] = useState("office");
  const [tutorialOpen, setTutorialOpen] = useState(saved?.tutorialDone !== true);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState(`${saved?.setup?.baseName || defaultSetup.baseName} Project`);
  const [newFamily, setNewFamily] = useState("Desktop");
  const [terminalLines, setTerminalLines] = useState<string[]>(["OSC BIOS v0.1.0", "Initializing virtual workspace...", "Checking local project storage..."]);

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase("loading"), 1750);
    const t2 = window.setTimeout(() => setPhase("app"), 3450);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        schemaVersion: 1,
        setup,
        projects,
        tutorialDone: !tutorialOpen
      }));
    } catch {
      // Keep the current session usable if browser storage is unavailable or full.
    }
  }, [setup, projects, tutorialOpen]);

  useEffect(() => {
    if (phase !== "boot") return;
    const lines = ["Mounting /studio/core", "Loading 3D office renderer", "Restoring local workspace", "Checking project templates", "Simulation engine ready"];
    let i = 0;
    const timer = window.setInterval(() => {
      if (i < lines.length) { setTerminalLines(prev => [...prev, lines[i]]); i++; }
      else window.clearInterval(timer);
    }, 380);
    return () => window.clearInterval(timer);
  }, [phase]);

  const finishSetup = () => {
    const next = { company: companyInput.trim() || defaultSetup.company, baseName: baseInput.trim() || defaultSetup.baseName, completed: true };
    setSetup(next);
    setTerminalLines(prev => [...prev, "setup.company = saved", "setup.os_base = saved", "workspace.persist() -> OK"]);
    setActive("office");
  };

  const createProject = () => {
    const projectNumber = projects.length + 1;
    const project: Project = {
      id: Date.now(),
      name: newName.trim() || `${setup.baseName} ${projectNumber}`,
      family: newFamily,
      template: newFamily === "Mobile"
        ? `${setup.baseName} Mobile starter`
        : `${setup.baseName} Desktop starter`,
      updated: "Just created"
    };
    setProjects(prev => [project, ...prev]);
    setShowCreate(false);
    setActive("projects");
  };

  const nav = [
    { id: "office", label: "Office", icon: Home },
    { id: "projects", label: "My OS projects", icon: Layers3 },
    { id: "tutorial", label: "Creator tutorial", icon: BookOpen },
    { id: "console", label: "Studio console", icon: Terminal },
    { id: "settings", label: "Workspace settings", icon: Settings2 }
  ];

  if (phase !== "app") return <div className="boot-screen">
    <div className="boot-grid" />
    <div className="boot-brand"><div className="brand-mark"><Command size={25}/></div><span>OS CREATOR <b>STUDIO</b></span></div>
    <div className="boot-center">
      <div className="boot-orbit"><div className="orbit-core"><Cpu size={34}/></div><i/><i/><i/></div>
      <p className="eyebrow">{phase === "boot" ? "FIRMWARE / STARTUP SEQUENCE" : "INITIALIZING SIMULATION"}</p>
      <h1>{phase === "boot" ? "Building your workspace" : "Preparing your office"}</h1>
      <p className="muted">{phase === "boot" ? "Loading the tools behind your next operating system." : "Restoring your studio, projects and creative space."}</p>
      <div className="terminal-window"><div className="terminal-top"><span/><span/><span/><small>osc-terminal — startup</small></div>
        {terminalLines.map((line, i) => <div className="terminal-line" key={i}><span>›</span> {line}</div>)}
        <div className="terminal-line cursor-line"><span>›</span> <i/></div>
      </div>
      <div className="load-track"><span className={phase === "loading" ? "load-fill full" : "load-fill"}/></div>
      <div className="load-caption"><span>{phase === "boot" ? "SYSTEM CHECK" : "SIMULATION READY"}</span><span>{phase === "boot" ? "01 / 02" : "02 / 02"}</span></div>
    </div>
    <div className="boot-footer"><span>LOCAL SIMULATION ENVIRONMENT</span><span>BUILD 0.1.0 · EARLY DEVELOPMENT</span></div>
  </div>;

  if (!setup.completed) return <main className="setup-screen">
    <div className="setup-glow"/>
    <div className="setup-card">
      <div className="brand-lockup"><div className="brand-mark"><Command size={23}/></div><div><b>OS CREATOR STUDIO</b><small>YOUR OPERATING SYSTEM WORKSHOP</small></div></div>
      <div className="setup-progress"><span/><span/><span/></div>
      <p className="eyebrow">FIRST-TIME CONFIGURATION · 01</p>
      <h1>Welcome to your<br/><em>own studio.</em></h1>
      <p className="muted">Before opening the office, let's set up your company and the default base name for the operating systems you create.</p>
      <label>Company / studio name</label>
      <input value={companyInput} onChange={e => setCompanyInput(e.target.value)} placeholder="Your company name" maxLength={48}/>
      <label>Default OS base name</label>
      <input value={baseInput} onChange={e => setBaseInput(e.target.value)} placeholder="NovaOS" maxLength={32}/>
      <div className="save-note"><ShieldCheck size={17}/><span>These settings are saved in this browser and restored when you return. No account required for this preview.</span></div>
      <button className="primary-btn wide" onClick={finishSetup}>Create my workspace <ArrowRight size={17}/></button>
      <p className="tiny-note">OS Creator Studio is in active development. Some tools and export formats are not available yet.</p>
    </div>
  </main>;

  return <div className={active === "office" ? "studio-shell immersive-shell" : "studio-shell"}>
    {active === "office" && <ThreeHeadquarters company={setup.company} ownerName="Owner" projectCount={projects.length} onCreateProject={() => setShowCreate(true)} onNavigate={setActive} />}
    <aside className="sidebar">
      <div className="side-brand"><div className="brand-mark"><Command size={21}/></div><div><b>OS CREATOR</b><small>STUDIO <span>PREVIEW</span></small></div></div>
      <div className="workspace-switch"><div className="workspace-avatar">{setup.company.slice(0,1).toUpperCase()}</div><div><b>{setup.company}</b><small>Personal workspace</small></div><ChevronRight size={15}/></div>
      <p className="side-label">WORKSPACE</p>
      <nav>{nav.map(item => <button key={item.id} className={active === item.id ? "nav-item selected" : "nav-item"} onClick={() => setActive(item.id)}><item.icon size={17}/>{item.label}{item.id === "projects" && <span className="nav-count">{projects.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="status-dot"/><span>Simulation engine ready</span><small>v0.1.0</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumbs">Workspace <ChevronRight size={14}/><b>{nav.find(n => n.id === active)?.label || "Office"}</b></div><div className="top-actions"><span className="dev-pill"><i/> IN DEVELOPMENT</span><button className="icon-btn" title="Notifications"><Bell size={17}/></button><div className="profile-chip">{setup.company.slice(0,1).toUpperCase()}</div></div></header>
      {active === "office" && <section className="page-content office-page">
        <div className="welcome-row"><div><p className="eyebrow">YOUR CREATIVE HEADQUARTERS</p><h1>Welcome to the office.</h1><p className="muted">Your studio is ready, {setup.company}. Explore the space and start building.</p></div><button className="primary-btn" onClick={() => setShowCreate(true)}><Plus size={17}/> Create new OS</button></div>
        <div className="development-banner"><div className="banner-icon"><Sparkles size={20}/></div><div><b>We're building something big.</b><p>OS Creator Studio is under active development. The office simulation and project setup are available now; the visual OS editor and export tools are coming soon.</p></div><a href="https://github.com/anyelo888ra-ux/OS-Creator-Studio/issues/new/choose" target="_blank" rel="noreferrer">Request early access <ArrowRight size={14}/></a></div>
        <div className="office-heading"><div><h2>Your office</h2><p className="muted">A 3D-inspired interactive map of your current headquarters.</p></div><span className="location-tag"><span/> HOME BASE · ONLINE</span></div>
        <div className="office-map">
          <div className="map-topline"><span><Activity size={14}/> LIVE SIMULATION</span><span>LOCATION 001 / HOME</span></div>
          <div className="map-scene">
            <div className="map-grid-lines"/>
            <div className="scene-label label-house">HOME OFFICE <small>YOUR HEADQUARTERS</small></div>
            <div className="house-shadow"/>
            <div className="house-3d">
              <div className="house-roof"/>
              <div className="house-wall wall-front"><div className="window win-a"/><div className="window win-b"/><div className="door"/></div>
              <div className="house-wall wall-side"><div className="window win-c"/></div>
              <div className="house-base"/>
            </div>
            <div className="tree tree-one"><i/><b/></div><div className="tree tree-two"><i/><b/></div>
            <div className="pathway"/>
            <button className="map-pin pin-work" onClick={() => setActive("projects")}><Laptop size={15}/><span>WORKSHOP</span></button>
            <button className="map-pin pin-tutorial" onClick={() => setActive("tutorial")}><BookOpen size={15}/><span>TUTORIAL</span></button>
            <div className="map-coordinates">X: 014.82 · Y: 008.21<br/>ZONE: STARTER-HOME</div>
          </div>
          <div className="map-footer"><span><span className="status-dot"/> You are at your home office</span><button onClick={() => setActive("tutorial")}>Explore controls <ArrowRight size={14}/></button></div>
        </div>
        <div className="quick-grid">
          <button className="quick-card" onClick={() => setActive("projects")}><div className="quick-icon purple"><Layers3/></div><b>OS Projects</b><span>{projects.length} projects saved</span><ChevronRight size={16}/></button>
          <button className="quick-card" onClick={() => setActive("tutorial")}><div className="quick-icon blue"><BookOpen/></div><b>Creator tutorial</b><span>Learn your way around</span><ChevronRight size={16}/></button>
          <button className="quick-card" onClick={() => setActive("console")}><div className="quick-icon green"><Terminal/></div><b>Studio console</b><span>View saved workspace data</span><ChevronRight size={16}/></button>
        </div>
      </section>}
      {active === "projects" && <section className="page-content"><div className="welcome-row"><div><p className="eyebrow">YOUR OPERATING SYSTEMS</p><h1>My OS projects</h1><p className="muted">Your creations are saved locally in this browser.</p></div><button className="primary-btn" onClick={() => setShowCreate(true)}><Plus size={17}/> Create OS</button></div><div className="project-grid">{projects.map(p => <article className="project-card" key={p.id}><div className="project-art"><Monitor size={35}/><span>{p.family.toUpperCase()}</span></div><div className="project-info"><div><b>{p.name}</b><small>{p.template} · {p.updated}</small></div><span className="status-tag">DRAFT</span></div><button className="secondary-btn" onClick={() => setActive("console")}>Project details <ArrowRight size={14}/></button></article>)}</div>{projects.length === 0 && <div className="empty-state"><Box size={34}/><h3>No projects yet</h3><p>Create your first operating system to get started.</p></div>}</section>}
      {active === "tutorial" && <section className="page-content tutorial-page"><p className="eyebrow">CREATOR ACADEMY</p><h1>Learn the studio.</h1><p className="muted">A quick introduction to your new headquarters.</p><div className="tutorial-layout"><div className="tutorial-list">{["Your home office","Create your first OS","The studio console","Early access & feedback"].map((t,i)=><button className={tutorialStep===i?"tutorial-step active":"tutorial-step"} key={t} onClick={()=>setTutorialStep(i)}><span>0{i+1}</span><b>{t}</b><ChevronRight size={15}/></button>)}</div><article className="tutorial-content"><div className="tutorial-illustration"><div className="tutorial-orb"><BookOpen size={38}/></div></div><p className="eyebrow">LESSON 0{tutorialStep+1}</p><h2>{["Welcome to your home office","Create an operating system","Your studio console","Join the early access program"][tutorialStep]}</h2><p className="muted">{["This 3D-inspired map is your headquarters for now. Use the Workshop and Tutorial markers to jump to different areas. More rooms will unlock as the studio grows.","Use the Create OS button to start a project. Choose a mobile or desktop family, give it a name and save it to your local project list. The full visual editor is still in development.","The console shows your saved company settings and project data. Your current preview stores information in this browser using local storage.","Found a bug or want to test upcoming features? Open an issue on GitHub and choose the Early Access Request template. A maintainer will review it."][tutorialStep]}</p><div className="tutorial-controls"><button className="secondary-btn" disabled={tutorialStep===0} onClick={()=>setTutorialStep(s=>s-1)}>Previous</button><button className="primary-btn" onClick={()=>{if(tutorialStep<3)setTutorialStep(s=>s+1);else {setTutorialOpen(false);setActive("office");}}}>{tutorialStep===3?"Finish tutorial":"Next lesson"} <ArrowRight size={15}/></button></div></article></div></section>}
      {active === "console" && <section className="page-content"><p className="eyebrow">DEVELOPER TOOLS</p><h1>Studio console</h1><p className="muted">A readable view of the workspace data saved on this device.</p><div className="console-card"><div className="console-header"><Terminal size={17}/> osc-console <span>LOCAL STORAGE</span></div><div className="console-output"><p><i>$</i> osc workspace inspect</p><p><em>company</em> = "{setup.company}"</p><p><em>default_os_base</em> = "{setup.baseName}"</p><p><em>projects_count</em> = {projects.length}</p><p><em>storage</em> = "browser.localStorage"</p><p className="success-text">✓ Workspace data persisted successfully.</p><p><i>$</i> osc projects list</p>{projects.map(p=><p key={p.id}>- {p.name} <span className="console-muted">[{p.family}]</span></p>)}</div></div><div className="info-note"><ShieldCheck size={18}/> Data is stored only in this browser. Clearing site data or using another device will not sync it. Cloud accounts and sync are planned for a later release.</div></section>}
      {active === "settings" && <section className="page-content"><p className="eyebrow">PREFERENCES</p><h1>Workspace settings</h1><p className="muted">Update your studio identity and default OS naming.</p><div className="settings-card"><label>Company / studio name</label><input value={companyInput} onChange={e=>setCompanyInput(e.target.value)}/><label>Default OS base name</label><input value={baseInput} onChange={e=>setBaseInput(e.target.value)}/><button className="primary-btn" onClick={()=>{setSetup(s=>({...s,company:companyInput.trim()||s.company,baseName:baseInput.trim()||s.baseName}));setTerminalLines(p=>[...p,"settings.update() -> OK"]);}}>Save settings <Check size={16}/></button></div></section>}
      <footer className="main-footer"><span>OS CREATOR STUDIO <b>0.1.0</b></span><span>Made for creators · <a href="https://github.com/anyelo888ra-ux/OS-Creator-Studio" target="_blank" rel="noreferrer"><Github size={13}/> GitHub</a></span></footer>
    </main>
    {showCreate && <div className="modal-backdrop" onClick={()=>setShowCreate(false)}><div className="create-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">NEW PROJECT</p><h2>Create an OS</h2></div><button className="icon-btn" onClick={()=>setShowCreate(false)}><X size={18}/></button></div><label>Operating system name</label><input value={newName} onChange={e=>setNewName(e.target.value)} autoFocus/><label>Choose a platform family</label><div className="family-options"><button className={newFamily==="Desktop"?"family-option chosen":"family-option"} onClick={()=>setNewFamily("Desktop")}><Monitor/><b>Desktop</b><small>Linux · Windows · macOS style</small></button><button className={newFamily==="Mobile"?"family-option chosen":"family-option"} onClick={()=>setNewFamily("Mobile")}><Smartphone/><b>Mobile</b><small>Android · iOS style</small></button></div><div className="info-note"><Sparkles size={17}/> This creates a starter project record. The visual editor and downloadable export are coming in future updates.</div><button className="primary-btn wide" onClick={createProject}>Create project <ArrowRight size={16}/></button></div></div>}
    {tutorialOpen && <div className="tutorial-popover"><button className="dismiss" onClick={()=>setTutorialOpen(false)}><X size={15}/></button><div className="quick-icon blue"><Gamepad2/></div><div><b>First time here?</b><p>Take the guided tour to discover your studio.</p><button onClick={()=>{setTutorialOpen(false);setActive("tutorial");}}>Start creator tutorial <ArrowRight size={14}/></button></div></div>}
  </div>;
}
