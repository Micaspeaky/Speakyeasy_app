import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Mail, Lock, ArrowRight, Loader2, ExternalLink } from "lucide-react";
import { supabase } from "../integrations/supabase/client";

const CHECKOUT_URL = "https://speakyeasy.com"; // Reemplazar por tu URL real de pago

export default function Auth() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [isLogin, setIsLogin] = useState(params.get("mode") !== "register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [needsPayment, setNeedsPayment] = useState(false);

  const checkAccessAndRedirect = async (userId: string, userEmail: string) => {
    const { data: sub } = await supabase
      .from("subscriptions")
      .select("status")
      .eq("email", userEmail.toLowerCase())
      .eq("status", "active")
      .maybeSingle();

    if (!sub) {
      setNeedsPayment(true);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("onboarding_completed")
      .eq("id", userId)
      .maybeSingle();

    navigate(profile?.onboarding_completed ? "/home" : "/onboarding/native-language");
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setNeedsPayment(false);

    try {
      const { data, error } = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

      if (error) throw error;
      if (data.user) {
        await checkAccessAndRedirect(data.user.id, data.user.email || email);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "No pudimos procesar tu solicitud.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setErrorMsg(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/onboarding/native-language` },
    });
    if (error) setErrorMsg(error.message);
   return (
    <div className="min-h-screen w-full bg-[#F2EEFF] flex flex-col justify-between px-6 py-8 select-none">
      <header className="w-full max-w-sm mx-auto flex justify-center pt-2">
        <img src="/images/logo-horizontal.png" alt="Speaky Easy" className="h-9 w-auto object-contain" />
      </header>

      <main className="w-full max-w-sm mx-auto my-auto bg-white rounded-3xl p-6 border border-[#ECE9F6] shadow-sm">
        <h1 className="text-[24px] font-bold text-[#1F1B33] text-center mb-1">
          {isLogin ? "Bienvenido de nuevo" : "Creá tu cuenta"}
        </h1>
        <p className="text-[13px] text-[#7A7593] text-center mb-6">
          {isLogin ? "Ingresá para continuar practicando" : "Usá el mismo email con el que adquiriste tu acceso"}
        </p>

        {needsPayment && (
          <div className="mb-5 p-4 rounded-2xl bg-[#F2EEFF] border border-[#6C4DFF]/30 text-center">
            <p className="text-[12.5px] font-medium text-[#4B35C9] mb-2.5">
              Todavía no encontramos una suscripción activa para este email.
            </p>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6C4DFF] text-white text-[12px] font-semibold"
            >
              <span>Adquirir acceso en la web</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {errorMsg && (
          <p className="mb-4 text-[12px] text-[#D9385A] bg-[#FFF5F7] p-3 rounded-xl text-center">
            {errorMsg}
          </p>
        )}

        <form onSubmit={handleEmailAuth} className="flex flex-col gap-3.5">
          <div className="relative">
            <Mail className="h-4 w-4 text-[#9A95B0] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu email"
              className="w-full h-12 pl-11 pr-4 rounded-2xl bg-[#F8F7FC] border border-[#ECE9F6] text-[13.5px] text-[#1F1B33] focus:outline-none focus:border-[#6C4DFF]"
            />
          </div>

          <div className="relative">
            <Lock className="h-4 w-4 text-[#9A95B0] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña (mín. 6 caracteres)"
              className="w-full h-12 pl-11 pr-4 rounded-2xl bg-[#F8F7FC] border border-[#ECE9F6] text-[13.5px] text-[#1F1B33] focus:outline-none focus:border-[#6C4DFF]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-13 mt-1 rounded-2xl bg-[#6C4DFF] hover:bg-[#4B35C9] text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-[#6C4DFF]/20 cursor-pointer"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>{isLogin ? "Iniciar sesión" : "Registrarme"}</span>}
            {!loading && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-[11px] text-[#9A95B0]">
          <div className="h-px flex-1 bg-[#ECE9F6]" />
          <span>O CONTINUÁ CON</span>
          <div className="h-px flex-1 bg-[#ECE9F6]" />
        </div>

        <button
          type="button"
          onClick={handleGoogleAuth}
          className="w-full h-12 rounded-2xl bg-white border border-[#ECE9F6] hover:bg-[#F8F7FC] text-[#1F1B33] font-semibold text-[13.5px] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
        >
          <span>Continuar con Google</span>
        </button>

        <p className="mt-5 text-center text-[12.5px] text-[#7A7593]">
          {isLogin ? "¿Todavía no tenés cuenta?" : "¿Ya tenés cuenta?"}{" "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="font-semibold text-[#6C4DFF] hover:underline cursor-pointer"
          >
            {isLogin ? "Registrate" : "Iniciá sesión"}
          </button>
        </p>
      </main>

      <div className="h-4" />
    </div>
  );
}
 };
