// Original specimen compositions for concept mockups.
// They evoke each style's visual language; none reproduces an existing work.
// Every specimen is a square 1000×1000 SVG drawn with "slice", so key content
// stays inside the centre (x 170–830, y 150–850) and survives any card crop.

const SPEC = {};

SPEC.swiss = ({ grid = false } = {}) => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <rect width="1000" height="1000" fill="#f1efe9"/>
  <circle cx="705" cy="320" r="290" fill="#e3251b"/>
  <rect x="170" y="600" width="660" height="9" fill="#111"/>
  <rect x="170" y="180" width="9" height="150" fill="#111"/>
  <g font-family="Archivo" fill="#111">
    <text x="196" y="205" font-size="31" font-weight="500">Gestaltung</text>
    <text x="196" y="243" font-size="31" font-weight="500">System</text>
    <text x="196" y="281" font-size="31" font-weight="500">Ordnung</text>
    <text x="166" y="800" font-size="206" font-weight="900" letter-spacing="-12">raster</text>
    <text x="196" y="532" font-size="27" font-weight="500">Form follows</text>
    <text x="196" y="566" font-size="27" font-weight="500">the grid.</text>
    ${[1,2,3,4,5,6].map((n,i)=>`<text x="${176+i*110}" y="${grid?160:-50}" font-size="22" font-weight="500" fill="#111" opacity=".6">${String(n).padStart(2,'0')}</text>`).join('')}
  </g>
  ${grid ? `<g stroke="#111" stroke-width="2" stroke-dasharray="7 7" opacity=".35">
    ${[0,1,2,3,4,5,6].map(i=>`<line x1="${170+i*110}" y1="120" x2="${170+i*110}" y2="900"/>`).join('')}
    ${[180,600,800].map(y=>`<line x1="120" y1="${y}" x2="880" y2="${y}"/>`).join('')}
  </g>` : ''}
</svg>`;

SPEC.memphis = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <defs>
    <pattern id="hatch" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="26" height="26" fill="#fff"/><rect width="11" height="26" fill="#111"/>
    </pattern>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="8" r="5" fill="#111"/>
    </pattern>
  </defs>
  <rect width="1000" height="1000" fill="#f6f1e4"/>
  <rect x="150" y="120" width="330" height="420" fill="url(#hatch)"/>
  <circle cx="660" cy="300" r="170" fill="#ffcf2e"/>
  <rect x="560" y="470" width="300" height="250" fill="url(#dots)"/>
  <polygon points="250,860 470,520 600,860" fill="#ff5fae"/>
  <path d="M170 640 q 45 -60 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0" fill="none" stroke="#19b7a7" stroke-width="22" stroke-linecap="round"/>
  <polyline points="560,830 610,780 660,830 710,780 760,830 810,780" fill="none" stroke="#2f6bff" stroke-width="20" stroke-linejoin="round"/>
  <path d="M700 520 a 110 110 0 0 1 220 0 z" fill="#2f6bff"/>
  <g>
    ${Array.from({length:60},(_,i)=>{const r=(i*97)%1000,x=170+((i*137)%660),y=150+((i*211)%700);const c=['#ff5fae','#19b7a7','#2f6bff','#ffcf2e','#111'][i%5];return `<rect x="${x}" y="${y}" width="${10+(r%14)}" height="${6+(r%9)}" fill="${c}" transform="rotate(${(i*37)%180} ${x} ${y})" opacity=".9"/>`}).join('')}
  </g>
</svg>`;

SPEC.corpmem = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <rect width="1000" height="1000" fill="#ece6ff"/>
  <g transform="translate(-70 0)">
  <circle cx="720" cy="300" r="190" fill="#ffd36e"/>
  <!-- plant -->
  <rect x="215" y="700" width="120" height="130" rx="18" fill="#ff8a65"/>
  <path d="M275 700 C 200 600, 170 520, 230 470 C 260 560, 270 620, 275 700 Z" fill="#2ec27e"/>
  <path d="M275 700 C 330 590, 390 540, 410 470 C 330 500, 290 600, 275 700 Z" fill="#1fa86a"/>
  <!-- laptop -->
  <rect x="520" y="640" width="300" height="190" rx="14" fill="#2b2d42"/>
  <rect x="490" y="820" width="360" height="26" rx="13" fill="#3d405b"/>
  <!-- figure: tiny head, huge limbs -->
  <path d="M470 820 C 455 700, 450 610, 470 560 L 520 560 C 525 640, 520 720, 515 820 Z" fill="#2f6bff"/>
  <path d="M520 820 C 535 720, 560 640, 545 560 L 590 560 C 610 650, 590 740, 570 820 Z" fill="#2557d6"/>
  <path d="M430 580 C 420 470, 470 380, 540 380 C 620 380, 650 470, 630 580 Z" fill="#7b5cff"/>
  <path d="M610 430 C 700 420, 760 360, 790 300" stroke="#7b5cff" stroke-width="58" fill="none" stroke-linecap="round"/>
  <ellipse cx="800" cy="285" rx="52" ry="40" fill="#5b3fd9"/>
  <path d="M450 440 C 380 500, 360 560, 400 620" stroke="#7b5cff" stroke-width="58" fill="none" stroke-linecap="round"/>
  <circle cx="540" cy="345" r="30" fill="#5b3fd9"/>
  <path d="M512 330 q 28 -40 58 0" fill="#111"/>
  <!-- speech bubble -->
  <rect x="210" y="210" width="230" height="130" rx="65" fill="#fff"/>
  <circle cx="275" cy="275" r="12" fill="#7b5cff"/><circle cx="325" cy="275" r="12" fill="#7b5cff"/><circle cx="375" cy="275" r="12" fill="#7b5cff"/>
  </g>
