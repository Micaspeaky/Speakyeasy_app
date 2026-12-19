import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, LogOut } from "lucide-react";
import { supabase } from "../../integrations/supabase/client";

const PROFILE_INTERESTS = ["💻 Tecnología", "🎬 Cine y series", "✈️ Viajes", "🎵 Música"];

const MENU_ITEMS = [
  { id: "notifications", label: "Notificaciones" },
  { id: "availability", label: "Disponibilidad horaria" },
  { id: "subscription", label: "Suscripción y plan" },
  { id: "privacy", label: "Privacidad y seguridad" },
];

export default function ProfileTab() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="px-5 pt-7 pb-28">
      {/* Cabecera de Perfil */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="h-20 w-20 rounded-full bg-[#6C4DFF] text-white text-2xl font-bold flex items-center justify-center shadow-md shadow-[#6C4DFF]/20 mb-3">
          VR
        </div>
        <h1 className="text-[22px] font-bold text-[#1F1B33] leading-tight">
          Valentina Rossi
        </h1>
        <p className="text-[12.5px] text-[#7A7593] mt-1">
          Buenos Aires, Argentina · Miembro desde 2026
        </p>

        <div className="flex items-center gap-2 mt-3.5">
          <span className="px-3 py-1 rounded-full bg-white border border-[#ECE9F6] text-[12px] font-medium text-[#3D3759]">
            🇪🇸 Nativa
          </span>
          <span className="px-3 py-1 rounded-full bg-[#F2EEFF] border border-[#6C4DFF]/30 text-[12px] font-semibold text-[#4B35C9]">
            🇯🇵 Japonés B1
          </span>
        </div>
      </div>

      {/* Sobre mí */}
      <span className="block text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-2">
        SOBRE MÍ
      </span>
      <div className="bg-white rounded-2xl p-4 border border-[#ECE9F6] text-[13px] text-[#56506E] leading-relaxed mb-5 shadow-2xs">
        Diseñadora UX apasionada por la cultura japonesa y el cine independiente. Busco practicar conversación natural para mi próximo viaje a Tokio.
      </div>
      {/* Mis intereses */}
      <span className="block text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-2">
        MIS INTERESES
      </span>
      <div className="flex flex-wrap gap-2 mb-6">
        {PROFILE_INTERESTS.map((chip) => (
          <span
            key={chip}
            className="px-3.5 py-2 rounded-full bg-[#F2EEFF] border border-[#6C4DFF]/30 text-[12px] font-medium text-[#4B35C9]"
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Lista de ajustes (segunda captura) */}
      <div className="bg-white rounded-2xl border border-[#ECE9F6] divide-y divide-[#F2EFFA] mb-6 shadow-2xs overflow-hidden">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => item.id === "availability" && navigate("/onboarding/schedule")}
            className="w-full px-4 py-4 flex items-center justify-between text-left hover:bg-[#F8F7FC] transition-colors cursor-pointer"
          >
            <span className="text-[14px] font-medium text-[#1F1B33]">{item.label}</span>
            <ChevronRight className="h-4 w-4 text-[#9A95B0]" />
          </button>
        ))}
      </div>

      {/* Botón Cerrar sesión */}
      <button
        type="button"
        onClick={handleLogout}
        className="w-full h-12 rounded-2xl bg-white border border-[#F5D0D6] text-[#D9385A] hover:bg-[#FFF5F7] text-[14px] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <LogOut className="h-4 w-4" />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
}
