import { Link } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { SEO } from "@/components/SEO";
import { ProjectsList } from "@/components/ProjectsList";
import { ParticleCanvas, CursorGlow, ScrambleText, Magnetic } from "@/components/effects";
import {
  Database,
  BrainCircuit,
  Rocket,
  Globe,
  ArrowRight,
  LogOut,
  Mail,
  Github,
  Instagram,
  Menu,
  X,
  Check,
  Sparkles,
  Send,
  Loader2,
  CheckCircle2,
  UserRound,
  ShieldCheck,
  Palmtree,
  MessagesSquare,
  PenTool,
  Code2,
  LifeBuoy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Globe,
    title: "Siti Web & Web App",
    desc: "Siti vetrina, portali e applicazioni web moderne, veloci e responsive, costruite con React e TypeScript.",
  },
  {
    icon: Database,
    title: "Database & Backend",
    desc: "Architetture dati solide, API sicure e database scalabili per far crescere il tuo progetto senza limiti.",
  },
  {
    icon: BrainCircuit,
    title: "Soluzioni AI",
    desc: "Chatbot, assistenti intelligenti e automazioni con l'intelligenza artificiale integrate nel tuo business.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Account, accessi e dati protetti con buone pratiche concrete, senza complicare la vita a chi usa il prodotto.",
  },
];

