import { useEffect, useRef, useState } from "react";
import { useNotify } from "ra-core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { config } from "../root/config";
import { getSupabaseClient } from "../providers/supabase/supabase";
import { normalizarCelular } from "./celular";

/**
 * Entrada pela Conta da Rede: celular e código no WhatsApp (Supabase Auth, phone OTP).
 * Só quem já tem Conta da Rede recebe código (shouldCreateUser: false), e só quem
 * está na equipe do CRM (crm.sales) passa daqui; os outros saem com um aviso.
 */

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const TURNSTILE_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const useTurnstile = (siteKey?: string) => {
  const ref = useRef<HTMLDivElement>(null);
  const idRef = useRef<string | undefined>(undefined);
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    if (!siteKey || !ref.current) return;
    let cancelado = false;
    const desenhar = () => {
      if (cancelado || !ref.current || !window.turnstile || idRef.current)
        return;
      idRef.current = window.turnstile.render(ref.current, {
        sitekey: siteKey,
        language: "pt-BR",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(null),
        "error-callback": () => setToken(null),
      });
    };
    if (window.turnstile) {
      desenhar();
    } else {
      let s = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SRC}"]`,
      );
      if (!s) {
        s = document.createElement("script");
        s.src = TURNSTILE_SRC;
        s.async = true;
        document.head.appendChild(s);
      }
      s.addEventListener("load", desenhar);
    }
    return () => {
      cancelado = true;
    };
  }, [siteKey]);
  const reiniciar = () => {
    setToken(null);
    window.turnstile?.reset(idRef.current);
  };
  return { ref, token, reiniciar };
};

export const PhoneLoginForm = ({ redirectTo }: { redirectTo?: string }) => {
  const notify = useNotify();
  const [etapa, setEtapa] = useState<"celular" | "codigo">("celular");
  const [celular, setCelular] = useState("");
  const [codigo, setCodigo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const turnstile = useTurnstile(config.turnstileSiteKey);

  const pedirCodigo = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = normalizarCelular(celular);
    if (!phone) {
      notify("Digite o celular com DDD, por exemplo 11 91234-5678.", {
        type: "error",
      });
      return;
    }
    if (config.turnstileSiteKey && !turnstile.token) {
      notify("Aguarde a verificação de segurança terminar.", { type: "error" });
      return;
    }
    setEnviando(true);
    const { error } = await getSupabaseClient().auth.signInWithOtp({
      phone,
      options: {
        shouldCreateUser: false,
        captchaToken: turnstile.token ?? undefined,
      },
    });
    setEnviando(false);
    turnstile.reiniciar();
    if (error) {
      // Mesma mensagem para "sem conta" e outros erros: não revela quem tem conta.
      notify(
        "Não deu para enviar o código. Confira o número; ele precisa ser o da sua Conta da Rede.",
        { type: "error" },
      );
      return;
    }
    setEtapa("codigo");
  };

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault();
    const phone = normalizarCelular(celular)!;
    setEnviando(true);
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.verifyOtp({
      phone,
      token: codigo.replace(/\D/g, ""),
      type: "sms",
    });
    if (error || !data.user) {
      setEnviando(false);
      notify("Código errado ou vencido. Peça outro.", { type: "error" });
      return;
    }
    const { data: membro } = await sb
      .from("sales")
      .select("id")
      .eq("user_id", data.user.id)
      .maybeSingle();
    if (!membro) {
      await sb.auth.signOut({ scope: "local" });
      setEnviando(false);
      setEtapa("celular");
      setCodigo("");
      notify(
        "Sua Conta da Rede ainda não faz parte da equipe do CRM. Peça acesso a quem administra.",
        { type: "warning" },
      );
      return;
    }
    // Recarrega para o react-admin conferir a sessão nova do zero.
    window.localStorage.removeItem("RaStore.auth.current_sale");
    window.location.assign(
      redirectTo && redirectTo.startsWith("/") ? redirectTo : "/",
    );
  };

  if (etapa === "codigo") {
    return (
      <form className="space-y-6" onSubmit={entrar}>
        <p className="text-sm text-muted-foreground">
          Mandamos um código para o WhatsApp do número {celular}.
        </p>
        <div className="space-y-2">
          <Label htmlFor="codigo">Código</Label>
          <Input
            id="codigo"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <Button type="submit" className="cursor-pointer" disabled={enviando}>
            Entrar
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer"
            onClick={() => {
              setEtapa("celular");
              setCodigo("");
            }}
          >
            Trocar o número
          </Button>
        </div>
      </form>
    );
  }

  return (
    <form className="space-y-6" onSubmit={pedirCodigo}>
      <div className="space-y-2">
        <Label htmlFor="celular">Celular da sua Conta da Rede</Label>
        <Input
          id="celular"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="11 91234-5678"
          value={celular}
          onChange={(e) => setCelular(e.target.value)}
          required
        />
      </div>
      {config.turnstileSiteKey ? <div ref={turnstile.ref} /> : null}
      <Button
        type="submit"
        className="w-full cursor-pointer"
        disabled={enviando}
      >
        Receber código no WhatsApp
      </Button>
    </form>
  );
};
