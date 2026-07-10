import type { MenuItem } from "@/types";
import { naira } from "@/lib/format";
import { Star, Clock, Flame, Eye } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  item: MenuItem;
  onQuickView: (item: MenuItem) => void;
  onAdd?: (item: MenuItem) => void;
}

export function FoodCard({ item, onQuickView, onAdd }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, type: "spring" }}
      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-primary-light">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item.soldOut && (
          <div className="absolute inset-0 bg-black/60 grid place-items-center">
            <span className="bg-danger text-white px-4 py-2 rounded-full text-sm font-bold">Sold Out</span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {item.tags.includes("special") && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
              🔥 Special
            </span>
          )}
          {item.tags.includes("bestseller") && (
            <span className="bg-warning text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
              🏆 Best seller
            </span>
          )}
          {item.tags.includes("new") && (
            <span className="bg-success text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
              ✨ New
            </span>
          )}
        </div>
        <button
          onClick={() => onQuickView(item)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur grid place-items-center hover:bg-primary hover:text-white transition"
          aria-label="Quick view"
        >
          <Eye className="w-4 h-4" />
        </button>
        <div className="absolute bottom-3 left-3 flex gap-1">
          <span className="bg-white/95 backdrop-blur text-[11px] font-semibold px-2 py-1 rounded-full flex items-center gap-1">
            <Clock className="w-3 h-3" /> {item.prepTime}m
          </span>
          {item.spice > 0 && (
            <span className="bg-white/95 backdrop-blur text-[11px] font-semibold px-2 py-1 rounded-full flex items-center gap-0.5 text-danger">
              {Array.from({ length: item.spice }).map((_, i) => <Flame key={i} className="w-3 h-3 fill-current" />)}
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-lg leading-tight">{item.name}</h3>
          <div className="flex items-center gap-1 text-xs shrink-0">
            <Star className="w-3.5 h-3.5 fill-warning text-warning" />
            <span className="font-semibold">{item.rating}</span>
            <span className="text-muted-foreground">({item.reviews})</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display font-bold text-xl text-primary">
            {naira(item.price)}
          </span>
          <button
            onClick={() => (onAdd ? onAdd(item) : onQuickView(item))}
            disabled={item.soldOut}
            className="btn-primary px-4 h-10 rounded-full text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            + Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
