import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/store/cartStore";
import { naira, generateOrderRef, openWhatsApp } from "@/lib/format";
import { buildOrderMessage } from "@/lib/whatsapp";
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import { useState } from "react";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { Receipt } from "./Receipt";

const DELIVERY_FEE = 1000;

export function CartSidebar({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { lines, orderType, customer, updateQty, removeLine, setOrderType, setCustomer, subtotal, clear } = useCart();
  const [showReceipt, setShowReceipt] = useState<null | { ref: string; deliveryFee: number; total: number; snapshot: typeof lines; customerSnap: typeof customer; typeSnap: typeof orderType }>(null);

  const sub = subtotal();
  const deliveryFee = orderType === "delivery" && lines.length > 0 ? DELIVERY_FEE : 0;
  const total = sub + deliveryFee;

  const send = () => {
    if (!customer.name || !customer.phone) {
      toast.error("Please fill in your name and phone number");
      return;
    }
    if (orderType === "delivery" && !customer.address) {
      toast.error("Delivery address is required");
      return;
    }
    const ref = generateOrderRef();
    const msg = buildOrderMessage({
      orderRef: ref,
      lines,
      subtotal: sub,
      orderType,
      customer: {
        name: customer.name,
        phone: customer.phone,
        address: customer.address,
        table: customer.table,
        time: customer.time,
        notes: customer.notes,
      },
    });
    openWhatsApp(msg);
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.4 },
      colors: ["#FF6B00", "#E55A00", "#25D366", "#FFC28A"],
    });
    setShowReceipt({
      ref,
      deliveryFee,
      total,
      snapshot: [...lines],
      customerSnap: { ...customer },
      typeSnap: orderType,
    });
    clear();
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col glass border-l border-border">
          <SheetTitle className="sr-only">Your order</SheetTitle>
          <div className="p-5 border-b border-border">
            <h2 className="font-display font-bold text-2xl">Your Order 🛒</h2>
            <p className="text-xs text-muted-foreground mt-1">{lines.length} item{lines.length !== 1 && "s"} in your cart</p>
          </div>

          {lines.length === 0 ? (
            <div className="flex-1 grid place-items-center p-10 text-center">
              <div>
                <div className="text-5xl mb-3">🍽️</div>
                <p className="font-semibold">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Add some delicious food to get started.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {lines.map((l) => (
                  <div key={l.id} className="flex gap-3 bg-white/80 rounded-xl p-3 border border-border">
                    <img src={l.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm leading-tight truncate">{l.name}</p>
                      <p className="text-xs text-muted-foreground">{l.size}</p>
                      {l.notes && <p className="text-xs text-primary mt-0.5 italic truncate">📝 {l.notes}</p>}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-border rounded-full">
                          <button onClick={() => updateQty(l.id, l.qty - 1)} className="w-7 h-7 grid place-items-center"><Minus className="w-3 h-3" /></button>
                          <span className="w-6 text-center text-xs font-semibold">{l.qty}</span>
                          <button onClick={() => updateQty(l.id, l.qty + 1)} className="w-7 h-7 grid place-items-center"><Plus className="w-3 h-3" /></button>
                        </div>
                        <span className="text-sm font-bold text-primary">{naira(l.unitPrice * l.qty)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeLine(l.id)} className="text-muted-foreground hover:text-danger self-start">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">Order type</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["delivery", "dinein", "pickup"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setOrderType(t)}
                        className={`py-2 rounded-lg text-xs font-semibold border-2 transition ${
                          orderType === t ? "border-primary bg-primary-light text-primary" : "border-border"
                        }`}
                      >
                        {t === "delivery" ? "🛵 Delivery" : t === "dinein" ? "🍽️ Dine-in" : "🏃 Pickup"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <input
                    value={customer.name}
                    onChange={(e) => setCustomer({ name: e.target.value })}
                    placeholder="Your name *"
                    className="w-full h-10 px-3 rounded-lg border border-border text-sm focus:outline-none focus:border-primary bg-white"
                  />
                  <input
                    value={customer.phone}
                    onChange={(e) => setCustomer({ phone: e.target.value })}
                    placeholder="Phone number *"
                    className="w-full h-10 px-3 rounded-lg border border-border text-sm focus:outline-none focus:border-primary bg-white"
                  />
                  {orderType === "delivery" && (
                    <textarea
                      value={customer.address}
                      onChange={(e) => setCustomer({ address: e.target.value })}
                      placeholder="Delivery address *"
                      rows={2}
                      className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:border-primary bg-white resize-none"
                    />
                  )}
                  {orderType === "dinein" && (
                    <input
                      value={customer.table || ""}
                      onChange={(e) => setCustomer({ table: e.target.value })}
                      placeholder="Table preference (optional)"
                      className="w-full h-10 px-3 rounded-lg border border-border text-sm focus:outline-none focus:border-primary bg-white"
                    />
                  )}
                  {orderType === "pickup" && (
                    <input
                      value={customer.time || ""}
                      onChange={(e) => setCustomer({ time: e.target.value })}
                      placeholder="Pickup time (e.g. 3:30 PM)"
                      className="w-full h-10 px-3 rounded-lg border border-border text-sm focus:outline-none focus:border-primary bg-white"
                    />
                  )}
                </div>
              </div>

              <div className="border-t border-border p-5 bg-white/90 space-y-3">
                <div className="flex justify-between text-sm"><span>Subtotal</span><span>{naira(sub)}</span></div>
                {orderType === "delivery" && (
                  <div className="flex justify-between text-sm"><span>Delivery fee</span><span>{naira(deliveryFee)}</span></div>
                )}
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                  <span>Total</span><span className="text-primary">{naira(total)}</span>
                </div>
                <button
                  onClick={send}
                  className="btn-whatsapp w-full h-13 py-3 rounded-full font-bold text-base flex items-center justify-center gap-2 animate-pulse-ring"
                >
                  <MessageCircle className="w-5 h-5" /> Send Order via WhatsApp
                </button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {showReceipt && (
        <Receipt
          orderRef={showReceipt.ref}
          lines={showReceipt.snapshot}
          subtotal={showReceipt.snapshot.reduce((s, l) => s + l.unitPrice * l.qty, 0)}
          deliveryFee={showReceipt.deliveryFee}
          total={showReceipt.total}
          orderType={showReceipt.typeSnap}
          customer={showReceipt.customerSnap}
          onClose={() => {
            setShowReceipt(null);
            onOpenChange(false);
          }}
        />
      )}
    </>
  );
}
