import React, { useState } from "react";
import { Home as HomeIcon, Search, Calendar, TrendingUp, User } from "lucide-react";
import HomeTab from "../components/home/HomeTab";
import ExploreTab from "../components/home/ExploreTab";
import SessionsTab from "../components/home/SessionsTab";
import ProgressTab from "../components/home/ProgressTab";
import ProfileTab from "../components/home/ProfileTab";

type TabId = "inicio" | "explorar" | "sesiones" | "progreso" | "perfil";

const NAV_ITEMS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "inicio", label: "Inicio", icon: HomeIcon },
  { id: "explorar", label: "Explorar", icon: Search },
  { id: "sesiones", label: "Sesiones", icon: Calendar },
  { id: "progreso", label: "Progreso", icon: TrendingUp },
  { id: "perfil", label: "Perfil", icon: User },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("inicio");

  return (
    <div className="min-h-screen w-full bg-[#F8F7FC] flex flex-col">
      {/* Área principal con scroll */}
      <main className="w-full max-w-md mx-auto flex-1">
        {activeTab === "inicio" && (
          <HomeTab
            onSelectPartner={() => setActiveTab("explorar")}
            onSchedulePartner={() => setActiveTab("sesiones")}
            onGoToProfile={() => setActiveTab("perfil")}
          />
        )}
        {activeTab === "explorar" && <ExploreTab onSelectUser={() => setActiveTab("sesiones")} />}
        {activeTab === "sesiones" && (
          <SessionsTab
            onNewSession={() => setActiveTab("explorar")}
            onViewSummary={() => setActiveTab("progreso")}
          />
        )}
        {activeTab === "progreso" && <ProgressTab />}
        {activeTab === "perfil" && <ProfileTab />}
      </main>

      {/* Barra de navegación inferior fija de 5 pestañas */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#ECE9F6]">
        <div className="max-w-md mx-auto grid grid-cols-5 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? "text-[#6C4DFF]" : "text-[#9A95B0] hover:text-[#4B35C9]"
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? "stroke-[2.4]" : "stroke-[1.9]"}`} />
                <span className={`text-[10.5px] ${isActive ? "font-bold" : "font-medium"}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
