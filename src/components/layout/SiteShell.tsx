import { useState, type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BottomNav } from "./BottomNav";
import { CartSidebar } from "@/components/cart/CartSidebar";
import { useCart } from "@/store/cartStore";
import { ShoppingBag } from "lucide-react";
import { naira } from "@/lib/format";

export function SiteShell({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const count = useCart((s) => s.count());
  const sub = useCart((s) => s.subtotal());

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer />
      <BottomNav onCartOpen={() => setCartOpen(true)} />
      <CartSidebar open={cartOpen} onOpenChange={setCartOpen} />

      {count > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          className="lg:hidden fixed bottom-20 right-4 z-30 btn-primary rounded-full pl-4 pr-5 h-12 flex items-center gap-2 shadow-2xl"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="text-sm font-semibold">{count} · {naira(sub)}</span>
        </button>
      )}
    </div>
  );
}
