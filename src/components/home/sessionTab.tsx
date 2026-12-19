import React from "react";
import { Calendar, Check, Video } from "lucide-react";

export interface SessionItem {
  id: string;
  partnerName: string;
  initials: string;
  avatarBg: string;
  dateLabel: string;
  duration: string;
  topic: string;
  countdown?: string;
  newWords?: number;
  corrections?: number;
  hasSummary?: boolean;
}

const UPCOMING_SESSION: SessionItem = {
  id: "s1",
  partnerName: "Kenji Tanaka",
  initials: "KT",
  avatarBg: "bg-[#6C4DFF]",
  dateLabel: "Mañana 14:00 hs",
  duration: "30 min",
  topic: "Tecnología e IA",
  countdown: "En 18 hs",
};

const PAST_SESSIONS: SessionItem[] = [
  {
    id: "s2",
    partnerName: "Kenji Tanaka",
    initials: "KT",
    avatarBg: "bg-[#6C4DFF]",
    dateLabel: "Hoy",
    duration: "24 min",
    topic: "Tecnología e IA",
    newWords: 6,
    corrections: 2,
    hasSummary: true,
  },
  {
    id: "s3",
    partnerName: "Yuki Sato",
    initials: "YS",
    avatarBg: "bg-[#2F80ED]",
    dateLabel: "Hace 3 días",
    duration: "30 min",
    topic: "Viajes",
    hasSummary: false,
  },
];

interface SessionsTabProps {
  onNewSession: () => void;
  onViewSummary: (session: SessionItem) => void;
}
export default function SessionsTab({ onNewSession, onViewSummary }: SessionsTabProps) {
  return (
    <div className="px-5 pt-7 pb-28">
      <h1 className="text-[28px] font-bold text-[#1F1B33] leading-tight mb-1">
        Mis sesiones
      </h1>
      <p className="text-[13px] text-[#7A7593] mb-6">
        Tus próximas conversaciones y el historial
      </p>

      {/* Sección Próximas */}
      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-3">
        <Calendar className="h-3.5 w-3.5 text-[#6C4DFF]" />
        <span>PRÓXIMAS</span>
      </div>

      {/* Tarjeta oscura destacada idéntica a la captura */}
      <div className="rounded-3xl bg-[#1F1B33] text-white p-5 mb-6 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[12px] text-white/65 block mb-0.5">Sesión con</span>
            <h2 className="text-[18px] font-bold leading-snug mb-2">
              {UPCOMING_SESSION.partnerName}
            </h2>
            <p className="text-[12px] text-white/80 flex items-center gap-1.5">
              <span>{UPCOMING_SESSION.dateLabel} ·</span>
              <Video className="h-3.5 w-3.5 text-[#A896FF]" />
              <span>Video · {UPCOMING_SESSION.duration}</span>
            </p>
            <p className="text-[12px] text-white/75 mt-1">
              Tema: {UPCOMING_SESSION.topic}
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-full bg-[#6C4DFF] text-white text-[11.5px] font-bold shrink-0">
            {UPCOMING_SESSION.countdown}
          </span>
        </div>
      </div>

      {/* Sección Pasadas */}
      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-3">
        <Check className="h-3.5 w-3.5 text-[#6C4DFF]" />
        <span>PASADAS</span>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {PAST_SESSIONS.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl p-4 border border-[#ECE9F6] shadow-2xs">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full ${item.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}>
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#1F1B33]">{item.partnerName}</h3>
                  <p className="text-[12px] text-[#7A7593] mt-0.5">
                    {item.dateLabel} · {item.duration} · {item.topic}
                  </p>
                </div>
              </div>
              {item.hasSummary && <span className="text-lg">🎉</span>}
            </div>

            {item.hasSummary && (
              <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F2EFFA]">
                <span className="text-[12px] text-[#7A7593]">
                  {item.newWords} palabras nuevas · {item.corrections} correcciones
                </span>
                <button
                  type="button"
                  onClick={() => onViewSummary(item)}
                  className="px-3.5 py-1.5 rounded-xl border border-[#E2DDF5] text-[12px] font-semibold text-[#3D3759] hover:bg-[#F2EEFF] transition-colors cursor-pointer"
                >
                  Ver resumen
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Botón ancho inferior */}
      <button
        type="button"
        onClick={onNewSession}
        className="w-full h-14 rounded-2xl bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] transition-all text-white font-semibold text-[15px] shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
      >
        Agendar una nueva sesión
      </button>
    </div>
  );
}
