import { useLang } from "@/context/LangContext";

const Marquee = () => {
  const { t } = useLang();
  const text = t("marquee_text");

  return (
    <div className="bg-primary overflow-hidden py-2">
      <div className="animate-marquee whitespace-nowrap font-body text-sm text-primary-foreground tracking-wide">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="mx-12">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