</svg>`;

SPEC.aero = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a9be6"/><stop offset=".55" stop-color="#8fd8fb"/><stop offset="1" stop-color="#e9f9ff"/></linearGradient>
    <radialGradient id="sun" cx=".72" cy=".2" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".4" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9df26b"/><stop offset=".5" stop-color="#43c33b"/><stop offset="1" stop-color="#16872c"/></linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd3ff"/><stop offset="1" stop-color="#0a6fc2"/></linearGradient>
    <radialGradient id="bub" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#e9fbff" stop-opacity=".35"/><stop offset=".85" stop-color="#bff0ff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".75"/></radialGradient>
    <radialGradient id="orb" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#c9fbff"/><stop offset=".45" stop-color="#33c7f0"/><stop offset="1" stop-color="#0058a8"/></radialGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8ff7a"/><stop offset="1" stop-color="#2ea83a"/></linearGradient>
  </defs>
  <rect width="1000" height="1000" fill="url(#sky)"/>
  <rect width="1000" height="1000" fill="url(#sun)"/>
  <ellipse cx="300" cy="860" rx="620" ry="250" fill="url(#hill)"/>
  <ellipse cx="300" cy="700" rx="420" ry="70" fill="url(#gloss)" opacity=".5"/>
  <rect x="0" y="830" width="1000" height="170" fill="url(#water)" opacity=".9"/>
  <rect x="0" y="830" width="1000" height="14" fill="#fff" opacity=".6"/>
  <path d="M720 760 C 640 660, 660 560, 760 520 C 800 600, 790 700, 720 760 Z" fill="url(#leaf)"/>
  <path d="M760 770 C 850 690, 920 690, 960 610 C 870 610, 800 660, 760 770 Z" fill="url(#leaf)"/>
  <circle cx="560" cy="430" r="150" fill="url(#orb)"/>
  <ellipse cx="535" cy="350" rx="95" ry="52" fill="url(#gloss)"/>
  ${[[300,300,70],[230,470,38],[420,220,30],[760,330,56],[690,180,26],[850,470,34],[360,590,24]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#bub)" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><ellipse cx="${x-r*.35}" cy="${y-r*.42}" rx="${r*.32}" ry="${r*.18}" fill="#fff" opacity=".9"/>`).join('')}
</svg>`;

SPEC.y2k = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <defs>
    <radialGradient id="ybg" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".55" stop-color="#b9c9e6"/><stop offset="1" stop-color="#6c84b8"/></radialGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".38" stop-color="#c7d2e8"/><stop offset=".5" stop-color="#4a5878"/><stop offset=".53" stop-color="#eef3fb"/><stop offset=".78" stop-color="#93a6cc"/><stop offset="1" stop-color="#ffffff"/>
    </linearGradient>
    <linearGradient id="pill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ff0ff"/><stop offset=".5" stop-color="#1fb7ff"/><stop offset="1" stop-color="#0a64d8"/></linearGradient>
  </defs>
  <rect width="1000" height="1000" fill="url(#ybg)"/>
  <g stroke="#ffffff" stroke-opacity=".55" stroke-width="2">
    ${Array.from({length:13},(_,i)=>`<line x1="${500+(i-6)*40}" y1="620" x2="${500+(i-6)*170}" y2="1000"/>`).join('')}
    ${[640,670,712,770,850,950].map(y=>`<line x1="0" y1="${y}" x2="1000" y2="${y}"/>`).join('')}
  </g>
  <text x="500" y="520" text-anchor="middle" font-family="Michroma" font-size="250" fill="url(#chrome)" stroke="#3d4b6b" stroke-width="3" letter-spacing="-6">Y2K</text>
  <rect x="360" y="610" width="280" height="84" rx="42" fill="url(#pill)" stroke="#0a4fb0" stroke-width="3"/>
  <rect x="380" y="618" width="240" height="30" rx="15" fill="#fff" opacity=".55"/>
  <text x="500" y="666" text-anchor="middle" font-family="Michroma" font-size="30" fill="#fff">ENTER</text>
  ${[[230,230,46],[780,250,64],[820,700,40],[200,700,34],[640,160,26]].map(([x,y,s])=>`<path d="M${x} ${y-s} Q ${x} ${y} ${x+s} ${y} Q ${x} ${y} ${x} ${y+s} Q ${x} ${y} ${x-s} ${y} Q ${x} ${y} ${x} ${y-s} Z" fill="#fff"/>`).join('')}
</svg>`;

