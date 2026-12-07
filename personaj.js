// Papa Karlo personaji — alohida fayl: almashtirilsa, hamma sahifada birdan o'zgaradi.
// (Hozirgi chizma — dizayn kanvasidagi vaqtinchalik variant; keyin yangisi chiziladi.)
window.PK_PERSONAJ = `
<svg viewBox="0 0 120 140" width="100%" height="100%" aria-hidden="true">
  <defs>
    <radialGradient id="pkSkin" cx="38%" cy="35%" r="75%">
      <stop offset="0" stop-color="#FFE6CC"/>
      <stop offset="0.55" stop-color="#F3C49B"/>
      <stop offset="1" stop-color="#D99A6E"/>
    </radialGradient>
    <radialGradient id="pkSkinSmall" cx="35%" cy="30%" r="70%">
      <stop offset="0" stop-color="#FFE3C6"/>
      <stop offset="1" stop-color="#D99A6E"/>
    </radialGradient>
    <linearGradient id="pkSuit" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3A4C7A"/>
      <stop offset="0.5" stop-color="#22305A"/>
      <stop offset="1" stop-color="#121A33"/>
    </linearGradient>
    <linearGradient id="pkSleeve" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#1A2648"/>
      <stop offset="0.6" stop-color="#34466F"/>
      <stop offset="1" stop-color="#2A3A64"/>
    </linearGradient>
    <radialGradient id="pkBeard" cx="40%" cy="25%" r="80%">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="0.6" stop-color="#E4E7EC"/>
      <stop offset="1" stop-color="#AEB4BE"/>
    </radialGradient>
    <linearGradient id="pkHair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#EEF0F3"/>
      <stop offset="1" stop-color="#A9AFB9"/>
    </linearGradient>
    <linearGradient id="pkTie" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFD27A"/>
      <stop offset="1" stop-color="#C47C1C"/>
    </linearGradient>
    <linearGradient id="pkShirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#D9DEE6"/>
    </linearGradient>
    <radialGradient id="pkNose" cx="35%" cy="30%" r="70%">
      <stop offset="0" stop-color="#FFD9BC"/>
      <stop offset="1" stop-color="#D88B63"/>
    </radialGradient>
    <radialGradient id="pkCap" cx="40%" cy="30%" r="80%">
      <stop offset="0" stop-color="#4A4F5C"/>
      <stop offset="0.5" stop-color="#22252D"/>
      <stop offset="1" stop-color="#0D0F14"/>
    </radialGradient>
    <linearGradient id="pkCapL" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#34363E"/>
      <stop offset="1" stop-color="#15171C"/>
    </linearGradient>
    <linearGradient id="pkCapR" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1E2026"/>
      <stop offset="1" stop-color="#0C0D11"/>
    </linearGradient>
    <filter id="pkShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.28"/>
    </filter>
    <filter id="pkSoft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2"/>
    </filter>
  </defs>
  <g filter="url(#pkShadow)">
    <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.5;0 0" dur="4s" repeatCount="indefinite"/>

    <path d="M14 140C14 109 31 95 60 95C89 95 106 109 106 140Z" fill="url(#pkSuit)"/>
    <path d="M47 96 60 123 73 96Z" fill="url(#pkShirt)"/>
    <path d="M47 96 55 119 41 104Z" fill="#2E3E68"/>
    <path d="M73 96 65 119 79 104Z" fill="#1B2647"/>
    <path d="M50 98.5 60 103 50 107.5Q48 103 50 98.5Z M70 98.5 60 103 70 107.5Q72 103 70 98.5Z" fill="url(#pkTie)"/>
    <circle cx="60" cy="103" r="2.8" fill="#D8922F"/>
    <rect x="53.5" y="83" width="13" height="14" rx="4" fill="url(#pkSkinSmall)"/>

    <path d="M24 124C34 128 50 124 66 113" fill="none" stroke="url(#pkSleeve)" stroke-width="12" stroke-linecap="round"/>
    <path d="M30 122C38 124 46 122 54 118" fill="none" stroke="#5A6C9C" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
    <path d="M97 127C84 129 62 121 43 106" fill="none" stroke="url(#pkSleeve)" stroke-width="12" stroke-linecap="round"/>
    <path d="M90 125C78 125 64 119 52 111" fill="none" stroke="#5A6C9C" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
    <g transform="rotate(-28 73 110)">
      <ellipse cx="73" cy="110" rx="9" ry="6.8" fill="url(#pkSkinSmall)"/>
      <path d="M77 105.5Q83 106 84 108.5M78 108.5Q84.5 109 85 111.5M77 111.5Q83 112.5 83 114.5" fill="none" stroke="#E0A67C" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="70" cy="107.5" rx="3" ry="1.6" fill="#FFFFFF" opacity="0.45"/>
    </g>
    <g transform="rotate(32 37 104)">
      <ellipse cx="37" cy="104" rx="8.5" ry="6.5" fill="url(#pkSkinSmall)"/>
      <path d="M32 99.5Q26.5 100 25.5 102.5M31 102.5Q25 103 24.5 105.5M32 105.5Q26.5 106.5 26.5 108.5" fill="none" stroke="#E0A67C" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="39.5" cy="101.5" rx="3" ry="1.5" fill="#FFFFFF" opacity="0.45"/>
    </g>

    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 2.6;0 2.6;0 0" keyTimes="0;0.5;0.62;0.8;1" dur="5s" repeatCount="indefinite"/>
      <circle cx="35.5" cy="64" r="6" fill="url(#pkSkinSmall)"/>
      <circle cx="84.5" cy="64" r="6" fill="url(#pkSkinSmall)"/>
      <ellipse cx="60" cy="61" rx="24.5" ry="27.5" fill="url(#pkSkin)"/>
      <path d="M35.5 49C32 60 34 71 40 77L43.5 58C42.5 51 40 48 35.5 49Z M84.5 49C88 60 86 71 80 77L76.5 58C77.5 51 80 48 84.5 49Z" fill="url(#pkHair)"/>
      <path d="M37 68C39 92 51 102 60 102C69 102 81 92 83 68C77 80 69 84 60 84C51 84 43 80 37 68Z" fill="url(#pkBeard)"/>
      <path d="M49 79C53 73.5 58 74.5 60 77.5C62 74.5 67 73.5 71 79C66 82 62 81.5 60 80.2C58 81.5 54 82 49 79Z" fill="url(#pkHair)"/>
      <path d="M55 85.5Q60 89.5 65 85.5" fill="none" stroke="#8A4B3A" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="60" cy="70" rx="4" ry="4.6" fill="url(#pkNose)"/>
      <ellipse cx="58.8" cy="68.6" rx="1.2" ry="0.9" fill="#FFFFFF" opacity="0.7"/>
      <circle cx="44" cy="73" r="4.5" fill="#F28B82" opacity="0.5" filter="url(#pkSoft)"/>
      <circle cx="76" cy="73" r="4.5" fill="#F28B82" opacity="0.5" filter="url(#pkSoft)"/>
      <ellipse cx="51" cy="62" rx="2.8" ry="2.8" fill="#1B1F2A">
        <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.9;0.93;0.96;1" dur="4s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="69" cy="62" rx="2.8" ry="2.8" fill="#1B1F2A">
        <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.9;0.93;0.96;1" dur="4s" repeatCount="indefinite"/>
      </ellipse>
      <circle cx="52" cy="61" r="0.9" fill="#FFFFFF"/>
      <circle cx="70" cy="61" r="0.9" fill="#FFFFFF"/>
      <circle cx="51" cy="62" r="7.6" fill="#FFFFFF" fill-opacity="0.12" stroke="#2A2F3A" stroke-width="1.9"/>
      <circle cx="69" cy="62" r="7.6" fill="#FFFFFF" fill-opacity="0.12" stroke="#2A2F3A" stroke-width="1.9"/>
      <path d="M46.5 58.5Q48.5 56 51.5 55.6 M64.5 58.5Q66.5 56 69.5 55.6" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
      <path d="M58.5 61.5Q60 60 61.5 61.5" fill="none" stroke="#2A2F3A" stroke-width="1.9"/>
      <path d="M44 52Q51 47.5 57 51.5 M63 51.5Q69 47.5 76 52" fill="none" stroke="#B8BDC4" stroke-width="3.2" stroke-linecap="round"/>

      <path d="M35 33 60 35.5 60 49.5 36 46.5Z" fill="url(#pkCapL)"/>
      <path d="M60 35.5 85 33 84 46.5 60 49.5Z" fill="url(#pkCapR)"/>
      <path d="M60 19.5 35 33 60 35.5Z" fill="#3A3D46"/>
      <path d="M60 19.5 85 33 60 35.5Z" fill="#23252C"/>
      <path d="M60 19.5 60 35.5" stroke="#4D515C" stroke-width="0.8"/>
      <path d="M60 35.5 60 49.5" stroke="#3C3F48" stroke-width="0.9"/>
      <path d="M36 42.6 60 45.4 84 42.6" fill="none" stroke="#ECE8F2" stroke-width="0.9"/>
      <path d="M36 44.2 60 47 84 44.2" fill="none" stroke="#ECE8F2" stroke-width="1.3" stroke-dasharray="2.6 1.2"/>
      <path d="M36.2 45.8 60 48.6 83.8 45.8" fill="none" stroke="#ECE8F2" stroke-width="0.9"/>
      <path d="M39.5 37.2C39.5 34.2 44 33.6 46.5 35.4C49.8 37.6 54 39.8 57.5 41.8C53 41.4 48 40.2 44 40C41.2 39.9 39.5 38.8 39.5 37.2Z" fill="#ECE8F2"/>
      <circle cx="42.2" cy="37.1" r="1.6" fill="none" stroke="#1A1C22" stroke-width="0.6"/>
      <circle cx="42.2" cy="37.1" r="0.55" fill="#1A1C22"/>
      <path d="M44.6 36.4C48 37.6 51.5 39.4 54.5 40.8" fill="none" stroke="#1A1C22" stroke-width="0.45"/>
      <path d="M63.5 40.4C63.2 38.3 65.4 37 67.6 37.4C71.6 36.7 76.6 35.3 81.2 34.3C78.2 37 73.4 39.6 69.2 41.2C66.4 42.3 63.8 42 63.5 40.4Z" fill="#ECE8F2"/>
      <circle cx="66.2" cy="39.7" r="1.6" fill="none" stroke="#1A1C22" stroke-width="0.6"/>
      <circle cx="66.2" cy="39.7" r="0.55" fill="#1A1C22"/>
      <path d="M68.6 38.6C72 37.8 75.5 36.6 78.6 35.4" fill="none" stroke="#1A1C22" stroke-width="0.45"/>
      <path d="M41 31.2Q48.5 26.8 56.5 23.8 M63.5 23.8Q71.5 26.8 79 31.2" fill="none" stroke="#ECE8F2" stroke-width="0.9" stroke-linecap="round"/>
      <circle cx="50" cy="38.6" r="0.5" fill="#ECE8F2"/>
      <circle cx="53" cy="36.6" r="0.5" fill="#ECE8F2"/>
      <circle cx="71" cy="41.6" r="0.5" fill="#ECE8F2"/>
      <circle cx="74" cy="40.4" r="0.5" fill="#ECE8F2"/>
      <ellipse cx="47" cy="28.5" rx="5" ry="1.8" fill="#FFFFFF" opacity="0.16" filter="url(#pkSoft)"/>
    </g>
  </g>
</svg>
`;