const spot = (e: React.MouseEvent<HTMLElement>) => { const el=e.currentTarget; const r=el.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; el.style.setProperty("--mx", `${e.clientX-r.left}px`); el.style.setProperty("--my", `${e.clientY-r.top}px`); el.style.setProperty("--ry", `${x*11}deg`); el.style.setProperty("--rx", `${y*-9}deg`); };
const untilt = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--rx","0deg"); e.currentTarget.style.setProperty("--ry","0deg"); };
function Marquee(){ const items=["SITI WEB","WEB APP","INTELLIGENZA ARTIFICIALE","CYBERSECURITY","DATABASE","AUTOMAZIONI","NAPOLI → ITALIA"]; const row=[...items,...items]; return (<div className="marquee marquee-tilt overflow-hidden border-y border-white/10 bg-black/60 py-4" aria-hidden="true"><div className="marquee-track gap-10 pr-10">{row.map((t,i)=>(<span key={i} className="flex items-center gap-10 text-sm font-bold tracking-[0.3em] text-white/50 whitespace-nowrap">{t}<span className="text-violet-400">✦</span></span>))}</div></div>); }
function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#servizi", label: "Servizi" },
    { href: "#chi-sono", label: "Chi sono" },
    { href: "#divin", label: "Divin" },
    { href: "#progetti", label: "Progetti" },
    { href: "#prezzi", label: "Prezzi" },
    { href: "#contatti", label: "Contatti" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2.5 text-white font-bold text-lg tracking-tight">
          <img src="/projects/logo.webp" alt="Walter Zannoni in versione robot" className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-400/60 float-slow drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]" />
          Walter<span className="text-violet-400">Zannoni</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-sm text-white/70 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/area-riservata">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-cyan-300/40 text-cyan-200 hover:bg-cyan-400/10 bg-transparent"
                >
                  <UserRound className="w-4 h-4 mr-1" /> Area riservata
                </Button>
              </Link>
              <span className="text-sm text-white/70">
                Ciao, <span className="text-white font-medium">{user?.name ?? "utente"}</span>
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-1" /> Esci
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button
                size="sm"
                className="bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border-0 btn-shine"
              >
                Accedi / Registrati
              </Button>
            </Link>
          )}
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/area-riservata" onClick={() => setOpen(false)}>
                <Button variant="outline" size="sm" className="border-cyan-300/40 text-cyan-200 hover:bg-cyan-400/10 bg-transparent w-fit">
                  <UserRound className="w-4 h-4 mr-1" /> Area riservata
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={logout} className="border-white/20 text-white bg-transparent w-fit">
                <LogOut className="w-4 h-4 mr-1" /> Esci
              </Button>
            </>
          ) : (
            <Link to="/login">
              <Button size="sm" className="bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-0 w-fit">
                Accedi / Registrati
              </Button>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{ const el=ref.current; if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches) return; let raf=0; const fine=matchMedia("(pointer: fine)").matches;
    const move=(e:MouseEvent)=>{ if(!fine) return; cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ el.style.setProperty("--px",String(e.clientX/innerWidth-.5)); el.style.setProperty("--py",String(e.clientY/innerHeight-.5)); }); };
    const scroll=()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>el.style.setProperty("--sy",String(Math.min(scrollY,900)))); };
    addEventListener("mousemove",move,{passive:true}); addEventListener("scroll",scroll,{passive:true}); scroll();
    return ()=>{removeEventListener("mousemove",move);removeEventListener("scroll",scroll);cancelAnimationFrame(raf);}; },[]);
  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center overflow-hidden mesh">
      <img
        src="/projects/hero.webp"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover hero-img"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#12082e]/45 to-[#050510]" /><div className="absolute inset-0 grid-bg" aria-hidden="true" /><ParticleCanvas className="absolute inset-0 w-full h-full" />
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-violet-600/40 rounded-full blur-[120px] pointer-events-none aurora hero-orb" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-[120px] pointer-events-none aurora hero-orb" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 pt-36 pb-28 md:py-40 text-center w-full fade-up hero-content">
        <img src="/projects/logo.webp" alt="Walter Zannoni in versione robot" className="mx-auto mb-6 w-24 h-24 sm:w-28 sm:h-28 aspect-square object-cover rounded-full border-2 border-violet-400/60 ring-4 ring-violet-500/20 shadow-[0_18px_50px_rgba(124,58,237,0.55)] float-slow" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-400/40 bg-violet-500/10 text-violet-300 text-sm mb-8">
          <Rocket className="w-4 h-4" /> Imprenditore Tech · Napoli
        </div>
        <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-8xl font-extrabold text-white leading-tight tracking-tight">
          <span className="split-word">Costruisco</span> <ScrambleText text="prodotti digitali" className="text-shine" />
          <br className="hidden md:block" /> <span className="split-word" style={{animationDelay:".25s"}}>che lavorano per te</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/60 max-w-2xl mx-auto">
          Sono Walter Zannoni, imprenditore tech a Napoli: siti, web app, AI e cybersecurity.
          E sto aprendo Divin, il mio bar lido a Ostia.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-sm sm:max-w-none mx-auto">
          <Magnetic><a href="#progetti">
            <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border-0 px-8 shadow-[0_10px_40px_rgba(124,58,237,0.45)] magnetic btn-shine pulse-ring">
              Vedi i concept <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a></Magnetic>
          <Magnetic><a href="#contatti">
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/25 text-white hover:bg-white/10 bg-white/5 backdrop-blur px-8">
              Lavoriamo insieme
            </Button>
          </a></Magnetic>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-2.5 text-xs sm:text-sm text-white/70">
          {["Siti & Web App","Soluzioni AI","Cybersecurity","Napoli · tutta Italia"].map(c=>(<span key={c} className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur">{c}</span>))}
        </div>
        <div className="mt-12 flex justify-center gap-8 sm:gap-14 text-center" aria-label="In breve">
          {[{n:4,l:"aree di lavoro"},{n:3,l:"piani chiari"},{n:2,l:"progetti: tech + Divin"}].map(s=>(<div key={s.l}><p className="text-3xl sm:text-4xl font-extrabold text-shine">{s.n}</p><p className="text-xs sm:text-sm text-white/50 mt-1">{s.l}</p></div>))}
        </div>
        <a href="#servizi" aria-label="Scorri ai servizi" className="mt-14 inline-flex flex-col items-center gap-1 text-white/40 hover:text-white/80 transition-colors text-xs tracking-widest uppercase">Scorri<span className="bounce-soft text-base">↓</span></a>
      </div>
      <span className="float-chip hidden lg:block absolute left-[7%] top-[30%] px-4 py-2 rounded-full glass text-sm text-cyan-200" aria-hidden="true">🤖 AI</span>
      <span className="float-chip d1 hidden lg:block absolute right-[7%] top-[26%] px-4 py-2 rounded-full glass text-sm text-violet-200" aria-hidden="true">🛡️ Cybersecurity</span>
      <span className="float-chip d2 hidden lg:block absolute right-[11%] bottom-[22%] px-4 py-2 rounded-full glass text-sm text-fuchsia-200" aria-hidden="true">⚡ Web App</span>
    </section>
  );
}

function Services() {
  return (
    <section data-reveal id="servizi" className="section-line py-24 scroll-mt-16 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase text-center">Cosa faccio</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white text-center mt-3">
          Servizi su misura per il web
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14 items-stretch">
          {services.map((s) => (
            <div
              key={s.title}
              data-stagger onMouseMove={spot} onMouseLeave={untilt} className={`group spotlight glass tilt h-full rounded-[1.75rem] p-7 hover:border-violet-400/60 hover:shadow-[0_24px_60px_rgba(124,58,237,0.35)]`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 flex items-center justify-center mb-4 icon-pop">
                <s.icon className="w-6 h-6 text-violet-300" />
              </div>
              <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              <p className="text-sm text-white/55 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Sito Vetrina",
    price: "499 €",
    unit: "una tantum",
    desc: "Perfetto per presentarti al mondo con stile.",
    features: [
      "Sito one-page con design esclusivo",
      "Responsive: perfetto su ogni dispositivo",
      "SEO di base e velocità ottimizzata",
      "Modulo contatti e social integrati",
      "Tempi concordati prima di partire",
    ],
    highlight: false,
    cta: "Inizia da qui",
  },
  {
    name: "Web App / E-commerce",
    price: "1.499 €",
    unit: "una tantum",
    desc: "La scelta giusta per vendere e gestire tutto online.",
    features: [
      "Tutto del piano Vetrina",
      "Database e backend dedicati",
      "Area riservata con login e registrazione",
      "Catalogo prodotti e gestione ordini",
      "Dashboard amministrativa",
      "Tempi e fasi concordati insieme",
    ],
    highlight: true,
    cta: "Richiedi preventivo",
  },
  {
    name: "Soluzione AI",
    price: "2.999 €",
    unit: "una tantum",
    desc: "Per chi vuole il futuro, oggi.",
    features: [
      "Tutto del piano Web App",
      "Chatbot / assistente AI personalizzato",
      "Automazioni intelligenti sui tuoi processi",
      "Integrazione con i tuoi strumenti",
      "Addestramento sui tuoi dati",
      "Supporto concordato nel preventivo",
    ],
    highlight: false,
    cta: "Vai oltre",
  },
];

function Pricing() {
  const [dbPlans, setDbPlans] = useState<typeof plans | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("pricing_plans")
        .select("name, description, price_from, unit, features, highlight")
        .eq("published", true)
        .order("sort_order");
      if (!error && data && data.length > 0) {
        setDbPlans(
          data.map((p) => ({
            name: p.name as string,
            price: `${Number(p.price_from).toLocaleString("it-IT")} €`,
            unit: (p.unit as string) ?? "una tantum",
            desc: (p.description as string) ?? "",
            features: (p.features as string[]) ?? [],
            highlight: p.highlight as boolean,
            cta: "Richiedi preventivo",
          }))
        );
      }
    })().catch(() => { /* prezzi locali sempre visibili */ });
  }, []);

  const allPlans = dbPlans ?? plans;

  return (
    <section data-reveal id="prezzi" className="section-line py-24 scroll-mt-16 bg-[#08081a] relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 text-cyan-300 text-sm font-semibold tracking-widest uppercase">
          <Sparkles className="w-4 h-4" /> Prezzi di partenza chiari
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-white text-center mt-3">
          Scegli il tuo prodotto
        </h2>
        <p className="text-white/50 text-center mt-4 max-w-xl mx-auto">
          Ogni progetto è unico: questi sono i prezzi di partenza. Contattami per un preventivo su misura, sempre gratuito.
        </p>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-16 pt-2 items-stretch max-w-md md:max-w-none mx-auto">
          {allPlans.map((pl) => (
            <div
              key={pl.name}
              data-stagger onMouseMove={spot} onMouseLeave={untilt} className={`relative glass tilt rounded-[2rem] p-8 flex flex-col border hover:shadow-[0_28px_70px_rgba(0,0,0,0.5)] ${
                pl.highlight
                  ? "glow-border gradient-border border-violet-400/70 bg-gradient-to-b from-violet-600/25 to-cyan-500/10 shadow-[0_0_60px_rgba(139,92,246,0.35)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              {pl.highlight && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 text-xs font-bold px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white whitespace-nowrap shadow-lg">
                  CONSIGLIATO
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{pl.name}</h3>
              <p className="text-sm text-white/50 mt-1">{pl.desc}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-sm text-white/50 mb-1.5">da</span>
                <span className="text-5xl lg:text-6xl font-extrabold text-transparent bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text">
                  {pl.price}
                </span>
                <span className="text-sm text-white/40 mb-1.5">{pl.unit}</span>
              </div>
              <ul className="mt-7 space-y-3 flex-1">
                {pl.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check className="w-4 h-4 text-cyan-300 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contatti" className="mt-8">
                <Button
                  className={`w-full ${
                    pl.highlight
                      ? "btn-shine bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border-0"
                      : "border-white/25 text-white hover:bg-white/10 bg-transparent"
                  }`}
                  variant={pl.highlight ? "default" : "outline"}
                >
                  {pl.cta} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-white/40 text-sm mt-8">Prezzi di partenza, IVA esclusa se applicabile · preventivo gratuito e senza impegno</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section data-reveal id="chi-sono" className="section-line py-24 scroll-mt-16 bg-[#08081a]">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="shrink-0">
          <img
            src="/projects/logo.webp"
            alt="Walter Zannoni in versione robot, ritratto futuristico violetto e ciano"
            className="w-48 h-48 md:w-64 md:h-64 aspect-square object-cover rounded-[2rem] border border-violet-400/40 ring-1 ring-white/10 shadow-[0_24px_70px_rgba(124,58,237,0.45)] float-slow"
          />
        </div>
        <div>
          <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase">Chi sono</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
            Ciao, sono Walter 👋
          </h2>
          <p className="text-white/60 mt-5 text-lg leading-relaxed">
            Imprenditore tech di Napoli. Costruisco siti, web app e soluzioni AI
            e mi occupo di cybersecurity: mi piace trasformare un’idea in qualcosa
            di concreto, veloce e semplice da usare.
          </p>
          <p className="text-white/60 mt-4 text-lg leading-relaxed">
            Parli sempre direttamente con me, dall’idea alla pubblicazione:
            niente giri di parole, niente promesse impossibili. E il robot qui accanto? Sono io, in versione 2026. 🤖
          </p>
          <div className="flex gap-8 mt-8">
            <div>
              <p className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text">Napoli</p>
              <p className="text-sm text-white/50 mt-1">Base operativa</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text">AI · Web</p>
              <p className="text-sm text-white/50 mt-1">Cybersecurity inclusa</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text">Divin</p>
              <p className="text-sm text-white/50 mt-1">Bar lido a Ostia, in apertura</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { icon: MessagesSquare, title: "1. Parliamone", desc: "Mi racconti l’idea o il problema. Ti dico con onestà se e come posso aiutarti." },
  { icon: PenTool, title: "2. Proposta chiara", desc: "Preventivo gratuito con cosa include, tempi indicativi e prezzo di partenza, senza sorprese." },
  { icon: Code2, title: "3. Costruzione", desc: "Sviluppo a tappe verificabili: vedi il prodotto crescere e dai feedback strada facendo." },
  { icon: LifeBuoy, title: "4. Pubblicazione e supporto", desc: "Mettiamo online, controlliamo che tutto funzioni e restiamo in contatto per le evoluzioni." },
];

function Process() {
  return (
    <section className="section-line py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-violet-400 text-sm font-semibold tracking-widest uppercase text-center">Come lavoro</p>
        <h2 className="text-3xl md:text-5xl font-bold text-white text-center mt-3">
          Diretto, chiaro, senza intermediari
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {steps.map((st) => (
            <div key={st.title} data-stagger onMouseMove={spot} onMouseLeave={untilt} className="tilt spotlight rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-violet-400/40 transition-colors">
              <st.icon className="w-7 h-7 text-cyan-300 icon-pop" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white mt-4">{st.title}</h3>
              <p className="text-sm text-white/55 mt-2 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Divin() {
  return (
    <section data-reveal id="divin" className="section-line py-16 md:py-20 bg-[#08081a] relative overflow-hidden scroll-mt-20">
      <div className="absolute -bottom-40 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 text-amber-200 text-sm">
          <Palmtree className="w-4 h-4" aria-hidden="true" /> In apertura a Ostia
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6">
          🏖️ Divin <span className="bg-gradient-to-r from-amber-300 to-rose-300 bg-clip-text text-transparent">Bar Lido</span>
        </h2>
        <p className="text-white/60 mt-6 text-lg leading-relaxed max-w-2xl mx-auto">
          Il mio secondo lavoro: sono il founder di Divin, il bar lido che sto aprendo a Ostia.
          Stessa filosofia del mio lavoro tech — costruire qualcosa di reale, curato nei
          dettagli e pensato per le persone.
        </p>
        <p className="text-white/45 mt-4">Seguimi su Instagram per gli aggiornamenti sull’apertura.</p>
        <a href="https://www.instagram.com/walterzannoni" target="_blank" rel="noreferrer" className="inline-block mt-8">
          <Button size="lg" className="btn-shine bg-gradient-to-r from-amber-400 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-black font-bold border-0 px-8 shadow-[0_14px_40px_rgba(245,158,11,0.4)]">
            <Instagram className="w-5 h-5 mr-2" /> Segui Divin su Instagram · @walterzannoni
          </Button>
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const { isAuthenticated, user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", plan: "", message: "" });
  const [privacy, setPrivacy] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { data: sessionData } = await supabase.auth.getSession();
    const { error: err } = await supabase.from("quote_requests").insert({
      user_id: sessionData.session?.user.id ?? null,
      name: form.name,
      email: form.email,
      plan: form.plan || null,
      message: form.message,
    });
    setBusy(false);
    if (err) {
      setError("Qualcosa è andato storto. Riprova o scrivimi direttamente via email.");
    } else {
      setSent(true);
    }
  }

  return (
    <section data-reveal id="contatti" className="section-line py-24 scroll-mt-16 bg-[#050510] relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white text-center">
          Hai un'idea? <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">Realizziamola.</span>
        </h2>
        <p className="text-white/55 mt-5 text-lg text-center">
          {isAuthenticated
            ? `Ciao ${user?.name ?? ""}! Compila il modulo: ti rispondo con un preventivo gratuito.`
            : "Compila il modulo: ti rispondo con un preventivo gratuito e senza impegno."}
        </p>

        {sent ? (
          <div role="status" className="mt-10 rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white mt-4">Richiesta inviata! 🎉</h3>
            <p className="text-white/60 mt-2">
              Grazie {form.name}! Ti rispondo all'indirizzo {form.email}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="gradient-border mt-10 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                aria-label="Il tuo nome"
                autoComplete="name"
                placeholder="Il tuo nome"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              <Input
                aria-label="La tua email"
                autoComplete="email"
                type="email"
                placeholder="La tua email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
            </div>
            <select
              aria-label="Tipo di progetto"
              value={form.plan}
              onChange={(e) => setForm({ ...form, plan: e.target.value })}
              className="w-full rounded-md border border-white/15 bg-white/5 text-white px-3 py-2 text-sm [&>option]:bg-[#0a0a1a]"
            >
              <option value="">Che tipo di progetto hai in mente? (facoltativo)</option>
              <option value="Sito Vetrina">Sito Vetrina</option>
              <option value="Web App / E-commerce">Web App / E-commerce</option>
              <option value="Soluzione AI">Soluzione AI</option>
              <option value="App Mobile">App Mobile</option>
              <option value="Altro">Altro / non lo so ancora</option>
            </select>
            <Textarea
              aria-label="Raccontami la tua idea"
              placeholder="Raccontami la tua idea in poche righe..."
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
            />
            <label htmlFor="privacy-consent" className="flex items-start gap-3 text-sm text-white/65 cursor-pointer">
              <input
                id="privacy-consent"
                type="checkbox"
                required
                checked={privacy}
                onChange={(e) => setPrivacy(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-violet-500"
              />
              <span>
                Ho letto l’<Link to="/privacy" className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200">informativa privacy</Link> e
                acconsento al trattamento dei miei dati per essere ricontattato sul preventivo. *
              </span>
            </label>
            {error && (
              <p role="alert" className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                {error}
              </p>
            )}
            <Button
              type="submit"
              size="lg"
              disabled={busy || !privacy}
              className="btn-shine w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white border-0"
            >
              {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
              Invia la richiesta
            </Button>
          </form>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="mailto:walterzannoni90@outlook.it">
            <Button size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10 bg-transparent px-8">
              <Mail className="w-4 h-4 mr-2" /> walterzannoni90@outlook.it
            </Button>
          </a>
        </div>
        <div className="flex items-center justify-center gap-5 mt-10 text-white/50">
          <a href="https://github.com/walterzannoni90-netizen" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a href="https://www.instagram.com/walterzannoni" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050510] py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/40">
        <span className="flex items-center gap-2">
          <img src="/projects/logo.webp" alt="Walter Zannoni in versione robot" className="w-6 h-6 rounded-full object-cover ring-1 ring-violet-400/50" />
          © {new Date().getFullYear()} Walter Zannoni — Imprenditore Tech · Napoli
        </span>
        <span className="flex items-center gap-4"><Link to="/privacy" className="hover:text-white underline-offset-2 hover:underline">Privacy</Link><span>AI · Cybersecurity · Web — e Divin, in apertura a Ostia 🏖️</span></span>
      </div>
    </footer>
  );
}

export default function Home() {
  useEffect(()=>{ const els=document.querySelectorAll("[data-reveal]"); els.forEach(el=>el.classList.add("reveal"));
    const items=document.querySelectorAll("[data-stagger]"); items.forEach((el,i)=>{ el.classList.add("reveal-item"); (el as HTMLElement).style.transitionDelay=`${(i%4)*110}ms`; });
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target); setTimeout(()=>{(e.target as HTMLElement).style.transitionDelay="0ms";},1000);}}),{threshold:0.1,rootMargin:"0px 0px -40px 0px"});
    els.forEach(el=>io.observe(el)); items.forEach(el=>io.observe(el));
    const bar=document.getElementById("scroll-progress"); let raf=0;
    const onScroll=()=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ const max=document.documentElement.scrollHeight-innerHeight; if(bar) bar.style.transform=`scaleX(${max>0?scrollY/max:0})`; }); };
    addEventListener("scroll",onScroll,{passive:true}); onScroll();
    return ()=>{io.disconnect();removeEventListener("scroll",onScroll);cancelAnimationFrame(raf);}; },[]);
  return (
    <div className="min-h-screen bg-[#050510] text-white overflow-x-clip">
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" /><CursorGlow /><div className="noise-overlay" aria-hidden="true" />
      <a href="#servizi" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-violet-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:m-3">Salta al contenuto</a>
      <SEO
        title="Walter Zannoni"
        description="Walter Zannoni, imprenditore tech a Napoli: siti, web app, AI e cybersecurity. Founder di Divin, bar lido in apertura a Ostia."
        path="/"
      />
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <ProjectsList />
      <Process />
      <Divin />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
