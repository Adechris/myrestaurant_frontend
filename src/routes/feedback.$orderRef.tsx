import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/SiteShell";
import { useState } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/feedback/$orderRef")({
  component: FeedbackPage,
});

function FeedbackPage() {
  const { orderRef } = Route.useParams();
  const [ratings, setRatings] = useState({
    overall: 0,
    food: 0,
    delivery: 0,
    packaging: 0,
    value: 0,
  });
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof ratings, v: number) => setRatings((r) => ({ ...r, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratings.overall) return toast.error("Please give an overall rating");
    setDone(true);
  };

  if (done) {
    return (
      <SiteShell>
        <div className="py-24 text-center max-w-md mx-auto px-4">
          <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
          <h1 className="font-display font-bold text-3xl mt-4">Thank you! 🙌</h1>
          <p className="mt-2 text-muted-foreground">
            Your feedback helps us make QuickBite even better.
          </p>
          <div className="mt-6 bg-primary-light rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">🎁 Here's a treat for you</p>
            <p className="font-display font-bold text-xl mt-1 text-primary">
              10% OFF your next order
            </p>
            <p className="text-xs mt-1">
              Use code: <b>THANKS10</b>
            </p>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <section className="py-12">
        <form
          onSubmit={submit}
          className="max-w-lg mx-auto px-4 bg-card border border-border rounded-3xl p-8"
        >
          <p className="text-xs uppercase tracking-widest text-primary">Order feedback</p>
          <h1 className="font-display font-bold text-3xl mt-2">How was your order?</h1>
          <p className="text-sm text-muted-foreground">Ref: {orderRef}</p>

          <div className="mt-8 space-y-5">
            <StarRow
              label="Overall experience"
              value={ratings.overall}
              onChange={(v) => set("overall", v)}
              big
            />
            <StarRow label="Food quality" value={ratings.food} onChange={(v) => set("food", v)} />
            <StarRow
              label="Delivery speed"
              value={ratings.delivery}
              onChange={(v) => set("delivery", v)}
            />
            <StarRow
              label="Packaging"
              value={ratings.packaging}
              onChange={(v) => set("packaging", v)}
            />
            <StarRow
              label="Value for money"
              value={ratings.value}
              onChange={(v) => set("value", v)}
            />
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us more (optional)..."
            rows={3}
            className="w-full mt-6 border border-border rounded-lg p-3 text-sm resize-none focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="btn-primary w-full h-13 py-3.5 rounded-full font-bold mt-4"
          >
            Submit feedback
          </button>
        </form>
      </section>
    </SiteShell>
  );
}

function StarRow({
  label,
  value,
  onChange,
  big,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  big?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className={`text-sm ${big ? "font-semibold" : "text-muted-foreground"}`}>{label}</span>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" onClick={() => onChange(n)}>
            <Star
              className={`${big ? "w-7 h-7" : "w-5 h-5"} ${n <= value ? "fill-warning text-warning" : "text-border"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
