import { Link, useRouterState } from "@tanstack/react-router";
import { Home, UtensilsCrossed, ShoppingCart, MessageCircle } from "lucide-react";
import { useCart } from "@/store/cartStore";

export function BottomNav({ onCartOpen }: { onCartOpen: () => void }) {
  const count = useCart((s) => s.count());
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = (p: string) => path === p;

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-border h-16 grid grid-cols-4">
      <Link to="/" className={`flex flex-col items-center justify-center gap-1 text-[11px] ${active("/") ? "text-primary" : "text-muted-foreground"}`}>
        <Home className="w-5 h-5" /> Home
      </Link>
      <Link to="/menu" className={`flex flex-col items-center justify-center gap-1 text-[11px] ${active("/menu") ? "text-primary" : "text-muted-foreground"}`}>
        <UtensilsCrossed className="w-5 h-5" /> Menu
      </Link>
      <button onClick={onCartOpen} className="relative flex flex-col items-center justify-center gap-1 text-[11px] text-muted-foreground">
        <ShoppingCart className="w-5 h-5" /> Cart
        {count > 0 && (
          <span className="absolute top-1 right-6 bg-primary text-white text-[10px] font-bold h-4 min-w-4 px-1 rounded-full grid place-items-center">
            {count}
          </span>
        )}
      </button>
      <a href="https://wa.me/2348012345678" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-1 text-[11px]" style={{ color: "var(--whatsapp)" }}>
        <MessageCircle className="w-5 h-5" /> WhatsApp
      </a>
    </nav>
  );
}
