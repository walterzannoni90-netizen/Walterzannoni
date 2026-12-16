import { Link } from "react-router";
import { SEO } from "@/components/SEO";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#050510] text-white">
      <SEO
        title="Informativa privacy"
        description="Come Walter Zannoni tratta i dati inviati tramite walterzannoni.com: finalità, conservazione e diritti."
        path="/privacy"
      />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight w-fit">
          <img
            src="/projects/logo.webp"
            alt="Walter Zannoni in versione robot"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-violet-400/60"
          />
          Walter<span className="text-violet-400">Zannoni</span>
        </Link>
        <h1 className="text-4xl font-extrabold mt-12">Informativa privacy</h1>
        <p className="text-white/50 mt-3 text-sm">Ultimo aggiornamento: dicembre 2026</p>

        <div className="mt-10 space-y-8 text-white/70 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white">Chi tratta i tuoi dati</h2>
            <p className="mt-2">
              Il titolare del trattamento è Walter Zannoni (Napoli). Per qualsiasi
              richiesta sui tuoi dati puoi scrivere a{" "}
              <a href="mailto:walterzannoni90@outlook.it" className="text-cyan-300 underline underline-offset-2">
                walterzannoni90@outlook.it
              </a>.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white">Quali dati raccolgo e perché</h2>
            <p className="mt-2">
              Tramite il modulo contatti raccolgo nome, email, tipo di progetto e
              messaggio, solo per risponderti e preparare il preventivo che hai
              richiesto. Se crei un account, raccolgo email e nome per darti
              accesso alla tua area riservata e collegare le tue richieste.
              Non vendo i tuoi dati e non li uso per pubblicità di terzi.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white">Base giuridica e conservazione</h2>
            <p className="mt-2">
              Tratto i dati del modulo con il tuo consenso, che puoi revocare in
              qualsiasi momento scrivendomi. Conservo le richieste per il tempo
              necessario a gestire il contatto e gli eventuali rapporti di lavoro,
              poi le elimino. I dati dell’account restano finché mantieni
              l’account attivo.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white">Servizi utilizzati</h2>
            <p className="mt-2">
              Il sito usa Supabase per autenticazione e archiviazione delle
              richieste e GitHub Pages per la pubblicazione delle pagine. Questi
              fornitori trattano i dati tecnici necessari al funzionamento del
              servizio secondo le loro informative.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white">I tuoi diritti</h2>
            <p className="mt-2">
              Puoi chiedere in qualsiasi momento accesso, rettifica, cancellazione
              o limitazione dei tuoi dati, opporti al trattamento e revocare il
              consenso, scrivendo all’email qui sopra. Hai anche diritto di
              proporre reclamo al Garante per la protezione dei dati personali.
            </p>
          </section>
        </div>

        <p className="mt-12">
          <Link to="/" className="text-violet-300 hover:underline">← Torna alla home</Link>
        </p>
      </div>
    </div>
  );
}
