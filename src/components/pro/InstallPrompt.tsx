import { forwardRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

const DISMISS_KEY = "salbcare_install_dismissed_at";
const DISMISS_DAYS = 30;

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (window.navigator as unknown as { standalone?: boolean }).standalone === true;

export const isIos = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);

const recentlyDismissed = () => {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const at = Number(raw);
    if (!at) return false;
    return Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
};

/** Captura o evento de instalação do Chrome/Edge e expõe o disparo. */
export function useInstallPrompt() {
  const [event, setEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const install = async () => {
    if (!event) return false;
    await event.prompt();
    await event.userChoice;
    setEvent(null);
    return true;
  };

  return { canInstall: !!event, install };
}

/** Orientação de instalação exibida somente dentro da área autenticada. */
const InstallPrompt = forwardRef<HTMLDivElement>((_, ref) => {
  const { canInstall, install } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(recentlyDismissed);
  const [installing, setInstalling] = useState(false);

  if (dismissed || isStandalone()) return null;

  const ios = isIos();

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // A orientação ainda pode ser dispensada durante esta sessão.
    }
    setDismissed(true);
  };

  const handleInstall = async () => {
    setInstalling(true);
    try {
      if (await install()) setDismissed(true);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Como colocar a SalbCare no menu do celular"
      className="rounded-2xl border border-border bg-card p-4 shadow-sm"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Acesso rápido no celular
      </p>
      <h2 className="mt-1 text-lg font-bold leading-snug text-foreground">
        Coloque a SalbCare no menu do seu celular
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {ios
          ? "No Safari, toque em Compartilhar, escolha Adicionar à Tela de Início e confirme em Adicionar."
          : "No Chrome ou Edge, abra o menu do navegador e escolha Instalar app ou Adicionar à tela inicial."}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Depois, é só tocar no ícone da SalbCare no menu de aplicativos para abrir seu painel.
      </p>
      <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap">
        {canInstall && (
          <Button className="min-h-12 w-full sm:w-auto" disabled={installing} onClick={() => void handleInstall()}>
            {installing ? "Abrindo instalação" : "Instalar agora"}
          </Button>
        )}
        <Button asChild variant={canInstall ? "outline" : "default"} className="min-h-12 w-full sm:w-auto">
          <Link to="/instalar">Ver passo a passo</Link>
        </Button>
        <Button variant="ghost" className="min-h-12 w-full sm:w-auto" onClick={dismiss}>
          Agora não
        </Button>
      </div>
    </div>
  );
});

InstallPrompt.displayName = "InstallPrompt";

export default InstallPrompt;
