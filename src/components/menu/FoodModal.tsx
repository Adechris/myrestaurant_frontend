import type { MenuItem } from "@/types";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useEffect, useState } from "react";
import { naira } from "@/lib/format";
import { useCart } from "@/store/cartStore";
import { Minus, Plus, Flame, Clock, Star } from "lucide-react";
import { toast } from "sonner";

export function FoodModal({ item, onClose }: { item: MenuItem | null; onClose: () => void }) {
  const addLine = useCart((s) => s.addLine);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (item) {
      setSize(0);
      setQty(1);
      setNotes("");
    }
  }, [item]);

  if (!item) return null;
  const currentSize = item.sizes[size];

  const add = () => {
    addLine({
      itemId: item.id,
      name: item.name,
      image: item.image,
      size: currentSize.label,
      unitPrice: currentSize.price,
      qty,
      notes: notes.trim() || undefined,
    });
    toast.success(`${item.name} added to cart`, { description: `${qty} × ${currentSize.label}` });
    onClose();
  };

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto">
        <DialogTitle className="sr-only">{item.name}</DialogTitle>
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto bg-primary-light">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 flex flex-col">
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-warning text-warning" /> {item.rating}</span>
              <span className="text-muted-foreground">·</span>
              <span className="flex items-center gap-1 text-muted-foreground"><Clock className="w-3 h-3" /> {item.prepTime}m</span>
              {item.spice > 0 && (
                <span className="flex items-center gap-0.5 text-danger">
                  {Array.from({ length: item.spice }).map((_, i) => <Flame key={i} className="w-3 h-3 fill-current" />)}
                </span>
              )}
            </div>
            <h2 className="font-display font-bold text-2xl mt-2">{item.name}</h2>
            <p className="text-sm text-muted-foreground mt-2">{item.description}</p>

            {item.dietary.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {item.dietary.map((d) => (
                  <span key={d} className="text-[11px] bg-primary-light text-primary font-semibold px-2 py-1 rounded-full uppercase">
                    {d}
                  </span>
                ))}
              </div>
            )}

            {item.sizes.length > 1 && (
              <div className="mt-5">
                <p className="text-sm font-semibold mb-2">Size</p>
                <div className="flex gap-2 flex-wrap">
                  {item.sizes.map((s, i) => (
                    <button
                      key={s.label}
                      onClick={() => setSize(i)}
                      className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition ${
                        size === i ? "border-primary bg-primary-light text-primary" : "border-border hover:border-primary"
                      }`}
                    >
                      {s.label} — {naira(s.price)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5">
              <p className="text-sm font-semibold mb-2">Special instructions</p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Extra spicy? No onions? Tell us here..."
                rows={2}
                className="w-full text-sm border border-border rounded-lg p-3 focus:outline-none focus:border-primary resize-none"
              />
            </div>

            <div className="mt-auto pt-5 flex items-center gap-3">
              <div className="flex items-center border border-border rounded-full">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 grid place-items-center hover:text-primary">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 grid place-items-center hover:text-primary">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={add}
                className="btn-primary flex-1 h-12 rounded-full font-semibold flex items-center justify-center gap-2"
              >
                Add to cart · {naira(currentSize.price * qty)}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
