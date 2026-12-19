import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F2EEFF] flex flex-col items-center justify-between px-6 py-12 select-none">
      {/* Círculo decorativo superior derecho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#6C4DFF]/10"
      />

      {/* Círculo decorativo inferior izquierdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#6C4DFF]/10"
      />

      {/* Espaciador superior para centrar verticalmente igual que la captura */}
      <div className="h-6" />

      {/* Bloque central: Logo vertical real + subtítulo + punto + botón */}
      <main className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        <img
          src="/images/logo-vertical.png"
          alt="Speaky Easy"
          className="w-52 max-w-[70%] h-auto object-contain mb-4"
        />

        <p className="text-[15px] leading-snug font-medium text-[#4B35C9]/80 max-w-[270px] mb-5">
          Encontrá tu compañero ideal de idiomas
        </p>

        {/* Punto de acento circular idéntico a la captura */}
        <span
          aria-hidden="true"
          className="inline-block h-7 w-7 rounded-full bg-[#6C4DFF] mb-8 shadow-sm"
        />

        {/* Botón principal ancho con bordes redondeados */}
        <button
          type="button"
          onClick={() => navigate("/auth?mode=register")}
          className="w-full h-14 rounded-2xl bg-[#6C4DFF] hover:bg-[#4B35C9] active:scale-[0.99] transition-all duration-150 text-white font-semibold text-base flex items-center justify-center gap-2 shadow-md shadow-[#6C4DFF]/25 cursor-pointer"
        >
          <span>Empezar</span>
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </button>

        {/* Enlace de inicio de sesión */}
        <p className="mt-5 text-[13px] text-[#4B35C9]/75">
          ¿Ya tenés cuenta?{" "}
          <button
            type="button"
            onClick={() => navigate("/auth?mode=login")}
            className="font-semibold text-[#6C4DFF] hover:text-[#4B35C9] underline-offset-2 hover:underline cursor-pointer"
          >
            Iniciá sesión
          </button>
        </p>
      </main>

      {/* Espaciador inferior */}
      <div className="h-6" />
    </div>
  );
}
