import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { openWhatsApp } from "@/lib/format";
import { buildCateringMessage } from "@/lib/whatsapp";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Catering & Bulk Orders — QuickBite" },
      {
        name: "description",
        content:
          "Planning an event? QuickBite caters birthdays, weddings and corporate events across Lagos.",
      },
      { property: "og:title", content: "Catering & Bulk Orders — QuickBite" },
      {
        property: "og:description",
        content: "Catering for birthdays, weddings and corporate events across Lagos.",
      },
    ],
  }),
  component: CateringPage,
});

const inputCls =
  "w-full h-11 px-4 rounded-lg border border-border bg-white focus:outline-none focus:border-primary text-sm";

function CateringPage() {
  const [done, setDone] = useState<string | null>(null);
  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "Birthday",
    date: "",
    guests: 20,
    budget: "₦100k – ₦300k",
    menu: "",
    address: "",
    notes: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.phone || !f.date || !f.menu) return toast.error("Fill required fields");
    const ref = `CAT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    openWhatsApp(buildCateringMessage({ ...f, ref }));
    setDone(ref);
  };

  if (done) {
    return (
      <SiteShell>
        <section className="py-24">
          <div className="max-w-md mx-auto px-4 text-center">
            <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
            <h1 className="font-display font-bold text-3xl mt-4">Request received!</h1>
            <p className="mt-2 text-muted-foreground">
              Our team will call you within 2 hours to discuss your order.
            </p>
            <div className="mt-6 bg-primary-light rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-primary">Request reference</p>
              <p className="font-display font-bold text-2xl mt-1">{done}</p>
            </div>
          </div>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="bg-dark text-white py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-display font-bold text-5xl">Planning an Event? We've Got You. 🍱</h1>
          <p className="mt-3 text-white/70">
            From intimate birthdays to 500-guest weddings — we cater with the same love.
          </p>
        </div>
      </section>
      <section className="py-14">
        <form
          onSubmit={submit}
          className="max-w-6xl mx-auto px-4 space-y-4 bg-card border border-border rounded-3xl p-8"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Full name *</span>
              <input
                required
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
                className={inputCls + " mt-1"}
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Phone *</span>
              <input
                required
                value={f.phone}
                onChange={(e) => setF({ ...f, phone: e.target.value })}
                className={inputCls + " mt-1"}
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">Email</span>
            <input
              type="email"
              value={f.email}
              onChange={(e) => setF({ ...f, email: e.target.value })}
              className={inputCls + " mt-1"}
            />
          </label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Event type</span>
              <select
                value={f.eventType}
                onChange={(e) => setF({ ...f, eventType: e.target.value })}
                className={inputCls + " mt-1"}
              >
                <option>Birthday</option>
                <option>Corporate</option>
                <option>Wedding</option>
                <option>Others</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Event date *</span>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={f.date}
                onChange={(e) => setF({ ...f, date: e.target.value })}
                className={inputCls + " mt-1"}
              />
            </label>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Guests *</span>
              <input
                required
                type="number"
                min={5}
                value={f.guests}
                onChange={(e) => setF({ ...f, guests: +e.target.value })}
                className={inputCls + " mt-1"}
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">Budget range</span>
              <select
                value={f.budget}
                onChange={(e) => setF({ ...f, budget: e.target.value })}
                className={inputCls + " mt-1"}
              >
                <option>Under ₦100k</option>
                <option>₦100k – ₦300k</option>
                <option>₦300k – ₦700k</option>
                <option>₦700k – ₦1.5M</option>
                <option>Above ₦1.5M</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">Preferred menu *</span>
            <textarea
              required
              rows={4}
              value={f.menu}
              onChange={(e) => setF({ ...f, menu: e.target.value })}
              placeholder="E.g. Jollof rice, fried rice, peppered chicken, small chops, chapman..."
              className={inputCls + " mt-1 resize-none"}
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">
              Delivery address / venue
            </span>
            <input
              value={f.address}
              onChange={(e) => setF({ ...f, address: e.target.value })}
              placeholder="Or write 'We'll come to venue'"
              className={inputCls + " mt-1"}
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">Additional notes</span>
            <textarea
              rows={2}
              value={f.notes}
              onChange={(e) => setF({ ...f, notes: e.target.value })}
              className={inputCls + " mt-1 resize-none"}
            />
          </label>
          <button type="submit" className="btn-primary w-full h-13 py-3.5 rounded-full font-bold">
            Submit Catering Request
          </button>
        </form>
      </section>
    </SiteShell>
  );
}
