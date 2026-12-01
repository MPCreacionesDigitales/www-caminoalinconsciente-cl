import { createFileRoute, Link } from "@tanstack/react-router";
import { PLANES, SITE_URL } from "@/lib/site-config";
import { CtaButton } from "@/components/landing/cta-button";
import { SiteFooter } from "@/components/landing/site-footer";
import logoAsset from "@/assets/logo-mario-paredes.webp";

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
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {PLANES.map((p) => (
            <article key={p.url} className="flex flex-col items-center justify-between gap-8 rounded-xl border border-gold/30 bg-card p-8 text-center shadow-soft">
              <h2 className="text-xl font-semibold text-gold">{p.nombre}</h2>
              <CtaButton href={p.url} variant="gold" size="lg" className="w-full">
                Comprar
              </CtaButton>
            </article>
          ))}
        </div>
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
