import portrait from "@/assets/portrait.jpg";
import filmPoster from "@/assets/film-poster.jpg";
import campaign from "@/assets/campaign.jpg";
import media from "@/assets/media.jpg";
import silo from "@/assets/silo.jpg";
import reelman from "@/assets/reelman.jpg";

const Section = ({
  num,
  label,
  children,
  variant = "bone",
}: {
  num: string;
  label: string;
  children: React.ReactNode;
  variant?: "bone" | "ink" | "rust" | "ochre";
}) => {
  const styles = {
    bone: "bg-background text-foreground",
    ink: "bg-foreground text-background",
    rust: "bg-secondary text-secondary-foreground",
    ochre: "bg-accent text-accent-foreground",
  }[variant];
  return (
    <section className={`${styles} relative border-b-[3px] border-foreground`}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-16 md:py-24">
        <div className="flex items-center gap-4 mb-10 font-mono text-xs uppercase tracking-[0.2em]">
          <span className="border-brutal px-3 py-1">{num}</span>
          <span className="h-px flex-1 bg-current opacity-40" />
          <span>{label}</span>
        </div>
        {children}
      </div>
    </section>
  );
};

const Marquee = () => (
  <div className="overflow-hidden border-y-[3px] border-foreground bg-foreground text-background py-4">
    <div className="marquee whitespace-nowrap font-display text-3xl md:text-5xl">
      {Array.from({ length: 2 }).map((_, i) => (
        <span key={i} className="mx-8">
          STRATÈGE · STORYTELLER · CINÉASTE · ÉDITEUR · ★ · CAMPAGNES · MÉDIAS · SILO · REEL MAN · ★ ·
        </span>
      ))}
    </div>
  </div>
);

