import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LangCode } from "../../data/onboardingLanguages";
import { GoalId, STEP34_TRANSLATIONS } from "../../data/onboardingStep34";

const GOAL_ITEMS: { id: GoalId; icon: string }[] = [
  { id: "studies", icon: "🎓" },
  { id: "work", icon: "💼" },
  { id: "travel", icon: "✈️" },
  { id: "aupair", icon: "👶" },
  { id: "personal", icon: "❤️" },
  { id: "other", icon: "✨" },
];

export default function GoalSelection() {
  const navigate = useNavigate();
  const nativeLang = (localStorage.getItem("se_native_lang") as LangCode) || "es";
  const t = STEP34_TRANSLATIONS[nativeLang] || STEP34_TRANSLATIONS.es;

  const [goal, setGoal] = useState<GoalId>(
    () => (localStorage.getItem("se_goal") as GoalId) || "work"
  );

  const handleContinue = () => {
    localStorage.setItem("se_goal", goal);
    navigate("/onboarding/interests");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col justify-between px-6 py-7 select-none">
      {/* Header idéntico con progreso 4/6 */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-4">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex-1 max-w-[110px] h-1.5 rounded-full bg-[#E6E1F9] overflow-hidden">
          <div className="h-full w-4/6 rounded-full bg-[#6C4DFF] transition-all duration-300" />
        </div>
        <span className="text-xs font-medium text-[#6B6682]">{t.of4}</span>
      </header>

      {/* Cuerpo central */}
      <main className="w-full max-w-md mx-auto my-auto py-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C4DFF] mb-2">
          {t.step4}
        </span>
        <h1 className="text-[26px] leading-tight font-bold text-[#1F1B33] mb-1.5 max-w-[300px]">
          {t.title4}
        </h1>
        <p className="text-[13px] text-[#7A7593] mb-7">
          {t.subtitle4}
        </p>

        {/* Grilla 2x3 idéntica a la captura */}
        <div className="grid grid-cols-2 gap-3 w-full text-left">
          {GOAL_ITEMS.map((item) => {
            const isSelected = goal === item.id;
            const info = t.goals[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setGoal(item.id)}
                className={`flex flex-col items-start justify-between p-4 rounded-2xl border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#F2EEFF] border-[#6C4DFF] shadow-xs"
                    : "bg-white border-[#ECE9F6] hover:border-[#6C4DFF]/40"
                }`}
              >
                <span className="text-[22px] leading-none mb-2.5">{item.icon}</span>
                <div>
                  <div className={`text-[13.5px] font-semibold ${isSelected ? "text-[#4B35C9]" : "text-[#1F1B33]"}`}>
                    {info.title}
                  </div>
                  <div className="text-[11.5px] text-[#7A7593] leading-snug mt-0.5">
                    {info.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
         {/* Footer con botón Continuar + botón Atrás */}
      <footer className="w-full max-w-md mx-auto pt-2 flex flex-col items-center">
        <button
          type="button"
          onClick={handleContinue}
          className="w-full h-14 rounded-2xl bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] transition-all text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
        >
          <span>{t.continueBtn}</span>
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>

        <button
          type="button"
          onClick={() => navigate("/onboarding/level")}
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A7593] hover:text-[#4B35C9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backBtn}</span>
        </button>
      </footer>
    </div>
  );
}
   </main>
