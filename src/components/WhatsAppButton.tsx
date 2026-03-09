import { useLang } from "@/context/LangContext";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const { t } = useLang();

  return (
    <a
      href="https://wa.me/966571858601?text=Hi%2C%20I%20would%20like%20to%20order%20food"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp_order")}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full px-5 py-3 shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline font-body text-sm font-medium">
        {t("whatsapp_order")}
      </span>
    </a>
  );
};

export default WhatsAppButton;
