import { useId } from "react";

/**
 * Vignettes du choix de style (question 8) : une mini page d'accueil
 * dessinée pour chaque style, sans image protégée. Décoratives : le
 * libellé du choix est porté par le texte à côté.
 */

const cadre = { viewBox: "0 0 160 100", className: "h-auto w-full rounded-[10px]", "aria-hidden": true } as const;

function ModerneEpure() {
  return (
    <svg {...cadre}>
      <rect width="160" height="100" fill="#f7f7f5" />
      <rect x="12" y="10" width="22" height="4" rx="1" fill="#111" />
      <rect x="104" y="11" width="12" height="2" fill="#9a9a9a" />
      <rect x="120" y="11" width="12" height="2" fill="#9a9a9a" />
      <rect x="136" y="11" width="12" height="2" fill="#9a9a9a" />
      <rect x="12" y="36" width="78" height="7" rx="1" fill="#111" />
      <rect x="12" y="47" width="58" height="7" rx="1" fill="#111" />
      <rect x="12" y="62" width="70" height="2.5" fill="#9a9a9a" />
      <rect x="12" y="68" width="52" height="2.5" fill="#9a9a9a" />
      <rect x="12" y="80" width="30" height="9" rx="1" fill="#111" />
      <rect x="104" y="30" width="44" height="60" fill="#e4e4e0" />
    </svg>
  );
}

function AudacieuxColore() {
  return (
    <svg {...cadre}>
      <rect width="160" height="100" fill="#ffd23f" />
      <circle cx="128" cy="40" r="34" fill="#ff3d7f" />
      <rect x="92" y="58" width="56" height="34" rx="6" fill="#3a0ca3" />
      <rect x="12" y="10" width="26" height="6" rx="3" fill="#3a0ca3" />
      <rect x="12" y="30" width="80" height="12" rx="2" fill="#1b1b1b" />
      <rect x="12" y="46" width="64" height="12" rx="2" fill="#1b1b1b" />
      <rect x="12" y="64" width="56" height="3" fill="#1b1b1b" opacity=".7" />
      <rect x="12" y="78" width="40" height="12" rx="6" fill="#ff3d7f" />
    </svg>
  );
}

function ElegantHautDeGamme() {
  return (
    <svg {...cadre}>
      <rect width="160" height="100" fill="#14161f" />
      <rect x="10" y="10" width="140" height="80" fill="none" stroke="#c8a96a" strokeWidth=".8" />
      <rect x="66" y="17" width="28" height="3" fill="#c8a96a" />
      <rect x="40" y="38" width="80" height="6" rx="1" fill="#f1ede4" />
      <rect x="52" y="48" width="56" height="6" rx="1" fill="#f1ede4" />
      <rect x="70" y="60" width="20" height=".8" fill="#c8a96a" />
      <rect x="48" y="66" width="64" height="2" fill="#8d8a84" />
      <rect x="62" y="76" width="36" height="8" fill="none" stroke="#c8a96a" strokeWidth=".8" />
    </svg>
  );
}

function ChaleureuxConvivial() {
  return (
    <svg {...cadre}>
      <rect width="160" height="100" fill="#fbf1e4" />
      <circle cx="120" cy="52" r="30" fill="#e9a56a" />
      <circle cx="120" cy="52" r="22" fill="#f6d2a8" />
      <rect x="12" y="10" width="26" height="6" rx="3" fill="#b5532f" />
      <rect x="12" y="32" width="72" height="9" rx="4.5" fill="#5c3b2e" />
      <rect x="12" y="45" width="56" height="9" rx="4.5" fill="#5c3b2e" />
      <rect x="12" y="60" width="64" height="3" rx="1.5" fill="#a07a66" />
      <rect x="12" y="66" width="48" height="3" rx="1.5" fill="#a07a66" />
      <rect x="12" y="78" width="38" height="11" rx="5.5" fill="#b5532f" />
    </svg>
  );
}

function JeVousLaisseChoisir() {
  // Identifiant unique : le formulaire peut être monté deux fois sur une page.
  const id = `degrade-${useId().replace(/:/g, "")}`;
  return (
    <svg {...cadre}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="160" height="100" fill={`url(#${id})`} />
      <path d="M80 26l4.5 12.5L97 43l-12.5 4.5L80 60l-4.5-12.5L63 43l12.5-4.5z" fill="#fff" />
      <path d="M112 58l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#fff" opacity=".85" />
      <path d="M50 62l1.8 4.8 4.8 1.8-4.8 1.8L50 75l-1.8-4.8-4.8-1.8 4.8-1.8z" fill="#fff" opacity=".7" />
    </svg>
  );
}

export const vignettes: Record<string, () => React.ReactElement> = {
  "Moderne et épuré": ModerneEpure,
  "Audacieux et coloré": AudacieuxColore,
  "Élégant et haut de gamme": ElegantHautDeGamme,
  "Chaleureux et convivial": ChaleureuxConvivial,
  "Je vous laisse choisir": JeVousLaisseChoisir,
};
