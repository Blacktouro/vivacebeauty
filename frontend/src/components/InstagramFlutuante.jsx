import { useEffect, useState } from "react";
import "../styles/instagramFlutuante.css";

/**
 * Botão flutuante do Instagram (canto inferior esquerdo — o WhatsApp está à direita)
 * - O botão "cai" para o ecrã passados SEGUNDOS_ATE_APARECER segundos.
 * - Logo a seguir abre um balão a convidar a seguir (só uma vez por visita).
 * - Fechar o balão deixa o botão redondo visível.
 */

const INSTAGRAM_URL = "https://www.instagram.com/vivacebeauty.ofc/";
const INSTAGRAM_HANDLE = "@vivacebeauty.ofc";
const SEGUNDOS_ATE_APARECER = 6;
const CHAVE_VISTO = "vb-instagram-visto";

const content = {
  pt: {
    titulo: "Segue-nos no Instagram",
    texto: "Vê as novidades, os trabalhos mais recentes e as nossas histórias.",
    seguir: "Seguir",
    fechar: "Fechar",
    aria: "Abrir o Instagram da Vivace Beauty",
  },
  en: {
    titulo: "Follow us on Instagram",
    texto: "See our news, latest work and stories.",
    seguir: "Follow",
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

function InstagramFlutuante({ language }) {
  const text = content[language] ?? content.pt;
  const [visivel, setVisivel] = useState(false);
  const [balao, setBalao] = useState(false);

  useEffect(() => {
    const jaVisto = lerVisto();
    // Se já viu nesta visita, o botão aparece logo, sem balão
    const espera = jaVisto ? 0 : SEGUNDOS_ATE_APARECER * 1000;

    const t1 = setTimeout(() => setVisivel(true), espera);
    let t2;
    if (!jaVisto) {
      t2 = setTimeout(() => {
        setBalao(true);
        marcarVisto();
      }, espera + 900); // depois de o botão "cair"
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visivel) return null;

  return (
    <div className="vbi">
      {balao && (
        <div className="vbi-balao" role="dialog" aria-label={text.titulo}>
          <button
            type="button"
            className="vbi-fechar"
            onClick={() => setBalao(false)}
            aria-label={text.fechar}
          >
            ×
          </button>
          <strong>{text.titulo}</strong>
          <p>{text.texto}</p>
          <a
            className="vbi-seguir"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setBalao(false)}
          >
            <InstagramIcon size={16} />
            {text.seguir} {INSTAGRAM_HANDLE}
          </a>
        </div>
      )}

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
    </div>
  );
}

export default InstagramFlutuante;
