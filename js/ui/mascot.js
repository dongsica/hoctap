// Mầm: nhân vật hạt mầm tự vẽ, đồng hành cùng bé.
export function mam(vui = true) {
  const mieng = vui
    ? '<path d="M48 74q12 18 24 0z" fill="#5a2a1c"/><path d="M54 80q6-4 12 0-6 7-12 0z" fill="#ff7d8c"/>'
    : '<path d="M50 80q10-8 20 0" stroke="#5a2a1c" stroke-width="4" fill="none" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 120 124" class="mam" aria-hidden="true">
    <ellipse cx="60" cy="118" rx="30" ry="5" fill="#000" opacity=".1"/>
    <path d="M60 32v-12" stroke="#2f9e63" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 22C48 2 26 4 18 12c8 18 28 20 42 10z" fill="#3fc47c"/>
    <path d="M60 22C68 6 88 4 100 12c-8 16-26 20-40 10z" fill="#7fdc8a"/>
    <path d="M60 30c28 0 44 24 44 46 0 26-20 38-44 38S16 102 16 76c0-22 16-46 44-46z" fill="#ffd35a"/>
    <path d="M60 30c28 0 44 24 44 46 0 26-20 38-44 38 22-6 32-20 32-42 0-20-10-36-32-42z" fill="#f7b83b"/>
    <ellipse cx="42" cy="48" rx="10" ry="6" fill="#fff" opacity=".55" transform="rotate(-35 42 48)"/>
    <g class="mat"><ellipse cx="44" cy="62" rx="7" ry="9" fill="#3a2418"/><ellipse cx="76" cy="62" rx="7" ry="9" fill="#3a2418"/>
    <circle cx="47" cy="58" r="3" fill="#fff"/><circle cx="79" cy="58" r="3" fill="#fff"/></g>
    <ellipse cx="31" cy="76" rx="8" ry="5" fill="#ff8f7a" opacity=".7"/><ellipse cx="89" cy="76" rx="8" ry="5" fill="#ff8f7a" opacity=".7"/>
    ${mieng}
  </svg>`;
}

export const STICKER = ['🐢', '🦊', '🐼', '🦁', '🐸', '🦉', '🐙', '🦋', '🌻', '🚀', '🎈', '🍉', '🐬', '🦄', '🌈', '🍓', '🐧', '🚂', '🪁', '🏆'];