const Index = () => {
  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* TOP NAV */}
      <header className="border-b-[3px] border-foreground sticky top-0 z-50 bg-background">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em]">
          <span className="font-display text-xl tracking-tight">PORTFOLIO/2026</span>
          <nav className="hidden md:flex gap-6">
            <a href="#bio">01 Bio</a>
            <a href="#film">02 Film</a>
            <a href="#campagnes">03 Campagnes</a>
            <a href="#medias">04 Médias</a>
            {/* <a href="#silo">05 Silo</a> */}
            <a href="#autres">05 Autres</a>
          </nav>
          <a
            href="/portfolio.pdf"
            className="border-brutal px-3 py-1 hover:bg-foreground hover:text-background transition-colors"
          >
            PDF ↓
          </a>
        </div>
      </header>

      {/* HERO / PAGE 1 */}
      <section id="bio" className="relative grid-noise border-b-[3px] border-foreground">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-16 md:py-24 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-8">
            <div className="font-mono text-xs uppercase tracking-[0.3em]">
              [01/08] · Présentation
            </div>
            <h1 className="font-display text-[14vw] lg:text-[10vw] leading-[0.82]">
              STRATÈGE
              <br />
              <span className="text-secondary">DU RÉCIT</span>
              <br />
              PUBLIC.
            </h1>
            <p className="max-w-xl text-lg md:text-xl leading-relaxed">
              Je conçois et déploie des stratégies de communication pour des
              campagnes politiques, des personnalités publiques et des médias
              numériques. Du terrain municipal à la course présidentielle, du
              court-métrage qui dérange aux pages suivies par des milliers de
              personnes, je travaille à donner aux histoires locales la place
              qu'elles méritent. J'ai signé un court-métrage dénonçant les abus
              sexuels en milieu universitaire, piloté la communication de
              campagnes municipale, législative et présidentielle, et structuré
              l'écosystème éditorial de plusieurs marques médias africaines —
              dont SILO et Reel Man.
            </p>
            <div className="flex flex-wrap gap-3 font-mono text-xs uppercase">
              <span className="border-brutal px-3 py-2">Bac</span>
              <span className="border-brutal px-3 py-2">Cisco · Entrepreneuriat</span>
              <span className="border-brutal px-3 py-2">Cisco · Sensibilisation Numérique</span>
              <span className="border-brutal px-3 py-2">Cisco · Utilisation Ordinateurs & Mobiles</span>
              <span className="border-brutal px-3 py-2">Anglais · B1</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative border-brutal shadow-brutal-lg bg-foreground">
              <img
                src={portrait}
                alt="Portrait du stratège en communication"
                width={1024}
                height={1280}
                className="w-full h-auto block grayscale contrast-125"
              />
              <div className="absolute -top-4 -left-4 bg-accent text-foreground font-display text-2xl px-4 py-2 border-brutal">
                ★ EST. 2020
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 font-mono text-xs">
              <a href="mailto:sergeore25@gmail.com" className="border-brutal p-4 hover:bg-foreground hover:text-background transition">
                <div className="uppercase opacity-60 mb-1">Email</div>
                <div className="truncate">sergeore25@gmail.com</div>
              </a>
              <a href="tel:+2250757893665" className="border-brutal p-4 hover:bg-foreground hover:text-background transition">
                <div className="uppercase opacity-60 mb-1">Tél.</div>
                <div>+225 0757893665</div>
              </a>
              <div className="border-brutal p-4">
                <div className="uppercase opacity-60 mb-1">Basé</div>
                <div>Abidjan. Côte d'Ivoire</div>
              </div>
              <div className="border-brutal p-4 bg-foreground text-background">
                <div className="uppercase opacity-60 mb-1">Dispo.</div>
                <div>Missions ouvertes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* PAGE 2-3 — COURT MÉTRAGE */}
      <Section num="02—03" label="Court-métrage / Cinéma engagé" variant="ink">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="border-brutal shadow-brutal-lg">
              <img
                src={filmPoster}
                alt="Affiche du court-métrage"
                width={1024}
                height={1408}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-6xl md:text-8xl">
              LA VOIX<br />
              <span className="text-accent">DE</span><br />
              JESSICA.
            </h2>
            <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">
              Synopsis
            </div>
            <p className="text-lg leading-relaxed max-w-2xl">
              Un court-métrage qui dénonce les abus sexuels que subissent les
              jeunes filles en milieu universitaire. Caméra brute, architecture oppressante : le film expose ce que les
              couloirs académiques préfèrent taire et place la victime au
              centre du récit, jamais en marge.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="border-brutal p-5 bg-background text-foreground">
                <div className="font-display text-4xl">300+</div>
                <div className="font-mono text-xs uppercase mt-2">Vues cumulées</div>
              </div>
              <div className="border-brutal p-5 bg-secondary text-secondary-foreground">
                <div className="font-display text-4xl">3</div>
                <div className="font-mono text-xs uppercase mt-2">Projections publiques</div>
              </div>
              <div className="border-brutal p-5 bg-accent text-accent-foreground">
                <div className="font-display text-4xl">∞</div>
                <div className="font-mono text-xs uppercase mt-2">Conversations ouvertes</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a href="https://youtu.be/VHNRkeX2rW8?si=jc5WZcHpogCPUf-s" className="border-brutal bg-accent text-accent-foreground px-6 py-3 font-mono uppercase text-sm hover:translate-x-1 hover:-translate-y-1 transition-transform inline-block">
                ▶ Voir le teser
              </a>
            </div>

            <div className="border-t border-background/30 pt-6 grid sm:grid-cols-2 gap-4 font-mono text-xs uppercase">
              <div><span className="opacity-60">Rôle —</span> Réalisation, écriture, CO-production</div>
              <div><span className="opacity-60">Année —</span> 2024</div>
              <div><span className="opacity-60">Format —</span> Court-métrage </div>
              <div><span className="opacity-60">Impact —</span> Sensibilisation, débats publics</div>
            </div>
          </div>
        </div>
      </Section>

      {/* PAGE 4-5 — CAMPAGNES POLITIQUES */}
      <Section num="04—05" label="Campagnes politiques" variant="bone">
        <div className="space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h2 className="lg:col-span-7 font-display text-6xl md:text-8xl">
              TROIS<br />
              <span className="text-secondary">CAMPAGNES.</span><br />
              UNE MÉTHODE.
            </h2>
            <p className="lg:col-span-5 text-lg leading-relaxed">
              Du quartier à la nation : conception et exécution de stratégies
              de communication pour une campagne municipale, une législative
              et la dernière présidentielle. Narration de candidat, ciblage
              des publics, calendrier de contenus, gestion de crise et
              déploiement multi-canal.
            </p>
          </div>

          <div className="border-brutal shadow-brutal-lg overflow-hidden">
            <img
              src={campaign}
              alt="Rassemblement politique au coucher du soleil"
              width={1408}
              height={1024}
              loading="lazy"
              className="w-full h-auto block"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-0 border-brutal">
            {[
              {
                tag: "Municipale",
                title: "Ancrage terrain",
                body: "Cartographie des quartiers, messages de proximité, coordination des relais locaux.",
                color: "bg-background",
              },
              {
                tag: "Législative",
                title: "Récit de candidat",
                body: "Construction d'une plateforme narrative, prise de parole publique, gestion de l'image.",
                color: "bg-accent",
              },
              {
                tag: "Présidentielle",
                title: "Stratégie nationale",
                body: "Architecture multi-canal, coordination des équipes digitales, dispositifs de mobilisation.",
                color: "bg-foreground text-background",
              },
            ].map((c, i) => (
              <div key={i} className={`${c.color} p-8 ${i < 2 ? "border-r-[3px] border-foreground" : ""}`}>
                <div className="font-mono text-xs uppercase tracking-[0.2em] opacity-70 mb-4">
                  {c.tag}
                </div>
                <div className="font-display text-3xl mb-4">{c.title}</div>
                <p className="text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="bg-foreground text-background border-brutal p-8 md:p-12">
            <div className="font-mono text-xs uppercase tracking-[0.3em] opacity-60 mb-4">
              Méthodologie
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {["Diagnostic", "Positionnement", "Production", "Déploiement"].map((s, i) => (
                <div key={i}>
                  <div className="font-display text-5xl text-accent">0{i + 1}</div>
                  <div className="font-mono uppercase text-sm mt-2">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PAGE 6-7 — MÉDIAS & PAGES PUBLIQUES */}
      <Section num="06—07" label="Gestion de médias & pages publiques" variant="rust">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-6xl md:text-8xl">
              JE FAIS<br />
              PARLER<br />
              <span className="text-accent">LES PAGES.</span>
            </h2>
            <p className="text-lg leading-relaxed">
              Direction éditoriale et stratégie de croissance pour des marques
              médias et des personnalités publiques. Ligne éditoriale, calendrier
              de contenus, production visuelle, modération et reporting.
            </p>
            <div className="border-brutal border-background bg-background text-foreground p-6">
              <img
                src={media}
                alt="Mockup de pages médias gérées"
                width={1408}
                height={1024}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {[
              { name: "Amarhall TV", role: "Chaîne média", metric: "Direction éditoriale", href: "https://www.facebook.com/share/1B6P6bbMuG/" },
              { name: "Flows Nation", role: "Magazine", metric: "Stratégie de contenu", href: "https://www.facebook.com/share/1Pohssx542/" },
              { name: " Honorable Alphonse Soro", role: "Conseiller à la Présidence de Côte-d'Ivoire", metric: "Image publique", href: "https://www.facebook.com/share/19rV1DTDJN/" },
            ].map((p, i) => (
              <a
                key={i}
                href={p.href}
                className="border-brutal border-background bg-background text-foreground p-6 flex items-center justify-between gap-4 hover:translate-x-2 transition-transform block"
              >
                <div>
                  <div className="font-display text-2xl md:text-3xl">{p.name}</div>
                  <div className="font-mono text-xs uppercase opacity-70 mt-1">{p.role}</div>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-right max-w-[40%]">
                  {p.metric}
                </div>
              </a>
            ))}

            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="border-brutal border-background bg-foreground text-background p-4 text-center">
                <div className="font-display text-3xl">03</div>
                <div className="font-mono text-[10px] uppercase mt-1">Pages pilotées</div>
              </div>
              <div className="border-brutal border-background bg-accent text-accent-foreground p-4 text-center">
                <div className="font-display text-3xl">+200%</div>
                <div className="font-mono text-[10px] uppercase mt-1">Engagement moyen</div>
              </div>
              <div className="border-brutal border-background bg-background text-foreground p-4 text-center">
                <div className="font-display text-3xl">24/7</div>
                <div className="font-mono text-[10px] uppercase mt-1">Veille active</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* PAGE 8 — SILO + REEL MAN 
      <Section num="08" label="Projets signature" variant="ink">
        <div className="grid lg:grid-cols-2 gap-8">
          <article className="border-brutal border-background overflow-hidden bg-background text-foreground shadow-brutal-lg">
            <img src={silo} alt="Événement SILO" width={1408} height={1024} loading="lazy" className="w-full h-auto block" />
            <div className="p-8">
              <div className="flex items-center justify-between font-mono text-xs uppercase mb-4">
                <span>Évènementiel</span>
                <span className="bg-foreground text-background px-2 py-1">SILO</span>
              </div>
              <h3 className="font-display text-5xl mb-4">SILO.</h3>
              <p className="text-base leading-relaxed">
                Création et pilotage de la stratégie de communication
                d'évènements sous la marque SILO : identité, teasing,
                production de contenus, gestion des relais médias et
                animation des communautés en temps réel.
              </p>
            </div>
          </article>

          <article className="border-brutal border-background overflow-hidden bg-accent text-accent-foreground shadow-brutal-lg">
            <img src={reelman} alt="Magazine en ligne Reel Man" width={1408} height={1024} loading="lazy" className="w-full h-auto block" />
            <div className="p-8">
              <div className="flex items-center justify-between font-mono text-xs uppercase mb-4">
                <span>Magazine en ligne</span>
                <span className="bg-foreground text-background px-2 py-1">REEL MAN</span>
              </div>
              <h3 className="font-display text-5xl mb-4">REEL MAN.</h3>
              <p className="text-base leading-relaxed">
                Lancement d'un magazine en ligne masculin : positionnement
                éditorial, charte visuelle, production rédactionnelle et
                stratégie de diffusion. Une voix nouvelle pour parler des
                hommes africains contemporains.
              </p>
            </div>
          </article>
        </div>
      </Section>*/}

      {/* PAGE 9 — AUTRES + VISION */}
      <Section num="08" label="Autres réalisations & vision" variant="bone">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-6xl md:text-7xl mb-8">
              ET LA<br />
              <span className="text-secondary">SUITE.</span>
            </h2>
            <div className="border-brutal bg-foreground text-background p-8 shadow-brutal-lg">
              <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">
                Vision
              </div>
              <ul className="space-y-4 text-base">
                <li className="flex gap-3"><span className="text-accent">→</span> Donner plus de visibilité aux histoires locales.</li>
                <li className="flex gap-3"><span className="text-accent">→</span> Professionnaliser les médias numériques africains.</li>
                <li className="flex gap-3"><span className="text-accent">→</span> Utiliser la technologie pour toucher les communautés rurales.</li>
                <li className="flex gap-3"><span className="text-accent">→</span> Innover dans l'authentification d'information pour réduire les fake news.</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 content-start">
            {[
              { t: "Conseil stratégique", d: "Accompagnement de personnalités publiques diverses sur leur image et leur prise de parole." },
              { t: "Production de contenus", d: "Vidéos, visuels, formats courts pensés pour les usages mobiles africains." },
              { t: "Formation & ateliers", d: "Transmission autour de la communication politique et de l'édition numérique." },
              { t: "R&D anti-fake news", d: "Réflexion en cours sur des outils d'authentification d'information." },
            ].map((x, i) => (
              <div key={i} className="border-brutal p-6 bg-background hover:bg-accent transition-colors">
                <div className="font-display text-2xl mb-3">{x.t}</div>
                <p className="text-sm leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-16">
          <div className="grid md:grid-cols-3 gap-8 items-end">
            <div>
              <div className="font-display text-5xl md:text-7xl text-accent">PARLONS.</div>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] opacity-70">
                Disponible pour missions, conseils et collaborations.
              </p>
            </div>
            <div className="space-y-2 font-mono text-sm">
              <div className="opacity-60 uppercase text-xs">Email</div>
              <div className="text-lg">sergeore25@gmail.com</div>
              <div className="opacity-60 uppercase text-xs mt-4">Téléphone</div>
              <div className="text-lg">+225 07 57 89 36 64</div>
            </div>
            <a
              href="/portfolio.pdf"
              className="border-[3px] border-background bg-accent text-accent-foreground p-6 font-display text-3xl text-center hover:bg-background hover:text-foreground transition-colors"
            >
              ↓ PORTFOLIO PDF
            </a>
          </div>
          <div className="border-t border-background/20 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 font-mono text-xs uppercase opacity-60">
            <span>© 2026 — Tous droits réservés</span>
            <span>Developper et designer par SERGE ORE TOGBA.</span>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
