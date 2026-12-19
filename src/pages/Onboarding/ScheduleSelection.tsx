import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { supabase } from "../../integrations/supabase/client";
import { LangCode } from "../../data/onboardingLanguages";
import { DayId, SlotId, STEP56_TRANSLATIONS } from "../../data/onboardingStep56";

const DAY_IDS: DayId[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const SLOT_ITEMS: { id: SlotId; icon: string }[] = [
  { id: "morning", icon: "🌅" },
  { id: "afternoon", icon: "☀️" },
  { id: "evening", icon: "🌆" },
  { id: "night", icon: "🌙" },
];

export default function ScheduleSelection() {
  const navigate = useNavigate();
  const nativeLang = (localStorage.getItem("se_native_lang") as LangCode) || "es";
  const t = STEP56_TRANSLATIONS[nativeLang] || STEP56_TRANSLATIONS.es;

  const [days, setDays] = useState<DayId[]>(["mon", "wed", "fri"]);
  const [slots, setSlots] = useState<SlotId[]>(["morning", "evening"]);
  const [saving, setSaving] = useState(false);

  const toggleDay = (id: DayId) =>
    setDays((prev) => (prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]));

  const toggleSlot = (id: SlotId) =>
    setSlots((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));

  const canFinish = days.length > 0 && slots.length > 0;

  const handleFinish = async () => {
    if (!canFinish || saving) return;
    setSaving(true);
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    localStorage.setItem("se_schedule", JSON.stringify({ days, slots, timezone }));

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("profiles").upsert({
          id: user.id,
          native_language: nativeLang,
          target_language: localStorage.getItem("se_target_lang") || "en",
          level: localStorage.getItem("se_level") || "basic",
          goal: localStorage.getItem("se_goal") || "work",
          interests: JSON.parse(localStorage.getItem("se_topics") || "[]"),
          available_days: days,
          available_slots: slots,
          timezone,
          onboarding_completed: true,
        });
      }
    } finally {
      setSaving(false);
      navigate("/home");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col justify-between px-6 py-7 select-none">
      {/* Header idéntico con progreso completo 6/6 */}
      <header className="w-full max-w-md mx-auto flex items-center justify-between gap-4">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex-1 max-w-[110px] h-1.5 rounded-full bg-[#E6E1F9] overflow-hidden">
          <div className="h-full w-full rounded-full bg-[#6C4DFF] transition-all duration-300" />
        </div>
        <span className="text-xs font-medium text-[#6B6682]">{t.of6}</span>
      </header>
      {/* Cuerpo central: Días (Lun-Dom) + 4 bloques horarios */}
      <main className="w-full max-w-md mx-auto my-auto py-6 flex flex-col items-center text-center">
        <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C4DFF] mb-2">
          {t.step6}
        </span>
        <h1 className="text-[26px] leading-tight font-bold text-[#1F1B33] mb-1.5">
          {t.title6}
        </h1>
        <p className="text-[13px] text-[#7A7593] mb-7 max-w-[290px]">
          {t.subtitle6}
        </p>

        {/* Selector de días Lun a Dom */}
        <div className="w-full text-left mb-6">
          <span className="block text-[11px] font-bold tracking-wider uppercase text-[#7A7593] mb-2.5">
            {t.daysLabel}
          </span>
          <div className="grid grid-cols-7 gap-1.5">
            {DAY_IDS.map((dayId) => {
              const active = days.includes(dayId);
              return (
                <button
                  key={dayId}
                  type="button"
                  onClick={() => toggleDay(dayId)}
                  className={`h-11 rounded-xl border text-[12px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#6C4DFF] border-[#6C4DFF] text-white shadow-xs"
                      : "bg-white border-[#ECE9F6] text-[#3D3759] hover:border-[#6C4DFF]/40"
                  }`}
                >
                  {t.days[dayId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selector de 4 bloques horarios */}
        <div className="w-full text-left">
          <span className="block text-[11px] font-bold tracking-wider uppercase text-[#7A7593] mb-2.5">
            {t.slotsLabel}
          </span>
          <div className="grid grid-cols-2 gap-3">
            {SLOT_ITEMS.map((slot) => {
              const active = slots.includes(slot.id);
              const info = t.slots[slot.id];
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => toggleSlot(slot.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#F2EEFF] border-[#6C4DFF] shadow-xs"
                      : "bg-white border-[#ECE9F6] hover:border-[#6C4DFF]/40"
                  }`}
                >
                  <span className="text-[22px] leading-none shrink-0">{slot.icon}</span>
                  <div>
                    <div className={`text-[13px] font-semibold ${active ? "text-[#4B35C9]" : "text-[#1F1B33]"}`}>
                      {info.label}
                    </div>
                    <div className="text-[11px] text-[#7A7593] mt-0.5">{info.time}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer con botón Finalizar + Atrás */}
      <footer className="w-full max-w-md mx-auto pt-2 flex flex-col items-center">
        <button
          type="button"
          disabled={!canFinish || saving}
          onClick={handleFinish}
          className={`w-full h-14 rounded-2xl font-semibold text-[15px] flex items-center justify-center gap-2 transition-all ${
            canFinish
              ? "bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] text-white shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
              : "bg-[#D9D4EE] text-white cursor-not-allowed"
          }`}
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-4 w-4 stroke-[2.5]" />}
          <span>{t.finishBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate("/onboarding/interests")}
          className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A7593] hover:text-[#4B35C9] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t.backBtn}</span>
        </button>
      </footer>
    </div>
  );
}

