import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About QuickBite" },
      { name: "description", content: "QuickBite is Lagos' friendliest kitchen — Nigerian, Continental, fast food and drinks under one roof." },
      { property: "og:title", content: "About QuickBite" },
      { property: "og:description", content: "Lagos' friendliest kitchen." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteShell>
      <section className="bg-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="font-display font-bold text-5xl md:text-6xl">A kitchen built on flavour and hustle.</h1>
          <p className="mt-4 text-white/70 text-lg max-w-2xl">
            QuickBite started in a small Lagos flat with one jollof pot and a WhatsApp number.
            Today we serve thousands of hungry customers a week — but the recipe hasn't changed:
            fresh ingredients, bold seasoning, fast delivery, zero stress.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            { n: "50k+", l: "Orders delivered" },
            { n: "4.9★", l: "Avg customer rating" },
            { n: "30 min", l: "Avg delivery time" },
          ].map((s) => (
            <div key={s.l} className="bg-primary-light rounded-2xl p-8 text-center">
              <p className="font-display font-bold text-5xl text-primary">{s.n}</p>
              <p className="mt-2 text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
