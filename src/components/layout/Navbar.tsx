import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingCart, Menu as MenuIcon, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/reserve", label: "Reserve" },
  { to: "/catering", label: "Catering" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar({ onCartOpen }: { onCartOpen: () => void }) {
  const count = useCart((s) => s.count());
  const lastBumpAt = useCart((s) => s.lastBumpAt);
  const [bump, setBump] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!lastBumpAt) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 500);
    return () => clearTimeout(t);
  }, [lastBumpAt]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-dark text-white/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <span>🕐 Open: Mon–Sun 8AM–10PM</span>
          <span className="hidden sm:inline">📍 Lagos, Nigeria · 📞 +234 801 234 5678</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-2xl text-primary">
            <span className="text-2xl">🔥</span> QuickBite
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  path === l.to ? "text-primary" : "text-foreground/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onCartOpen}
              className="relative w-11 h-11 grid place-items-center rounded-full bg-primary-light hover:bg-primary/10 transition"
              aria-label="Open cart"
            >
              <motion.span animate={bump ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}>
                <ShoppingCart className="w-5 h-5 text-primary" />
              </motion.span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[11px] font-bold h-5 min-w-5 px-1 rounded-full grid place-items-center">
                  {count}
                </span>
              )}
            </button>
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-whatsapp px-4 h-11 items-center gap-2 rounded-full text-sm animate-pulse-ring"
            >
              💬 Order via WhatsApp
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-11 h-11 grid place-items-center rounded-full hover:bg-primary-light"
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-border bg-white overflow-hidden"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium ${
                      path === l.to ? "bg-primary-light text-primary" : "text-foreground/80"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
