import logo from "@/assets/warwick-logo-white.svg";
import { useLang } from "@/context/LangContext";
import { Globe } from "lucide-react";

const Header = () => {
  const { lang, setLang } = useLang();

  return (
    <header className="bg-primary py-4 px-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Warwick Restaurant" className="h-10" />
        </div>
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary-foreground/30 text-primary-foreground font-body text-sm hover:bg-white/10 transition-colors"
        >
          <Globe className="h-4 w-4" />
          {lang === "en" ? "العربية" : "English"}
        </button>
      </div>
    </header>
  );
};

export default Header;
