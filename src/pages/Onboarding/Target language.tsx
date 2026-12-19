import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LANGUAGES, LangCode, STEP2_TRANSLATIONS } from "../../data/onboardingLanguages";

export default function TargetLanguage() {
  const navigate = useNavigate();
  const nativeLang = (localStorage.getItem("se_native_lang") as LangCode) || "es";
  const t = STEP2_TRANSLATIONS[nativeLang] || STEP2_TRANSLATIONS.es;

  const defaultTarget: LangCode = nativeLang === "en" ? "es" : "en";
  const [target, setTarget] = useState<LangCode>(() => {
    const saved = localStorage.getItem("se_target_lang") as LangCode;
    return saved && saved !== nativeLang ? saved : defaultTarget;
  });

  const handleContinue = () => {
    localStorage.setItem("se_target_lang", target);
    navigate("/onboarding/level");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col justify-between px-6 py-7 select-none">
      {/* Header idéntico con progreso 2/6 */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-4">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex-1 max-w-[110px] h-1.5 rounded-full bg-[#E6E1F9] overflow-hidden">
          <div className="h-full w-2/6 rounded-full bg-[#6C4DFF] transition-all duration-300" />
        </div>
        <span className="text-xs font-medium text-[#6B6682]">{t.of}</span>
      </header>

      {/* Cuerpo central */}
      <main className="w-full max-w-md mx-auto my-auto py-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C4DFF] mb-2">
          {t.step}
        </span>
        <h1 className="text-[26px] leading-tight font-bold text-[#1F1B33] mb-1.5 max-w-[300px]">
          {t.title}
        </h1>
        <p className="text-[13px] text-[#7A7593] mb-7">
          {t.subtitle}
        </p>

        {/* Grilla 3x3 con nombres traducidos al idioma nativo */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {LANGUAGES.map((lang) => {
            const isNative = lang.code === nativeLang;
            const isSelected = target === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                disabled={isNative}
                onClick={() => setTarget(lang.code)}
                className={`flex flex-col items-center justify-center py-4 px-2 rounded-2xl border transition-all duration-150 ${
                  isNative
                    ? "bg-[#F3F2F8] border-transparent opacity-40 cursor-not-allowed"
                    : isSelected
                    ? "bg-[#F2EEFF] border-[#6C4DFF] shadow-xs cursor-pointer"
                    : "bg-white border-[#ECE9F6] hover:border-[#6C4DFF]/40 cursor-pointer"
                }`}
              >
                <span className="text-[26px] leading-none mb-2">{lang.flag}</span>
                <span className={`text-[12px] font-medium ${isSelected ? "text-[#4B35C9] font-semibold" : "text-[#3D3759]"}`}>
                  {t.names[lang.code]}
                </span>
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
          onClick={() => navigate("/onboarding/native-language")}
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
