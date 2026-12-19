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
          onClick={() => navigate("/onboarding/target-language")}
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A7593] hover:text-[#4B35C9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backBtn}</span>
        </button>
      </footer>
    </div>
  );
}
