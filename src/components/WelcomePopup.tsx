import { useState, useEffect } from "react";
import { useLang } from "@/context/LangContext";
import { X, Gift } from "lucide-react";

const WelcomePopup = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-card rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 fade-in duration-300"
      >
        {/* Close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 z-10 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top accent */}
        <div className="bg-primary px-6 py-8 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl text-primary-foreground">
            {t("popup_title")}
          </h2>
          <p className="text-primary-foreground/80 font-body text-sm mt-2">
            {t("popup_subtitle")}
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-6 text-center space-y-4">
          <div className="inline-block bg-primary/10 border-2 border-dashed border-primary rounded-xl px-6 py-3">
            <p className="text-muted-foreground font-body text-sm mt-1">
              {t("popup_code")}
            </p>
            <p className="font-display text-2xl text-primary">
              {t("popup_discount")}
            </p>
          </div>
          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            {t("popup_message")}
          </p>
          <button
            onClick={() => setOpen(false)}
            className="w-full py-3 rounded-full bg-primary text-primary-foreground font-body text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {t("popup_cta")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePopup;
