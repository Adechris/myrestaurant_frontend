import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact QuickBite" },
      {
        name: "description",
        content:
          "Get in touch with QuickBite Lagos. WhatsApp, phone, email — we're here to feed you.",
      },
      { property: "og:title", content: "Contact QuickBite" },
      {
        property: "og:description",
        content: "Contact QuickBite Lagos via WhatsApp, phone or email.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteShell>
      <section className="bg-dark text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display font-bold text-5xl">Get in touch</h1>
          <p className="mt-3 text-white/70">
            We love hearing from you — orders, feedback, catering, anything.
          </p>
        </div>
      </section>
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 grid md:grid-cols-2 gap-4">
          {[
            { icon: MapPin, title: "Visit", body: "12 Adeola Street, Lekki Phase 1, Lagos" },
            { icon: Clock, title: "Open", body: "Mon–Sun, 8:00 AM – 10:00 PM" },
            { icon: Phone, title: "Call", body: "+234 801 234 5678" },
            { icon: Mail, title: "Email", body: "hello@quickbite.ng" },
          ].map((c) => (
            <div key={c.title} className="bg-card border border-border rounded-2xl p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-white grid place-items-center shrink-0">
                <c.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.title}</p>
                <p className="font-semibold mt-1">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto px-4 mt-6">
          <a
            href="https://wa.me/2348012345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full h-14 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5" /> Message us on WhatsApp
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
