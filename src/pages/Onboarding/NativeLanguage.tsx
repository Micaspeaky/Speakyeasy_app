import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LANGUAGES, LangCode } from "../../data/onboardingLanguages";

export default function NativeLanguage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<LangCode>(
    () => (localStorage.getItem("se_native_lang") as LangCode) || "es"
  );

  const handleContinue = () => {
    localStorage.setItem("se_native_lang", selected);
    navigate("/onboarding/target-language");
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col justify-between px-6 py-7 select-none">
      {/* Header idéntico: logo horizontal + barra de progreso + contador */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-4">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex-1 max-w-[110px] h-1.5 rounded-full bg-[#E6E1F9] overflow-hidden">
          <div className="h-full w-1/6 rounded-full bg-[#6C4DFF] transition-all duration-300" />
        </div>
        <span className="text-xs font-medium text-[#6B6682]">1 de 6</span>
      </header>

      {/* Cuerpo central */}
      <main className="w-full max-w-md mx-auto my-auto py-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C4DFF] mb-2">
          PASO 1
        </span>
        <h1 className="text-[26px] leading-tight font-bold text-[#1F1B33] mb-1.5">
          ¿Cuál es tu idioma nativo?
        </h1>
        <p className="text-[13px] text-[#7A7593] mb-7">
          El que hablás desde siempre
        </p>

        {/* Grilla 3x3 exacta con los 9 idiomas */}
        <div className="grid grid-cols-3 gap-3 w-full">
          {LANGUAGES.map((lang) => {
            const isSelected = selected === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setSelected(lang.code)}
                className={`flex flex-col items-center justify-center py-4 px-2 rounded-2xl border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-[#F2EEFF] border-[#6C4DFF] shadow-xs"
                    : "bg-white border-[#ECE9F6] hover:border-[#6C4DFF]/40"
                }`}
              >
                <span className="text-[26px] leading-none mb-2">{lang.flag}</span>
                <span className={`text-[12px] font-medium ${isSelected ? "text-[#4B35C9] font-semibold" : "text-[#3D3759]"}`}>
                  {lang.nativeName}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Footer con botón ancho */}
      <footer className="w-full max-w-md mx-auto pt-2">
        <button
          type="button"
          onClick={handleContinue}
          className="w-full h-14 rounded-2xl bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] transition-all text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
        >
          <span>Continuar</span>
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </footer>
    </div>
  );
}
