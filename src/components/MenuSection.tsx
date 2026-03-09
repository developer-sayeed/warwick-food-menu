import { useState, useRef, useEffect } from "react";
import type { MenuItem, CategoryKey } from "@/data/menuData";
import { categoryKeys, categoryLabelKeys, menuItems, formatPrice, getDiscountedPrice } from "@/data/menuData";
import FoodDetailDialog from "./FoodDetailDialog";
import DealsCountdown from "./DealsCountdown";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLang } from "@/context/LangContext";

const INITIAL_COUNT = 10;
const LOAD_MORE = 10;

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const { t } = useLang();

  const filtered = activeCategory === "all"
    ? menuItems
    : activeCategory === "deals"
    ? menuItems.filter((item) => !!item.discount)
    : menuItems.filter((item) => item.category === activeCategory);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Reset count when category changes
  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
  }, [activeCategory]);


  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  return (
    <section className="py-8">
      {/* Category Filter */}
      <div className="relative mb-10">
        <button onClick={() => scroll("left")} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm rounded-full p-1 shadow-md border border-border hidden md:flex items-center justify-center hover:bg-card">
          <ChevronLeft className="h-4 w-4 text-foreground" />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide px-2 md:px-8 scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categoryKeys.map((key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`shrink-0 px-5 py-2 rounded-full font-body text-sm tracking-wide transition-all duration-300 border whitespace-nowrap ${
                activeCategory === key
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-card text-muted-foreground border-border hover:border-primary hover:text-foreground"
              }`}
            >
              {t(categoryLabelKeys[key])}
            </button>
          ))}
        </div>
        <button onClick={() => scroll("right")} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm rounded-full p-1 shadow-md border border-border hidden md:flex items-center justify-center hover:bg-card">
          <ChevronRight className="h-4 w-4 text-foreground" />
        </button>
      </div>

      {/* Deals Countdown */}
      {activeCategory === "deals" && <DealsCountdown />}

      {/* Food Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {visibleItems.map((item, idx) => (
          <div
            key={`${item.name}-${item.category}-${idx}`}
            onClick={() => setSelectedItem(item)}
            className="group flex gap-4 rounded-sm overflow-hidden bg-card hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          >
            <div className="w-24 h-24 md:w-28 md:h-28 shrink-0 overflow-hidden relative">
              <img
                src={item.image}
                alt={t(item.name)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              {item.discount && (
                <span className="absolute top-1 left-1 text-white text-[10px] font-bold px-1.5 py-0.5 rounded animate-pulse"
                  style={{ backgroundColor: '#403a60' }}>
                  -{item.discount}%
                </span>
              )}
            </div>
            <div className="flex-1 py-3 pe-4 flex flex-col justify-center">
              <div className="flex items-baseline gap-2">
                <h3 className="font-display text-base md:text-lg text-foreground group-hover:text-primary transition-colors">
                  {t(item.name)}
                </h3>
                <div className="flex-1 border-b border-dotted border-border min-w-[1rem]" />
                <span className="font-display text-base md:text-lg text-primary shrink-0">
                  {item.discount ? formatPrice(getDiscountedPrice(item.price, item.discount)) : formatPrice(item.price)}
                </span>
              </div>
              <p className="text-muted-foreground text-xs md:text-sm mt-1 font-body leading-relaxed line-clamp-2">{t(item.descKey)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Show More button */}
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setVisibleCount((prev) => Math.min(prev + LOAD_MORE, filtered.length))}
            className="px-8 py-2.5 rounded-full font-body text-sm text-white transition-colors duration-300 hover:opacity-90"
            style={{ backgroundColor: '#403a60' }}
          >
            {t("show_more")}
          </button>
        </div>
      )}


      <FoodDetailDialog item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
};

export default MenuSection;
