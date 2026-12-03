import { createFileRoute, Link } from "@tanstack/react-router";
import { PLANES, SITE_URL } from "@/lib/site-config";
import { CtaButton } from "@/components/landing/cta-button";
import { SiteFooter } from "@/components/landing/site-footer";
import logoAsset from "@/assets/logo-mario-paredes.webp";
import saludAsset from "@/assets/plan-salud-radiografia.webp.asset.json";
import abundanciaAsset from "@/assets/plan-abundancia.webp.asset.json";
import descubrirAsset from "@/assets/plan-descubrir.webp.asset.json";

const ASSET_HOST = "https://www-caminoalinconsciente-cl.lovable.app";
const imagenes: Record<string, { src: string; w: number; h: number }> = {
  salud: { src: new URL(saludAsset.url, ASSET_HOST).href, w: 1200, h: 800 },
  abundancia: { src: new URL(abundanciaAsset.url, ASSET_HOST).href, w: 1400, h: 933 },
  descubrir: { src: new URL(descubrirAsset.url, ASSET_HOST).href, w: 927, h: 1400 },
};

const title = "Planes | Mario Paredes · Biodescodificación";
const description =
  "Elige tu plan de biodescodificación con Mario Paredes: salud, abundancia o una primera sesión para descubrir lo que te está deteniendo.";

export const Route = createFileRoute("/planes")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE_URL}/planes` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/planes` }],
  }),
  component: Planes,
});

function Planes() {
  return (
    <>
      <header className="border-b border-border/60 bg-background">
        <div className="section-shell flex items-center justify-center py-8">
          <Link to="/" aria-label="Inicio">
            <img src={logoAsset} alt="Mario Paredes · Biodescodificación" className="h-28 w-auto object-contain" />
          </Link>
        </div>
      </header>
      <section className="section-shell py-16 sm:py-24">
        <h1 className="text-center text-3xl font-semibold sm:text-5xl">Elige tu plan</h1>
        <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-20 sm:gap-28">
          {PLANES.map((p, idx) => {
            const img = imagenes[p.clave];
            return (
              <article key={p.url} className="grid items-start gap-10 rounded-2xl border border-gold/30 bg-card p-6 shadow-soft sm:p-10 md:grid-cols-2 md:gap-14">
                <div className={idx % 2 === 1 ? "md:order-2" : ""}>
                  <img
                    src={img.src}
                    width={img.w}
                    height={img.h}
                    alt={p.nombre}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="aspect-[4/3] w-full rounded-xl border border-gold/20 object-cover md:sticky md:top-8 md:aspect-[4/5]"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold text-gold sm:text-4xl">{p.nombre}</h2>
                  <p className="mt-3 text-lg font-medium text-foreground/90">{p.subtitulo}</p>
                  <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                    {p.descripcion.map((t) => <p key={t}>{t}</p>)}
                  </div>
                  <h3 className="mt-8 text-lg font-semibold">¿Qué vamos a trabajar?</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-gold">
                    {p.trabajar.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <h3 className="mt-8 text-lg font-semibold">¿Qué incluye?</h3>
                  <ul className="mt-3 space-y-2">
                    {p.incluye.map((t) => (
                      <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-muted-foreground">
                        <span className="text-gold" aria-hidden>✦</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                  <CtaButton href={p.url} variant="gold" size="xl" className="mt-10 w-full text-center">
                    {p.boton}
                  </CtaButton>
                  <p className="mt-6 border-l-2 border-gold pl-4 text-sm font-semibold tracking-wide text-gold">{p.frase}</p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-20 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          La biodescodificación es una herramienta de acompañamiento y autoconocimiento. No es un método validado para diagnosticar ni tratar enfermedades y no sustituye la atención médica o psicológica profesional. No se prometen resultados económicos.
        </p>
        <p className="mt-12 text-center">
          <Link to="/" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            ← Volver al inicio
          </Link>
        </p>
      </section>
      <SiteFooter />
    </>
  );
}
