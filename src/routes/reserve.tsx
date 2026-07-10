import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { openWhatsApp } from "@/lib/format";
import { buildReservationMessage } from "@/lib/whatsapp";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Reserve a Table — QuickBite" },
      {
        name: "description",
        content: "Book a table at QuickBite Lagos. Confirmed via WhatsApp in minutes.",
      },
      { property: "og:title", content: "Reserve a Table — QuickBite" },
      { property: "og:description", content: "Book a table at QuickBite Lagos in minutes." },
    ],
  }),
  component: ReservePage,
});

function ReservePage() {
  const [done, setDone] = useState<string | null>(null);
  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: 2,
    requests: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.phone || !f.date || !f.time) return toast.error("Fill required fields");
    const ref = `RES-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const msg = buildReservationMessage({ ...f, ref });
    openWhatsApp(msg);
    setDone(ref);
  };

  if (done) {
    return (
      <SiteShell>
        <section className="py-24">
          <div className="max-w-md mx-auto px-4 text-center">
            <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
            <h1 className="font-display font-bold text-3xl mt-4">Reservation sent!</h1>
            <p className="mt-2 text-muted-foreground">
              We're confirming your table now. You'll get a WhatsApp reply shortly.
            </p>
            <div className="mt-6 bg-primary-light rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-primary">Booking reference</p>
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
          <h1 className="font-display font-bold text-5xl">Book Your Table</h1>
          <p className="mt-3 text-white/70">Reserve in 60 seconds. We'll confirm on WhatsApp.</p>
        </div>
      </section>
      <section className="py-14">
        <form
          onSubmit={submit}
          className="max-w-6xl mx-auto px-4 space-y-4 bg-card border border-border rounded-3xl p-8"
        >
          <Field label="Full name *">
            <input
              required
              value={f.name}
              onChange={(e) => setF({ ...f, name: e.target.value })}
              className={inputCls}
            />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Phone *">
              <input
                required
                value={f.phone}
                onChange={(e) => setF({ ...f, phone: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Email (optional)">
              <input
                type="email"
                value={f.email}
                onChange={(e) => setF({ ...f, email: e.target.value })}
                className={inputCls}
              />
            </Field>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Date *">
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={f.date}
                onChange={(e) => setF({ ...f, date: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Time *">
              <input
                required
                type="time"
                value={f.time}
                onChange={(e) => setF({ ...f, time: e.target.value })}
                className={inputCls}
              />
            </Field>
            <Field label="Guests *">
              <input
                required
                type="number"
                min={1}
                max={20}
                value={f.guests}
                onChange={(e) => setF({ ...f, guests: +e.target.value })}
                className={inputCls}
              />
            </Field>
          </div>
          <Field label="Special requests">
            <textarea
              rows={3}
              value={f.requests}
              onChange={(e) => setF({ ...f, requests: e.target.value })}
              placeholder="Birthday setup, dietary needs, etc."
              className={inputCls + " resize-none"}
            />
          </Field>
          <button type="submit" className="btn-primary w-full h-13 py-3.5 rounded-full font-bold">
            Reserve Table
          </button>
        </form>
      </section>
    </SiteShell>
  );
}

const inputCls =
  "w-full h-11 px-4 rounded-lg border border-border bg-white focus:outline-none focus:border-primary text-sm";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
