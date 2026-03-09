import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { MenuItem } from "@/data/menuData";
import { formatPrice, getDiscountedPrice } from "@/data/menuData";
import { useLang } from "@/context/LangContext";
import { X, Percent } from "lucide-react";

interface FoodDetailDialogProps {
  item: MenuItem | null;
  onClose: () => void;
}

const FoodDetailDialog = ({ item, onClose }: FoodDetailDialogProps) => {
  const { t, dir } = useLang();

  return (
    <Dialog open={!!item} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md p-0 overflow-hidden bg-card border-border" dir={dir}>
        {item && (
          <>
            <div className="relative h-56">
              <img src={item.image} alt={t(item.name)} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              {item.discount && (
                <span className="absolute top-3 left-3 text-white text-sm font-bold px-3 py-1 rounded-lg flex items-center gap-1 animate-pulse"
                  style={{ backgroundColor: '#403a60' }}>
                  <Percent className="w-3.5 h-3.5" />
                  -{item.discount}%
                </span>
              )}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full p-1.5 transition-colors z-10"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-4 right-4">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl text-white">{t(item.name)}</DialogTitle>
                </DialogHeader>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex gap-3">
                <div className="flex-1 text-center bg-secondary rounded-lg py-2">
                  <p className="text-xs text-muted-foreground font-body">{t("price")}</p>
                  {item.discount ? (
                    <>
                      <p className="font-body text-xs text-muted-foreground line-through">{formatPrice(item.price)}</p>
                      <p className="font-display text-lg text-destructive">{formatPrice(getDiscountedPrice(item.price, item.discount))}</p>
                    </>
                  ) : (
                    <p className="font-display text-lg text-primary">{formatPrice(item.price)}</p>
                  )}
                </div>
                <div className="flex-1 text-center bg-secondary rounded-lg py-2">
                  <p className="text-xs text-muted-foreground font-body">{t("calories")}</p>
                  <p className="font-display text-lg text-foreground">{item.calories}</p>
                </div>
                <div className="flex-1 text-center bg-secondary rounded-lg py-2">
                  <p className="text-xs text-muted-foreground font-body">{t("cook_time")}</p>
                  <p className="font-display text-lg text-foreground">{item.cookingTime}</p>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm text-foreground mb-1">{t("description")}</h4>
                <DialogDescription className="text-muted-foreground text-sm font-body leading-relaxed">
                  {t(item.descKey)}
                </DialogDescription>
              </div>

              <div>
                <h4 className="font-display text-sm text-foreground mb-2">{t("ingredients")}</h4>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="text-xs font-body bg-secondary text-muted-foreground px-3 py-1 rounded-full border border-border"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FoodDetailDialog;
