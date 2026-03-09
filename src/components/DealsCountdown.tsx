import { useState, useEffect } from "react";
import { useLang } from "@/context/LangContext";
import { Clock, Flame } from "lucide-react";

const getEndOfDay = () => {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return end.getTime();
};

const DealsCountdown = () => {
  const { t, dir } = useLang();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, getEndOfDay() - Date.now());

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className="flex items-center justify-center gap-3 rounded-xl px-5 py-3 mb-6 mx-auto max-w-md animate-fade-in"
      style={{ backgroundColor: "#403a60" }}
      dir={dir}
    >
      <Flame className="h-5 w-5 text-orange-400 animate-pulse shrink-0" />

      <span className="text-white/90 text-sm font-body">
        {t("deals_expires")}
      </span>

      <div className="flex gap-1.5">
        {[
          { val: timeLeft.days, label: t("days") },
          { val: timeLeft.hours, label: t("hrs") },
          { val: timeLeft.minutes, label: t("min") },
          { val: timeLeft.seconds, label: t("sec") },
        ].map((unit, i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="bg-white/20 text-white font-display text-lg leading-none rounded-md px-2 py-1 min-w-[2.2rem] text-center tabular-nums">
              {pad(unit.val)}
            </span>
            <span className="text-white/60 text-[10px] mt-0.5 font-body">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <Clock className="h-4 w-4 text-white/50 shrink-0" />
    </div>
  );
};

export default DealsCountdown;