SPEC.grunge = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <defs>
    <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .09  0 0 0 0 .08  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .12 0"/></filter>
    <filter id="dis"><feTurbulence type="turbulence" baseFrequency=".02" numOctaves="2" seed="2"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>
  </defs>
  <rect width="1000" height="1000" fill="#1a1816"/>
  <rect x="140" y="150" width="520" height="700" fill="#ece6d6" transform="rotate(-3 400 500)"/>
  <g filter="url(#dis)">
    <text x="150" y="470" font-family="Anton" font-size="330" fill="#1a1816" transform="rotate(-6 400 400)" letter-spacing="-8">NOI</text>
    <text x="560" y="620" font-family="Anton" font-size="330" fill="#ece6d6" transform="rotate(4 700 500)" letter-spacing="-8">SE</text>
  </g>
  <text x="190" y="560" font-family="Special Elite" font-size="44" fill="#1a1816" transform="rotate(-3 400 500)">it's all wrong</text>
  <text x="220" y="610" font-family="Special Elite" font-size="44" fill="#1a1816" transform="rotate(-3 400 500)">on purpose.</text>
  <rect x="520" y="690" width="360" height="56" fill="#d7262e" transform="rotate(-8 700 718)" opacity=".92"/>
  <text x="200" y="800" font-family="Special Elite" font-size="30" fill="#1a1816" transform="rotate(-3 400 500)" text-decoration="line-through">read me / don't read me</text>
  <line x1="120" y1="300" x2="900" y2="250" stroke="#ece6d6" stroke-width="3"/>
  <line x1="160" y1="880" x2="860" y2="820" stroke="#ece6d6" stroke-width="2"/>
  <rect width="1000" height="1000" filter="url(#grain)"/>
</svg>`;

SPEC.blackletter = () => `
<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <rect width="1000" height="1000" fill="#0f0f0f"/>
  <text x="500" y="640" text-anchor="middle" font-family="UnifrakturMaguntia" font-size="420" fill="#f2f2f2">Ff</text>
  <text x="500" y="800" text-anchor="middle" font-family="UnifrakturMaguntia" font-size="70" fill="#9a9a9a">Textura · Fraktur</text>
</svg>`;

// Remake: Swiss rules applied to a fictional esports match-day graphic.
SPEC.remake = () => `
<svg viewBox="0 0 952 700" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
  <rect width="952" height="700" fill="#f1efe9"/>
  <circle cx="770" cy="170" r="250" fill="#e3251b"/>
  <g font-family="Archivo" fill="#111">
    <text x="56" y="104" font-size="26" font-weight="700" letter-spacing="1">QUARTERFINAL</text>
    <text x="56" y="138" font-size="26" font-weight="500">Best of 3 · Prague</text>
    <text x="40" y="430" font-size="250" font-weight="900" letter-spacing="-16">20:00</text>
    <rect x="56" y="470" width="840" height="8"/>
    <text x="56" y="560" font-size="64" font-weight="800" letter-spacing="-3">nova</text>
    <text x="56" y="616" font-size="30" font-weight="500">Home</text>
    <text x="330" y="560" font-size="64" font-weight="500" letter-spacing="-2">vs</text>
    <text x="470" y="560" font-size="64" font-weight="800" letter-spacing="-3">atlas</text>
    <text x="470" y="616" font-size="30" font-weight="500">Away</text>
    <text x="760" y="560" font-size="30" font-weight="700">Match day</text>
    <text x="760" y="596" font-size="30" font-weight="500">CET</text>
  </g>
  <g fill="#fff" font-family="Archivo" font-weight="700" font-size="24"><text x="700" y="130">LIVE</text><text x="700" y="160">ON STREAM</text></g>
</svg>`;

function mountSpecimens(root = document) {
  root.querySelectorAll('[data-spec]').forEach(el => {
    const [name, opt] = el.dataset.spec.split(':');
    el.innerHTML = SPEC[name]({ grid: opt === 'grid' });
  });
}

// Chilldesign brand mark (from chilldesign.net/favicon.svg), as inline SVG.
const MARK_PATH = "M32.73,68.02c-.38-4.26-1.5-8.37-3.33-12.23-1.78-3.75-4.17-7.14-7.11-10.09-5.98-5.99-13.9-9.71-22.3-10.48v-2.41c8.43-.73,16.39-4.44,22.4-10.44,6.01-6,9.73-13.94,10.48-22.37h2.41c.38,4.26,1.5,8.38,3.33,12.23,1.78,3.75,4.17,7.14,7.11,10.09,5.98,5.99,13.9,9.71,22.3,10.48v2.41c-8.43.73-16.39,4.44-22.4,10.44-6.01,6-9.73,13.94-10.49,22.37h-2.41Z";
const mark = (size, color = 'currentColor') => `<svg viewBox="0 0 68.03 68.02" width="${size}" height="${size}" style="display:inline-block;vertical-align:-0.12em"><path fill="${color}" d="${MARK_PATH}"/></svg>`;
function mountMarks(root = document) { root.querySelectorAll('[data-mark]').forEach(el => { el.innerHTML = mark(el.dataset.mark, el.dataset.color); }); }
