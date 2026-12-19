import React from "react";
import { Flame, BookOpen } from "lucide-react";

const WEEK_DAYS = [
  { label: "L", active: true },
  { label: "M", active: true },
  { label: "X", active: true },
  { label: "J", active: true },
  { label: "V", active: true },
  { label: "S", active: false },
  { label: "D", active: false },
];

const SAVED_VOCAB = [
  { native: "automatización", target: "automation · 自動化" },
  { native: "aprendizaje automático", target: "machine learning" },
  { native: "red neuronal", target: "neural network" },
  { native: "reunión", target: "meeting · 会議" },
];

export default function ProgressTab() {
  return (
    <div className="px-5 pt-7 pb-28">
      <h1 className="text-[28px] font-bold text-[#1F1B33] leading-tight mb-1">
        Mi progreso
      </h1>
      <p className="text-[13px] text-[#7A7593] mb-6">
        Tu aprendizaje, semana a semana
      </p>

      {/* 3 tarjetas métricas superiores */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div className="bg-white rounded-2xl py-4 px-2 border border-[#ECE9F6] text-center shadow-2xs">
          <div className="text-[22px] font-bold text-[#6C4DFF] leading-tight">142</div>
          <div className="text-[11px] text-[#7A7593] mt-1">palabras</div>
        </div>
        <div className="bg-white rounded-2xl py-4 px-2 border border-[#ECE9F6] text-center shadow-2xs">
          <div className="text-[22px] font-bold text-[#6C4DFF] leading-tight">12</div>
          <div className="text-[11px] text-[#7A7593] mt-1">sesiones</div>
        </div>
        <div className="bg-white rounded-2xl py-4 px-2 border border-[#ECE9F6] text-center shadow-2xs">
          <div className="text-[22px] font-bold text-[#6C4DFF] leading-tight">4,8</div>
          <div className="text-[11px] text-[#7A7593] mt-1">horas</div>
        </div>
      </div>

      {/* Tarjeta Nivel actual B1 -> B2 */}
      <div className="bg-white rounded-2xl p-4 border border-[#ECE9F6] mb-6 shadow-2xs">
        <div className="flex items-center justify-between text-[13.5px] font-bold text-[#1F1B33] mb-2.5">
          <span>Nivel actual</span>
          <span className="text-[#4B35C9]">B1 → B2</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[#ECE9F6] overflow-hidden mb-2">
          <div className="h-full w-[62%] rounded-full bg-[#6C4DFF]" />
        </div>
        <span className="text-[12px] text-[#7A7593]">62% para llegar a B2</span>
      </div>
      {/* Racha semanal (tarjeta oscura con círculos L M X J V S D) */}
      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-2.5">
        <Flame className="h-3.5 w-3.5 text-[#FF8A3D] fill-current" />
        <span>RACHA SEMANAL</span>
      </div>
      <div className="rounded-2xl bg-[#1F1B33] p-4 mb-6 flex items-center justify-between gap-1.5">
        {WEEK_DAYS.map((day, idx) => (
          <div
            key={idx}
            className={`h-9 w-9 rounded-full flex items-center justify-center text-[12px] font-bold ${
              day.active ? "bg-[#6C4DFF] text-white" : "bg-white/10 text-white/45"
            }`}
          >
            {day.label}
          </div>
        ))}
      </div>

      {/* Vocabulario guardado */}
      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-2.5">
        <BookOpen className="h-3.5 w-3.5 text-[#6C4DFF]" />
        <span>VOCABULARIO GUARDADO</span>
      </div>
      <div className="bg-white rounded-2xl px-4 py-1 border border-[#ECE9F6] divide-y divide-[#F2EFFA] shadow-2xs">
        {SAVED_VOCAB.map((word) => (
          <div key={word.native} className="py-3.5 flex items-center justify-between gap-2 text-[13px]">
            <span className="font-medium text-[#1F1B33]">{word.native}</span>
            <span className="text-[#8E89A8] text-right">{word.target}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

