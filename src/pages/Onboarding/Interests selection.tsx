import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LangCode } from "../../data/onboardingLanguages";
import { STEP56_TRANSLATIONS, TopicId } from "../../data/onboardingStep56";

const TOPIC_ITEMS: { id: TopicId; icon: string }[] = [
  { id: "tech", icon: "💻" },
  { id: "travel", icon: "✈️" },
  { id: "music", icon: "🎵" },
  { id: "movies", icon: "🎬" },
  { id: "business", icon: "💼" },
  { id: "sports", icon: "⚽" },
  { id: "art", icon: "🎨" },
  { id: "food", icon: "🍜" },
  { id: "science", icon: "🔬" },
  { id: "fashion", icon: "👗" },
  { id: "gaming", icon: "🎮" },
  { id: "books", icon: "📚" },
  { id: "history", icon: "🏛️" },
  { id: "eco", icon: "🌿" },
  { id: "photo", icon: "📸" },
  { id: "philosophy", icon: "🧠" },
];

export default function InterestsSelection() {
  const navigate = useNavigate();
  const nativeLang = (localStorage.getItem("se_native_lang") as LangCode) || "es";
  const t = STEP56_TRANSLATIONS[nativeLang] || STEP56_TRANSLATIONS.es;

  const [selected, setSelected] = useState<TopicId[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("se_topics") || "[]");
      return Array.isArray(saved) && saved.length > 0 ? saved : ["movies", "business", "art"];
    } catch {
      return ["movies", "business", "art"];
    }
  });

  const toggleTopic = (id: TopicId) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const canContinue = selected.length >= 3;

  const handleContinue = () => {
    if (!canContinue) return;
    localStorage.setItem("se_topics", JSON.stringify(selected));
    navigate("/onboarding/schedule");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col justify-between px-6 py-7 select-none">
      {/* Header idéntico con progreso 5/6 */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-4">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex-1 max-w-[110px] h-1.5 rounded-full bg-[#E6E1F9] overflow-hidden">
          <div className="h-full w-5/6 rounded-full bg-[#6C4DFF] transition-all duration-300" />
        </div>
        <span className="text-xs font-medium text-[#6B6682]">{t.of5}</span>
      </header>

      {/* Cuerpo central con chips exactamente igual a la captura */}
      <main className="w-full max-w-md mx-auto my-auto py-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C4DFF] mb-2">
          {t.step5}
        </span>
        <h1 className="text-[26px] leading-tight font-bold text-[#1F1B33] mb-1.5">
          {t.title5}
        </h1>
        <p className="text-[13px] text-[#7A7593] mb-7 max-w-[290px]">
          {t.subtitle5}
        </p>

        <div className="flex flex-wrap justify-center gap-2.5 w-full">
          {TOPIC_ITEMS.map((item) => {
            const isSelected = selected.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleTopic(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-[13px] font-medium transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#F2EEFF] border-[#6C4DFF] text-[#4B35C9] font-semibold shadow-xs"
                    : "bg-white border-[#ECE9F6] text-[#3D3759] hover:border-[#6C4DFF]/40"
                }`}
              >
                <span className="text-[15px] leading-none">{item.icon}</span>
                <span>{t.topics[item.id]}</span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Footer con botón Continuar + botón Atrás */}
      <footer className="w-full max-w-md mx-auto pt-2 flex flex-col items-center">
        <button
          type="button"
          disabled={!canContinue}
          onClick={handleContinue}
          className={`w-full h-14 rounded-2xl font-semibold text-[15px] flex items-center justify-center gap-2 transition-all ${
            canContinue
              ? "bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] text-white shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
              : "bg-[#D9D4EE] text-white cursor-not-allowed"
          }`}
        >
          <span>{canContinue ? t.continueBtn : t.minWarning}</span>
          {canContinue && <ArrowRight className="h-4 w-4 stroke-[2.5]" />}
        </button>

        <button
          type="button"
          onClick={() => navigate("/onboarding/goal")}
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A7593] hover:text-[#4B35C9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backBtn}</span>
        </button>
      </footer>
    </div>
  );
}
