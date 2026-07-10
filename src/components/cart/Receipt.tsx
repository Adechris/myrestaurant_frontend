import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { CartLine, OrderType } from "@/types";
import { naira, openWhatsApp } from "@/lib/format";
import { generateReceiptPDF } from "@/lib/receipt";
import { CheckCircle2, Download, Share2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

interface Props {
  orderRef: string;
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  orderType: OrderType;
  customer: { name: string; phone: string; address?: string };
  onClose: () => void;
}

export function Receipt({ orderRef, lines, subtotal, deliveryFee, total, orderType, customer, onClose }: Props) {
  const eta =
    orderType === "delivery" ? "🕐 Estimated delivery: 30–45 mins" :
    orderType === "pickup" ? "🕐 Ready for pickup in ~20 mins" :
    "🍽️ Your table is being prepared";

  const share = () => {
    const text = `QuickBite Receipt ${orderRef}\nTotal: ${naira(total)}\n${customer.name} · ${customer.phone}\n${lines.length} items`;
    openWhatsApp(text);
    toast.success("Opened WhatsApp to share receipt");
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
        <DialogTitle className="sr-only">Order receipt</DialogTitle>
        <div className="bg-gradient-to-br from-primary to-primary-dark text-white p-6 text-center">
          <CheckCircle2 className="w-14 h-14 mx-auto mb-2" />
          <p className="text-sm opacity-90">Order Sent Successfully!</p>
          <p className="font-display font-bold text-2xl mt-1">{orderRef}</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="text-center text-sm text-muted-foreground">{eta}</div>

          <div className="border-t border-b border-dashed border-border py-3 space-y-1.5 text-sm">
            {lines.map((l) => (
              <div key={l.id} className="flex justify-between">
                <span className="flex-1 min-w-0 truncate">{l.qty}× {l.name} <span className="text-muted-foreground text-xs">({l.size})</span></span>
                <span className="font-semibold">{naira(l.unitPrice * l.qty)}</span>
              </div>
            ))}
          </div>

          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{naira(subtotal)}</span></div>
            {deliveryFee > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Delivery fee</span><span>{naira(deliveryFee)}</span></div>}
            <div className="flex justify-between text-lg font-bold pt-1"><span>Total</span><span className="text-primary">{naira(total)}</span></div>
          </div>

          <div className="text-xs text-muted-foreground border-t border-border pt-3">
            <p className="font-semibold text-foreground">{customer.name}</p>
            <p>{customer.phone}</p>
            {customer.address && <p>{customer.address}</p>}
            <p className="uppercase tracking-wide mt-1">{orderType}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => generateReceiptPDF({ orderRef, lines, subtotal, deliveryFee, total, orderType, customer })}
              className="border-2 border-primary text-primary rounded-full py-3 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary-light"
            >
              <Download className="w-4 h-4" /> PDF
            </button>
            <button onClick={share} className="btn-whatsapp rounded-full py-3 font-semibold text-sm flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
          <button onClick={onClose} className="w-full text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-1 pt-2">
            <ArrowLeft className="w-4 h-4" /> Back to menu
          </button>
          <p className="text-center text-[11px] text-muted-foreground">
            Keep your order ref <b>{orderRef}</b> handy if you need to follow up.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
