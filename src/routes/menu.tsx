import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { FoodCard } from "@/components/menu/FoodCard";
import { FoodModal } from "@/components/menu/FoodModal";
import { categories, menu } from "@/mock/menu";
import type { MenuItem, CategoryId } from "@/types";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Menu — QuickBite" },
      {
        name: "description",
        content:
          "Full QuickBite menu: Nigerian classics, Continental favourites, fast food and drinks. Order via WhatsApp.",
      },
      { property: "og:title", content: "Full Menu — QuickBite" },
      {
        property: "og:description",
        content: "Nigerian, Continental, fast food and drinks. Order via WhatsApp — no signup.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [modal, setModal] = useState<MenuItem | null>(null);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc">("popular");
  const [dietary, setDietary] = useState<string | "all">("all");

  const items = useMemo(() => {
    let out = menu.slice();
    if (cat !== "all") out = out.filter((m) => m.category === cat);
    if (query)
      out = out.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.description.toLowerCase().includes(query.toLowerCase()),
      );
    if (dietary !== "all") out = out.filter((m) => m.dietary.includes(dietary as any));
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "popular") out.sort((a, b) => b.reviews - a.reviews);
    return out;
  }, [cat, query, sort, dietary]);

  return (
    <SiteShell>
      <section className="bg-dark text-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="font-display font-bold text-5xl">Our Full Menu</h1>
          <p className="mt-2 text-white/70">
            Every dish, drink and side we make. Filter, tap, order.
          </p>
        </div>
      </section>

      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a dish..."
              className="w-full h-11 pl-10 pr-4 rounded-full border border-border bg-white focus:outline-none focus:border-primary text-sm"
            />
          </div>
          <select
            value={dietary}
            onChange={(e) => setDietary(e.target.value)}
            className="h-11 rounded-full border border-border px-4 text-sm bg-white"
          >
            <option value="all">All diets</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="halal">Halal</option>
            <option value="gluten-free">Gluten-free</option>
            <option value="dairy-free">Dairy-free</option>
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="h-11 rounded-full border border-border px-4 text-sm bg-white"
          >
            <option value="popular">Most popular</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-4 flex gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setCat("all")}
            className={`shrink-0 px-4 h-9 rounded-full text-sm font-semibold ${cat === "all" ? "bg-primary text-white" : "bg-primary-light text-foreground"}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`shrink-0 px-4 h-9 rounded-full text-sm font-semibold ${cat === c.id ? "bg-primary text-white" : "bg-primary-light text-foreground"}`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-sm text-muted-foreground mb-5 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" /> {items.length} dishes
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((item) => (
              <FoodCard key={item.id} item={item} onQuickView={setModal} onAdd={setModal} />
            ))}
          </div>
          {items.length === 0 && (
            <p className="text-center py-20 text-muted-foreground">No dishes match your filters.</p>
          )}
        </div>
      </section>

      <FoodModal item={modal} onClose={() => setModal(null)} />
    </SiteShell>
  );
}
