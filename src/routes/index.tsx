import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import {
  Download,
  Copy,
  Sparkles,
  Truck,
  MessageCircle,
  QrCode,
  UtensilsCrossed,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { FoodCard } from "@/components/menu/FoodCard";
import { FoodModal } from "@/components/menu/FoodModal";
import { categories, menu, featuredItems } from "@/mock/menu";
import type { MenuItem, CategoryId } from "@/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuickBite — Good Food. Fast Delivery. Zero Stress." },
      {
        name: "description",
        content:
          "Order Nigerian, Continental, Fast Food and drinks in Lagos. Dine-in, delivery, pickup. Zero signup — order via WhatsApp.",
      },
      { property: "og:title", content: "QuickBite — Good Food. Fast Delivery. Zero Stress." },
      {
        property: "og:description",
        content: "Order Nigerian, Continental, Fast Food and drinks in Lagos. Order via WhatsApp.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [modal, setModal] = useState<MenuItem | null>(null);
  const [tab, setTab] = useState<CategoryId | "popular" | "special">("popular");

  const filtered = useMemo(() => {
    if (tab === "popular") return menu.filter((m) => m.tags.includes("bestseller")).slice(0, 6);
    if (tab === "special") return menu.filter((m) => m.tags.includes("special")).slice(0, 6);
    return menu.filter((m) => m.category === tab).slice(0, 6);
  }, [tab]);

  const specials = featuredItems().slice(0, 4);
  const orderUrl = typeof window !== "undefined" ? window.location.origin : "https://quickbite.app";

  const copy = () => {
    navigator.clipboard.writeText(orderUrl);
    toast.success("Ordering link copied to clipboard");
  };

  const downloadQR = () => {
    const svg = document.getElementById("hero-qr");
    if (!svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const svg64 = btoa(unescape(encodeURIComponent(xml)));
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 800;
      canvas.height = 800;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, 800, 800);
      ctx.drawImage(img, 100, 100, 600, 600);
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.download = "quickbite-qr.png";
      a.href = url;
      a.click();
    };
    img.src = "data:image/svg+xml;base64," + svg64;
  };

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative bg-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-[55%_45%] gap-10 items-center relative">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-primary/20 text-primary border border-primary/30 px-4 py-1.5 rounded-full text-xs font-semibold"
            >
              🔥 Fresh & Hot Daily
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mt-5 leading-[0.95]"
            >
              Good Food.
              <br />
              <span className="text-primary">Fast Delivery.</span>
              <br />
              Zero Stress.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-6 text-white/70 text-lg max-w-lg"
            >
              QuickBite serves the boldest Nigerian, Continental, fast food and drinks in Lagos.
              Dine-in, delivery or pickup — order in seconds via WhatsApp. No signup.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/menu"
                className="btn-primary rounded-full px-7 h-13 py-3.5 inline-flex items-center gap-2 text-base"
              >
                Order Now <Sparkles className="w-4 h-4" />
              </Link>
              <a
                href="#qr"
                className="border-2 border-white/30 hover:border-primary text-white rounded-full px-7 py-3.5 inline-flex items-center gap-2 text-base font-semibold transition"
              >
                <QrCode className="w-4 h-4" /> Scan to Order
              </a>
            </motion.div>
            <div className="mt-10 flex flex-wrap gap-5 text-sm text-white/60">
              <span>🍽️ Dine-In</span>
              <span>🛵 Delivery</span>
              <span>💬 WhatsApp</span>
              <span>📱 Scan & Order</span>
            </div>
          </div>

          {/* Right: circular food images */}
          <div className="relative h-[440px] hidden lg:block">
            <div className="absolute top-0 right-16 w-56 h-56 rounded-full overflow-hidden glow-ring animate-float-slow">
              <img
                src="https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover"
                alt="Jollof"
              />
            </div>
            <div
              className="absolute bottom-8 left-4 w-44 h-44 rounded-full overflow-hidden glow-ring animate-float-slow"
              style={{ animationDelay: "1.5s" }}
            >
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover"
                alt="Burger"
              />
            </div>
            <div
              className="absolute top-40 right-0 w-36 h-36 rounded-full overflow-hidden glow-ring animate-float-slow"
              style={{ animationDelay: "0.8s" }}
            >
              <img
                src="https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80"
                className="w-full h-full object-cover"
                alt="Chapman"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute top-4 left-0 glass rounded-2xl px-4 py-3 text-dark shadow-xl"
            >
              <p className="text-xs opacity-70">Trending</p>
              <p className="font-bold text-sm">Jollof Rice ⭐ 4.9</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute bottom-24 right-8 glass rounded-2xl px-4 py-3 text-dark shadow-xl"
            >
              <p className="text-xs opacity-70">Signature</p>
              <p className="font-bold text-sm">Burger 🔥</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QR CODE SECTION */}
      <section id="qr" className="bg-primary-light py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl border border-border p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Scan · Order · Enjoy
              </span>
              <h2 className="font-display font-bold text-4xl md:text-5xl mt-3">
                Order From Anywhere —<br />
                Just Scan & Go! 📱
              </h2>
              <p className="mt-4 text-muted-foreground">
                Point your camera at this code to open our menu and place an order instantly. No
                app. No signup. Just food.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={downloadQR}
                  className="btn-primary rounded-full px-5 h-11 inline-flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" /> Download QR
                </button>
                <button
                  onClick={copy}
                  className="border-2 border-border hover:border-primary rounded-full px-5 h-11 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  <Copy className="w-4 h-4" /> Share Link
                </button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Post on your door 🚪 · Share on Instagram 📸 · Print on flyers 🗒️ · Put on your
                table 🍽️
              </p>
            </div>
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-primary to-primary-dark p-6 rounded-3xl shadow-2xl">
                <div className="bg-white p-4 rounded-2xl">
                  <QRCodeSVG
                    id="hero-qr"
                    value={orderUrl}
                    size={220}
                    fgColor="#1A0A00"
                    bgColor="#FFFFFF"
                    level="M"
                  />
                </div>
                <p className="text-white text-center text-xs mt-3 font-semibold tracking-wide">
                  QUICKBITE · SCAN TO ORDER
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <h2 className="font-display font-bold text-4xl md:text-5xl">Today's Hot Picks 🔥</h2>
              <p className="text-muted-foreground mt-2">
                Explore the flavours everyone's ordering right now.
              </p>
            </div>
            <Link to="/menu" className="text-primary font-semibold text-sm hover:underline">
              See full menu →
            </Link>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
            {[
              { id: "popular" as const, name: "Popular", emoji: "🌟" },
              { id: "special" as const, name: "Today's Special", emoji: "🔥" },
              ...categories,
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setTab(c.id as any)}
                className={`shrink-0 px-5 h-10 rounded-full text-sm font-semibold transition ${
                  tab === c.id
                    ? "bg-primary text-white"
                    : "bg-primary-light text-foreground hover:bg-primary/10"
                }`}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <FoodCard key={item.id} item={item} onQuickView={setModal} onAdd={setModal} />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALS */}
      <section className="py-16 bg-primary-light">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display font-bold text-4xl">Today's Specials ✨</h2>
          <p className="text-muted-foreground mt-1">
            Chef-picked, extra love. Available today only.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {specials.map((item) => (
              <FoodCard key={item.id} item={item} onQuickView={setModal} onAdd={setModal} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: UtensilsCrossed,
              title: "Browse the menu",
              body: "No signup. Just pick what you love from Nigerian, Continental, fast food and drinks.",
            },
            {
              icon: MessageCircle,
              title: "Order via WhatsApp",
              body: "Tap send — your order goes straight to our kitchen with your details, ready to confirm.",
            },
            {
              icon: Truck,
              title: "Delivered hot",
              body: "Dine-in, pickup or delivery in 30–45 mins across Lagos.",
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-primary text-white grid place-items-center">
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl mt-4">{s.title}</h3>
              <p className="text-muted-foreground text-sm mt-2">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <FoodModal item={modal} onClose={() => setModal(null)} />
    </SiteShell>
  );
}
