import React, { useState } from "react";
import { Search } from "lucide-react";

interface ExploreUser {
  id: string;
  initials: string;
  avatarBg: string;
  name: string;
  flag: string;
  language: string;
  city: string;
  compatibility: number;
  practiceType: string;
}

const EXPLORE_USERS: ExploreUser[] = [
  { id: "kenji", initials: "KT", avatarBg: "bg-[#6C4DFF]", name: "Kenji Tanaka", flag: "🇯🇵", language: "Japonés", city: "Tokio", compatibility: 94, practiceType: "roleplay" },
  { id: "yuki", initials: "YS", avatarBg: "bg-[#2F80ED]", name: "Yuki Sato", flag: "🇯🇵", language: "Japonés", city: "Osaka", compatibility: 88, practiceType: "daily" },
  { id: "hiroshi", initials: "HM", avatarBg: "bg-[#8B75FF]", name: "Hiroshi Mori", flag: "🇯🇵", language: "Japonés", city: "Osaka", compatibility: 81, practiceType: "books" },
  { id: "sophie", initials: "SL", avatarBg: "bg-[#4B35C9]", name: "Sophie Laurent", flag: "🇫🇷", language: "Francés", city: "París", compatibility: 76, practiceType: "games" },
  { id: "minjun", initials: "MK", avatarBg: "bg-[#5C6BC0]", name: "Min-jun Kim", flag: "🇰🇷", language: "Coreano", city: "Seúl", compatibility: 72, practiceType: "daily" },
];

const PRACTICE_TYPES = [
  { id: "roleplay", icon: "🎭", title: "Role plays", desc: "Entrevistas, café, banco" },
  { id: "games", icon: "🎮", title: "Juegos", desc: "Adivina quién, Taboo" },
  { id: "daily", icon: "💬", title: "Vida cotidiana", desc: "Rutina, barrio, planes" },
  { id: "books", icon: "📚", title: "Libros e historia", desc: "Nivel avanzado" },
];

interface ExploreTabProps {
  onSelectUser: (userId: string) => void;
}

export default function ExploreTab({ onSelectUser }: ExploreTabProps) {
  const [query, setQuery] = useState("");
  const [activePractice, setActivePractice] = useState<string | null>(null);

  const filteredUsers = EXPLORE_USERS.filter((u) => {
    const matchesQuery =
      !query.trim() ||
      `${u.name} ${u.language} ${u.city}`.toLowerCase().includes(query.toLowerCase());
    const matchesPractice = !activePractice || u.practiceType === activePractice;
    return matchesQuery && matchesPractice;
  });

  return (
    <div className="px-5 pt-7 pb-28">
      <h1 className="text-[28px] font-bold text-[#1F1B33] leading-tight mb-1">
        Explorar
      </h1>
      <p className="text-[13px] text-[#7A7593] mb-5">
        Buscá compañeros por nombre, idioma o interés
      </p>

      {/* Buscador idéntico a la captura */}
      <div className="relative mb-5">
        <Search className="h-4 w-4 text-[#7A7593] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar: japonés, cine, Tokio..."
          className="w-full h-12 pl-11 pr-4 rounded-2xl bg-white border border-[#ECE9F6] text-[13.5px] text-[#1F1B33] placeholder:text-[#9A95B0] focus:outline-none focus:border-[#6C4DFF] transition-colors"
        />
      </div>

      {/* Lista vertical de compañeros */}
      <div className="flex flex-col gap-3 mb-7">
        {filteredUsers.map((user) => (
          <button
            key={user.id}
            type="button"
            onClick={() => onSelectUser(user.id)}
            className="w-full flex items-center justify-between gap-3 bg-white rounded-2xl p-3.5 border border-[#ECE9F6] hover:border-[#6C4DFF]/40 transition-all text-left cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-3">
              <div className={`h-11 w-11 rounded-full ${user.avatarBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}>
                {user.initials}
              </div>
              <div>
                <h2 className="text-[14.5px] font-bold text-[#1F1B33] leading-snug">{user.name}</h2>
                <p className="text-[12px] text-[#7A7593] mt-0.5">
                  {user.flag} {user.language} · {user.city}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[12px] font-bold shrink-0">
              {user.compatibility}%
            </span>
          </button>
        ))}
      </div>

      {/* Sección Explorá por tipo de práctica (segunda captura con scroll) */}
      <span className="block text-[11px] font-bold tracking-[0.08em] uppercase text-[#7A7593] mb-3">
        EXPLORÁ POR TIPO DE PRÁCTICA
      </span>
      <div className="grid grid-cols-2 gap-3">
        {PRACTICE_TYPES.map((item) => {
          const isSelected = activePractice === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePractice(isSelected ? null : item.id)}
              className={`flex flex-col items-start p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#F2EEFF] border-[#6C4DFF] shadow-xs"
                  : "bg-white border-[#ECE9F6] hover:border-[#6C4DFF]/40"
              }`}
            >
              <span className="text-[22px] leading-none mb-2.5">{item.icon}</span>
              <div className={`text-[13.5px] font-bold ${isSelected ? "text-[#4B35C9]" : "text-[#1F1B33]"}`}>
                {item.title}
              </div>
              <div className="text-[11.5px] text-[#7A7593] leading-snug mt-0.5">{item.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
