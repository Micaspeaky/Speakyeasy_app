
import React from "react";
import { Bell, User, Flame, Star } from "lucide-react";

export interface MatchPartner {
  id: string;
  initials: string;
  avatarBg: string;
  name: string;
  nativeFlag: string;
  nativeLabel: string;
  targetFlag: string;
  targetLabel: string;
  compatibility: number;
  tags: string[];
  city: string;
  age: number;
  bio: string;
  rating: number;
  sessionsCount: number;
}

const MATCHES: MatchPartner[] = [
  {
    id: "kenji",
    initials: "KT",
    avatarBg: "bg-[#6C4DFF]",
    name: "Kenji Tanaka",
    nativeFlag: "🇯🇵",
    nativeLabel: "Nativo",
    targetFlag: "🇪🇸",
    targetLabel: "Español B2",
    compatibility: 94,
    tags: ["💻 Tecnología", "🎬 Cine"],
    city: "Tokio",
    age: 25,
    bio: "Trabajo en una startup de IA en Tokio. Me apasiona el cine latinoamericano y quiero poder hablarlo con nativos.",
    rating: 4.9,
    sessionsCount: 48,
  },
  {
    id: "yuki",
    initials: "YS",
    avatarBg: "bg-[#2F80ED]",
    name: "Yuki Sato",
    nativeFlag: "🇯🇵",
    nativeLabel: "Nativa",
    targetFlag: "🇪🇸",
    targetLabel: "Español A2",
    compatibility: 88,
    tags: ["✈️ Viajes", "🎵 Música"],
    city: "Osaka",
    age: 22,
    bio: "Estudiante de turismo. Quiero viajar por Sudamérica y conectar con la cultura latinoamericana.",
    rating: 4.7,
    sessionsCount: 23,
  },
];

interface HomeTabProps {
  userName?: string;
  streakDays?: number;
  onSelectPartner: (partner: MatchPartner) => void;
  onSchedulePartner: (partner: MatchPartner) => void;
  onGoToProfile: () => void;
}
export default function HomeTab({
  userName = "Valentina",
  streakDays = 5,
  onSelectPartner,
  onSchedulePartner,
  onGoToProfile,
}: HomeTabProps) {
  return (
    <div className="px-5 pt-6 pb-28">
      {/* Top Bar: Logo horizontal a la izquierda, campana + avatar a la derecha */}
      <div className="flex items-center justify-between mb-5">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-7 w-auto object-contain" />
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Notificaciones"
            className="h-9 w-9 rounded-full bg-[#F2EEFF] flex items-center justify-center text-[#6C4DFF] hover:bg-[#E5DFFF] transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4 fill-current" />
          </button>
          <button
            type="button"
            onClick={onGoToProfile}
            aria-label="Perfil"
            className="h-9 w-9 rounded-full bg-[#2F80ED]/15 flex items-center justify-center text-[#2F80ED] hover:bg-[#2F80ED]/25 transition-colors cursor-pointer"
          >
            <User className="h-4 w-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Saludo + Racha */}
      <p className="text-[13px] text-[#7A7593] mb-0.5">Buenos días ☀️</p>
      <h1 className="text-[28px] font-bold text-[#1F1B33] leading-tight mb-3">
        Hola, {userName}
      </h1>
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1F1B33] text-white text-[12px] font-medium mb-6">
        <Flame className="h-3.5 w-3.5 text-[#FF8A3D] fill-current" />
        <span>{streakDays} días seguidos</span>
      </div>

      {/* Sección Mejor Compatibilidad */}
      <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-3.5">
        <Star className="h-3.5 w-3.5 text-[#F5B041] fill-current" />
        <span>MEJOR COMPATIBILIDAD PARA VOS</span>
      </div>

      <div className="flex flex-col gap-4">
        {MATCHES.map((m) => (
          <article key={m.id} className="bg-white rounded-3xl p-4 border border-[#ECE9F6] shadow-2xs">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-full ${m.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}>
                  {m.initials}
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-[#1F1B33] leading-snug">{m.name}</h2>
                  <p className="text-[12px] text-[#7A7593] mt-0.5">
                    {m.nativeFlag} {m.nativeLabel} · Aprende {m.targetFlag} {m.targetLabel}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[12px] font-bold shrink-0">
                {m.compatibility}%
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {m.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full bg-[#F8F7FC] border border-[#ECE9F6] text-[11.5px] text-[#3D3759]">
                  {tag}
                </span>
              ))}
              <span className="px-2.5 py-1 rounded-full bg-[#F8F7FC] border border-[#ECE9F6] text-[11.5px] text-[#7A7593]">
                {m.city} · {m.age} años
              </span>
            </div>

            <p className="text-[13px] text-[#56506E] leading-relaxed mb-4">{m.bio}</p>

            <div className="flex items-center justify-between pt-3 border-t border-[#F2EFFA]">
              <div className="flex items-center gap-1 text-[12px] text-[#7A7593]">
                <Star className="h-3.5 w-3.5 text-[#F5B041] fill-current" />
                <span className="font-semibold text-[#1F1B33]">{m.rating}</span>
                <span>· {m.sessionsCount} sesiones</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPartner(m)}
                  className="px-3.5 py-2 rounded-xl border border-[#E2DDF5] text-[12.5px] font-semibold text-[#3D3759] hover:bg-[#F2EEFF] transition-colors cursor-pointer"
                >
                  Ver perfil
                </button>
                <button
                  type="button"
                  onClick={() => onSchedulePartner(m)}
                  className="px-4 py-2 rounded-xl bg-[#6C4DFF] hover:bg-[#4B35C9] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                >
                  Agendar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
