import { Link } from "react-router";
import { SEO } from "@/components/SEO";
import { getAllProjects } from "@/data/projects";

const projects = getAllProjects().map(p => ({
  slug: p.slug,
  img: p.img,
  title: p.title,
  tag: p.tag,
  desc: p.desc,
  tech: p.tech,
  date: p.date,
}));

const spot=(e:React.MouseEvent<HTMLElement>)=>{const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty("--mx",`${e.clientX-r.left}px`);el.style.setProperty("--my",`${e.clientY-r.top}px`);el.style.setProperty("--ry",`${x*9}deg`);el.style.setProperty("--rx",`${y*-7}deg`);};
const untilt=(e:React.MouseEvent<HTMLElement>)=>{e.currentTarget.style.setProperty("--rx","0deg");e.currentTarget.style.setProperty("--ry","0deg");};
export function ProjectsList({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="progetti" className={`section-line py-24 px-6 bg-neutral-950/50 scroll-mt-16 text-white ${standalone ? "min-h-screen" : ""}`}>
      {standalone && <SEO title="Concept e prototipi" description="Concept e prototipi di Walter Zannoni: web app, e-commerce, piattaforme AI, mobile e siti web." path="/progetti" />}
      {standalone && (
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 pb-10">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <img src="/projects/logo.webp" alt="Walter Zannoni in versione robot" className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-400/60" />
            Walter<span className="text-violet-400">Zannoni</span>
          </Link>
          <Link to="/" className="text-sm text-white/70 hover:text-white border border-white/20 rounded-full px-4 py-2">← Torna alla home</Link>
        </div>
      )}
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          {standalone ? (
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Concept e <span className="text-shine">prototipi</span></h1>
          ) : (
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Concept e <span className="text-shine">prototipi</span></h2>
          )}
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Esempi di ciò che posso costruire: web app, e-commerce, piattaforme AI e mobile.
            Sono concept dimostrativi, presentati per mostrare approccio, design e tecnologie.
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <article
              key={p.slug}
              data-stagger onMouseMove={spot} onMouseLeave={untilt} className="group relative glass spotlight tilt rounded-[1.75rem] overflow-hidden duration-500 hover:border-violet-400/60 hover:shadow-[0_28px_70px_rgba(139,92,246,0.28)]"
            >
              <Link to={`/progetti/${p.slug}`} className="block">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={`Anteprima concept ${p.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs px-3 py-1 bg-neutral-900/80 border border-neutral-700 rounded-full backdrop-blur">
                      {p.tag}
                    </span>
                    <span className="text-sm text-neutral-400">{p.date}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-violet-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="px-2 py-1 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-500">
                        +{p.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {standalone && (
          <div className="text-center mt-12">
            <Link to="/" className="text-violet-300 hover:underline">← Torna alla home</Link>
          </div>
        )}
      </div>
    </section>
  );
}
