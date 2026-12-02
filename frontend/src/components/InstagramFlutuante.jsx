import { useEffect, useState } from "react";
import "../styles/instagramFlutuante.css";

/**
 * Instagram:
 * 1. Botão redondo por cima do botão do WhatsApp (canto inferior direito).
 *    "Cai" para o ecrã passados SEGUNDOS_BOTAO segundos.
 * 2. Pop-up no meio do ecrã passados SEGUNDOS_POPUP segundos no site
 *    (só uma vez por visita). Se o chat do WhatsApp estiver aberto nesse
 *    momento, espera que o fechem para não aparecerem os dois ao mesmo tempo.
 */

const INSTAGRAM_URL = "https://www.instagram.com/vivacebeauty.ofc/";
const INSTAGRAM_HANDLE = "@vivacebeauty.ofc";
const SEGUNDOS_BOTAO = 3;
const SEGUNDOS_POPUP = 20;
const CHAVE_VISTO = "vb-instagram-popup-visto";

const content = {
  pt: {
    titulo: "Segue-nos no Instagram",
    texto:
      "Vê as novidades, os trabalhos mais recentes, as promoções e as nossas histórias todos os dias.",
    seguir: "Seguir no Instagram",
    depois: "Agora não",
    fechar: "Fechar",
    aria: "Abrir o Instagram da Vivace Beauty",
  },
  en: {
    titulo: "Follow us on Instagram",
    texto: "See our news, latest work, promotions and daily stories.",
    seguir: "Follow on Instagram",
    depois: "Not now",
    fechar: "Close",
    aria: "Open Vivace Beauty on Instagram",
  },
};

function InstagramIcon({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function lerVisto() {
  try {
    return sessionStorage.getItem(CHAVE_VISTO) === "1";
  } catch {
    return false;
  }
}

function marcarVisto() {
  try {
    sessionStorage.setItem(CHAVE_VISTO, "1");
  } catch {
    /* sem storage, não faz mal */
  }
}

const whatsappAberto = () => !!document.querySelector(".vbw-painel");

function InstagramFlutuante({ language }) {
  const text = content[language] ?? content.pt;
  const [botao, setBotao] = useState(false);
  const [popup, setPopup] = useState(false);

  // Botão flutuante
  useEffect(() => {
    const t = setTimeout(() => setBotao(true), SEGUNDOS_BOTAO * 1000);
    return () => clearTimeout(t);
  }, []);

  // Pop-up aos 20 segundos (uma vez por visita)
  useEffect(() => {
    if (lerVisto()) return;
    let intervalo;

    const mostrar = () => {
      setPopup(true);
      marcarVisto();
    };

    const t = setTimeout(() => {
      if (!whatsappAberto()) return mostrar();
      // O chat do WhatsApp está aberto: espera que o fechem
      intervalo = setInterval(() => {
        if (!whatsappAberto()) {
          clearInterval(intervalo);
          setTimeout(mostrar, 1500);
        }
      }, 1000);
    }, SEGUNDOS_POPUP * 1000);

    return () => {
      clearTimeout(t);
      clearInterval(intervalo);
    };
  }, []);

  // Fechar o pop-up com Escape
  useEffect(() => {
    if (!popup) return;
    const onKey = (e) => e.key === "Escape" && setPopup(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup]);

  return (
    <>
      {botao && (
        <a
          className="vbi-botao"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={text.aria}
        >
          <span className="vbi-anel" aria-hidden="true" />
          <span className="vbi-icone">
            <InstagramIcon />
          </span>
        </a>
      )}

      {popup && (
        <div className="vbi-fundo" onClick={() => setPopup(false)}>
          <div
            className="vbi-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vbi-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vbi-fechar"
              onClick={() => setPopup(false)}
              aria-label={text.fechar}
            >
              ×
            </button>

            <div className="vbi-popup-icone">
              <span className="vbi-anel" aria-hidden="true" />
              <span className="vbi-icone vbi-icone-grande">
                <InstagramIcon size={38} />
              </span>
            </div>

            <h2 id="vbi-titulo">{text.titulo}</h2>
            <p className="vbi-handle">{INSTAGRAM_HANDLE}</p>
            <p>{text.texto}</p>

            <a
              className="vbi-seguir"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPopup(false)}
              autoFocus
            >
              <InstagramIcon size={18} />
              {text.seguir}
            </a>

            <button
              type="button"
              className="vbi-depois"
              onClick={() => setPopup(false)}
            >
              {text.depois}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default InstagramFlutuante;
