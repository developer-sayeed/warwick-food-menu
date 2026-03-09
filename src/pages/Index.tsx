import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import MenuSection from "@/components/MenuSection";
import WhatsAppButton from "@/components/WhatsAppButton";
import WelcomePopup from "@/components/WelcomePopup";
import { useLang } from "@/context/LangContext";

const Index = () => {
  const { t, dir } = useLang();

  return (
    <div className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Header />

      {/* Menu Intro */}
      <section className="container mx-auto px-4 pt-10 pb-4 max-w-5xl text-center">
        <h2 className="font-display text-3xl md:text-4xl text-foreground mb-3">
          {t("menu_title")}
        </h2>
        <p className="text-muted-foreground font-body text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {t("menu_subtitle")}
        </p>
      </section>

      {/* Call Us Marquee (hidden) */}
      <Marquee />

      <main className="flex-1 container mx-auto px-4 py-3 max-w-5xl">
        <MenuSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <WelcomePopup />
    </div>
  );
};

export default Index;
