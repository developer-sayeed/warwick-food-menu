import { useLang } from "@/context/LangContext";
import { Facebook, Instagram } from "lucide-react";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.21 8.21 0 0 0 4.76 1.52V6.69h-1z" />
  </svg>
);

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="bg-primary py-10 px-4">
      <div className="container mx-auto text-center space-y-4">
        <p className="font-display text-xl text-primary-foreground">
          {t("footer_name")}
        </p>
        <div className="w-12 h-px bg-primary-foreground/30 mx-auto" />
        <p className="text-primary-foreground/70 font-body text-sm">
          Bakjushi, King Fahd Road, Al Bahah, Saudi Arabia - 28886
        </p>
        <p className="text-primary-foreground/70 font-body text-sm capitalize">
          📞 Call us for reservation 0571858601
        </p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 pt-2">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <TikTokIcon className="w-5 h-5" />
          </a>
        </div>

        {/* Copyright & Developer */}
        <div className="pt-2 border-t border-primary-foreground/10 space-y-1">
          <p className="text-primary-foreground/40 font-body text-xs">
            © 2026 Warwick Restaurant. All rights reserved.
          </p>
          <p className="text-primary-foreground/60 font-body text-[12px]">
            Developed by{" "}
            <a target="_blank" href="https://www.facebook.com/devs.sayeed">
              ABU SAYEED
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
