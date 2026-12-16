// 在 ImageGen 额度不足时，为 K1-WV 生成一套风格统一的临时插画（无文字）。
// 正式插画就绪后，用同名 PNG 覆盖 raw-images/generated/ 下的文件，再运行 npm run images 即可。
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.join('raw-images', 'generated');
await fs.mkdir(outDir, { recursive: true });

const grain = `
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" result="noise"/>
    <feColorMatrix in="noise" type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
  </filter>`;

const vignette = (w, h) => `
  <radialGradient id="vig" cx="50%" cy="45%" r="75%">
    <stop offset="55%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#1B1206" stop-opacity="0.35"/>
  </radialGradient>`;

const frame = (w, h, { sky, ground, glow, glowAt = [0.68, 0.3], motifs = '' }) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${sky[0]}"/>
      <stop offset="100%" stop-color="${sky[1]}"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${ground[0]}"/>
      <stop offset="100%" stop-color="${ground[1]}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${glow}" stop-opacity="0.95"/>
      <stop offset="45%" stop-color="${glow}" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="${glow}" stop-opacity="0"/>
    </radialGradient>
    ${vignette(w, h)}
    ${grain}
  </defs>

  <rect width="${w}" height="${h}" fill="url(#sky)"/>

  <circle cx="${w * glowAt[0]}" cy="${h * glowAt[1]}" r="${w * 0.36}" fill="url(#glow)"/>

  <path d="M0 ${h * 0.66} Q ${w * 0.25} ${h * 0.6} ${w * 0.52} ${h * 0.65} T ${w} ${h * 0.63} L ${w} ${h} L 0 ${h} Z"
        fill="url(#ground)" opacity="0.92"/>
  <path d="M0 ${h * 0.78} Q ${w * 0.35} ${h * 0.72} ${w * 0.7} ${h * 0.77} T ${w} ${h * 0.75} L ${w} ${h} L 0 ${h} Z"
        fill="${ground[1]}" opacity="0.85"/>

  ${motifs}

  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  <rect width="${w}" height="${h}" fill="#FFFFFF" filter="url(#grain)" opacity="0.25"/>
</svg>`;

// ---------------------------------------------------------------- motifs
const lanterns = (w, h, color = '#C0392B') => {
  const y = h * 0.2;
  const items = [];
  for (let i = 0; i < 5; i += 1) {
    const cx = w * (0.14 + i * 0.18);
    const r = w * 0.036;
    const dy = i % 2 === 0 ? 0 : h * 0.05;
    items.push(`
      <line x1="${cx}" y1="0" x2="${cx}" y2="${y + dy - r}" stroke="#7A4A22" stroke-width="${w * 0.0025}" opacity="0.5"/>
      <ellipse cx="${cx}" cy="${y + dy}" rx="${r}" ry="${r * 0.82}" fill="${color}"/>
      <ellipse cx="${cx}" cy="${y + dy}" rx="${r * 0.55}" ry="${r * 0.72}" fill="#FFD79A" opacity="0.55"/>
      <rect x="${cx - r * 0.28}" y="${y + dy - r * 0.95}" width="${r * 0.56}" height="${r * 0.16}" fill="#E8B45A"/>
      <rect x="${cx - r * 0.28}" y="${y + dy + r * 0.8}" width="${r * 0.56}" height="${r * 0.16}" fill="#E8B45A"/>
      <line x1="${cx}" y1="${y + dy + r * 0.96}" x2="${cx}" y2="${y + dy + r * 1.5}" stroke="#E8B45A" stroke-width="${w * 0.002}"/>
    `);
  }
  return items.join('');
};

const windowLight = (w, h) => {
  const x = w * 0.12;
  const y = h * 0.3;
  const ww = w * 0.2;
  const wh = h * 0.3;
  return `
    <rect x="${x}" y="${y}" width="${ww}" height="${wh}" rx="${w * 0.008}" fill="#FFD08A" opacity="0.92"/>
    <rect x="${x}" y="${y}" width="${ww}" height="${wh}" rx="${w * 0.008}" fill="none" stroke="#8A5A32" stroke-width="${w * 0.006}"/>
    <line x1="${x + ww / 2}" y1="${y}" x2="${x + ww / 2}" y2="${y + wh}" stroke="#8A5A32" stroke-width="${w * 0.004}"/>
    <line x1="${x}" y1="${y + wh / 2}" x2="${x + ww}" y2="${y + wh / 2}" stroke="#8A5A32" stroke-width="${w * 0.004}"/>
  `;
};

const couplets = (w, h) => {
  const doorW = w * 0.16;
  const doorH = h * 0.34;
  const x = w * 0.62;
  const y = h * 0.36;
  return `
    <rect x="${x - doorW * 0.9}" y="${y - h * 0.02}" width="${doorW * 0.2}" height="${doorH}" rx="${w * 0.004}" fill="#C0392B"/>
    <rect x="${x + doorW * 0.7}" y="${y - h * 0.02}" width="${doorW * 0.2}" height="${doorH}" rx="${w * 0.004}" fill="#C0392B"/>
    <rect x="${x - doorW * 0.5}" y="${y - h * 0.07}" width="${doorW * 1.5}" height="${doorH * 0.12}" rx="${w * 0.004}" fill="#C0392B"/>
    <rect x="${x}" y="${y}" width="${doorW}" height="${doorH}" rx="${w * 0.006}" fill="#7A4A22" opacity="0.9"/>
    <circle cx="${x + doorW / 2}" cy="${y + doorH * 0.55}" r="${w * 0.006}" fill="#E8B45A"/>
  `;
};

const snowman = (w, h) => {
  const cx = w * 0.72;
  const base = h * 0.82;
  const r1 = w * 0.055;
  return `
    <circle cx="${cx}" cy="${base}" r="${r1}" fill="#FBF6EE"/>
    <circle cx="${cx}" cy="${base - r1 * 1.5}" r="${r1 * 0.72}" fill="#FFFDF8"/>
    <circle cx="${cx}" cy="${base - r1 * 2.5}" r="${r1 * 0.5}" fill="#FFFDF8"/>
    <circle cx="${cx - r1 * 0.18}" cy="${base - r1 * 2.6}" r="${r1 * 0.07}" fill="#4A3B2A"/>
    <circle cx="${cx + r1 * 0.18}" cy="${base - r1 * 2.6}" r="${r1 * 0.07}" fill="#4A3B2A"/>
    <path d="M ${cx} ${base - r1 * 2.42} l ${r1 * 0.3} ${r1 * 0.1} l ${-r1 * 0.3} ${r1 * 0.1} Z" fill="#D9822B"/>
    <line x1="${cx - r1 * 0.9}" y1="${base - r1 * 1.9}" x2="${cx - r1 * 1.7}" y2="${base - r1 * 2.3}" stroke="#7A4A22" stroke-width="${w * 0.004}"/>
    <line x1="${cx + r1 * 0.9}" y1="${base - r1 * 1.9}" x2="${cx + r1 * 1.7}" y2="${base - r1 * 2.1}" stroke="#7A4A22" stroke-width="${w * 0.004}"/>
  `;
};

const cupBean = (w, h) => {
  const cx = w * 0.68;
  const cy = h * 0.7;
  const r = w * 0.05;
  return `
    <path d="M ${cx - r} ${cy - r * 0.4} L ${cx - r * 0.78} ${cy + r * 1.5} Q ${cx} ${cy + r * 1.9} ${cx + r * 0.78} ${cy + r * 1.5} L ${cx + r} ${cy - r * 0.4} Z" fill="#EFE6D8" opacity="0.95"/>
    <ellipse cx="${cx}" cy="${cy - r * 0.4}" rx="${r}" ry="${r * 0.24}" fill="#D9CDBB"/>
    <ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.8}" ry="${r * 0.16}" fill="#8A6B4A" opacity="0.5"/>
    <path d="M ${cx} ${cy - r * 0.55} L ${cx} ${cy - r * 1.7}" stroke="#6E8B4A" stroke-width="${w * 0.005}"/>
    <ellipse cx="${cx - r * 0.34}" cy="${cy - r * 1.65}" rx="${r * 0.38}" ry="${r * 0.2}" fill="#8FAE63" transform="rotate(-24 ${cx - r * 0.34} ${cy - r * 1.65})"/>
    <ellipse cx="${cx + r * 0.36}" cy="${cy - r * 1.8}" rx="${r * 0.38}" ry="${r * 0.2}" fill="#A3BE72" transform="rotate(22 ${cx + r * 0.36} ${cy - r * 1.8})"/>
  `;
};

const fair = (w, h) => {
  const y = h * 0.44;
  const items = [];
  for (let i = 0; i < 7; i += 1) {
    const x1 = w * (0.06 + i * 0.14);
    items.push(`<path d="M ${x1} ${y} L ${x1 + w * 0.07} ${y} L ${x1 + w * 0.035} ${y + h * 0.06} Z" fill="${i % 2 ? '#E0A03C' : '#C0392B'}" opacity="0.9"/>`);
  }
  return `
    <line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#7A4A22" stroke-width="${w * 0.003}" opacity="0.55"/>
    ${items.join('')}
    <circle cx="${w * 0.26}" cy="${h * 0.72}" r="${w * 0.055}" fill="none" stroke="#D9822B" stroke-width="${w * 0.008}" opacity="0.9"/>
    <line x1="${w * 0.26}" y1="${h * 0.775}" x2="${w * 0.26}" y2="${h * 0.86}" stroke="#8A5A32" stroke-width="${w * 0.006}"/>
  `;
};

const bowl = (w, h) => {
  const cx = w * 0.66;
  const cy = h * 0.72;
  const r = w * 0.09;
  return `
    <path d="M ${cx - r} ${cy} Q ${cx} ${cy + r * 1.5} ${cx + r} ${cy} Z" fill="#F3ECE1"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.2}" fill="#E2D6C6"/>
    <circle cx="${cx - r * 0.42}" cy="${cy - r * 0.12}" r="${r * 0.26}" fill="#FFFDF8"/>
    <circle cx="${cx}" cy="${cy - r * 0.22}" r="${r * 0.26}" fill="#FFFDF8"/>
    <circle cx="${cx + r * 0.42}" cy="${cy - r * 0.12}" r="${r * 0.26}" fill="#FFFDF8"/>
  `;
};

const doorframe = (w, h) => {
  const x = w * 0.58;
  const top = h * 0.18;
  const bottom = h * 0.9;
  const marks = [0.42, 0.62, 0.78].map(
    (t, i) => `<line x1="${x - w * 0.02}" y1="${top + (bottom - top) * t}" x2="${x + w * 0.1}" y2="${top + (bottom - top) * t}" stroke="#6B5334" stroke-width="${w * (0.003 + i * 0.0006)}" opacity="${0.45 + i * 0.18}"/>`
  );
  return `
    <rect x="${x}" y="${top}" width="${w * 0.012}" height="${bottom - top}" fill="#8A6B4A" opacity="0.85"/>
    ${marks.join('')}
  `;
};

const rabbitLamp = (w, h) => {
  const cx = w * 0.66;
  const cy = h * 0.68;
  const r = w * 0.062;
  return `
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.82}" fill="#FFF6E4" opacity="0.96"/>
    <ellipse cx="${cx - r * 0.42}" cy="${cy - r * 1.15}" rx="${r * 0.2}" ry="${r * 0.62}" fill="#FFF6E4" transform="rotate(-12 ${cx - r * 0.42} ${cy - r * 1.15})"/>
    <ellipse cx="${cx + r * 0.46}" cy="${cy - r * 1.02}" rx="${r * 0.2}" ry="${r * 0.62}" fill="#FFF6E4" transform="rotate(30 ${cx + r * 0.46} ${cy - r * 1.02})"/>
    <circle cx="${cx - r * 0.24}" cy="${cy - r * 0.1}" r="${r * 0.07}" fill="#C0392B"/>
    <circle cx="${cx + r * 0.24}" cy="${cy - r * 0.1}" r="${r * 0.07}" fill="#C0392B"/>
    <path d="M ${cx} ${cy + r * 0.12} l ${r * 0.12} ${r * 0.12} l ${-r * 0.24} 0 Z" fill="#D9822B"/>
    <circle cx="${cx}" cy="${cy + r * 0.2}" r="${r * 0.62}" fill="#FFD79A" opacity="0.55"/>
    <line x1="${cx}" y1="${cy - r * 1.7}" x2="${cx}" y2="${cy - r * 2.4}" stroke="#8A5A32" stroke-width="${w * 0.004}"/>
  `;
};

const branch = (w, h) => {
  const buds = [];
  for (let i = 0; i < 8; i += 1) {
    const t = 0.08 + i * 0.115;
    const x = w * t;
    const y = h * (0.42 + Math.sin(i * 1.1) * 0.06);
    buds.push(`<circle cx="${x}" cy="${y}" r="${w * 0.012}" fill="#B7CE93"/><circle cx="${x}" cy="${y}" r="${w * 0.006}" fill="#7E9C55"/>`);
  }
  return `
    <path d="M 0 ${h * 0.5} Q ${w * 0.35} ${h * 0.36} ${w * 0.62} ${h * 0.44} T ${w} ${h * 0.4}" fill="none" stroke="#6B5334" stroke-width="${w * 0.008}" opacity="0.8"/>
    <path d="M ${w * 0.3} ${h * 0.43} Q ${w * 0.36} ${h * 0.32} ${w * 0.44} ${h * 0.3}" fill="none" stroke="#6B5334" stroke-width="${w * 0.005}" opacity="0.6"/>
    ${buds.join('')}
  `;
};

const pathLanterns = (w, h) => `
  ${lanterns(w, h)}
  <path d="M ${w * 0.1} ${h} Q ${w * 0.4} ${h * 0.9} ${w * 0.55} ${h * 0.72} T ${w * 0.95} ${h * 0.6}" fill="none" stroke="#EFE6D8" stroke-width="${w * 0.05}" opacity="0.5"/>
  ${rabbitLamp(w, h)}
`;

const scenes = [
  {
    file: 'hero-home.png',
    w: 1792,
    h: 1024,
    opt: { sky: ['#22405E', '#54728C'], ground: ['#EFE6D8', '#DCCDB8'], glow: '#FFC46B', glowAt: [0.7, 0.32] },
    motifs: (w, h) => `${windowLight(w, h)}${couplets(w, h)}${snowman(w, h)}`
  },
  {
    file: 'chapter-1.png',
    w: 1536,
    h: 1024,
    opt: { sky: ['#7A2E22', '#C4703E'], ground: ['#F9ECDF', '#E8D3BD'], glow: '#FFD79A', glowAt: [0.3, 0.3] },
    motifs: (w, h) => `${couplets(w, h)}${lanterns(w, h, '#8F2B1E')}`
  },
  {
    file: 'chapter-2.png',
    w: 1536,
    h: 1024,
    opt: { sky: ['#22364F', '#5B84A8'], ground: ['#E8F1F8', '#CBDCE8'], glow: '#FFE1A8', glowAt: [0.72, 0.28] },
    motifs: (w, h) => `${lanterns(w, h, '#B03A2E')}${rabbitLamp(w, h)}`
  },
  { file: 'story-01.png', w: 1024, h: 768, opt: { sky: ['#5E2A1E', '#C4703E'], ground: ['#F9ECDF', '#E5D0B8'], glow: '#FFC46B', glowAt: [0.28, 0.3] }, motifs: (w, h) => `${couplets(w, h)}${windowLight(w, h)}` },
  { file: 'story-02.png', w: 1024, h: 768, opt: { sky: ['#8A2B1F', '#D9822B'], ground: ['#FBF0D7', '#E8D3A8'], glow: '#FFD79A', glowAt: [0.5, 0.28] }, motifs: (w, h) => `${lanterns(w, h, '#B03A2E')}` },
  { file: 'story-03.png', w: 1024, h: 768, opt: { sky: ['#6E8AA6', '#BFD3E0'], ground: ['#FBF6EE', '#E4EDF2'], glow: '#FFF6E4', glowAt: [0.68, 0.24] }, motifs: (w, h) => `${snowman(w, h)}` },
  { file: 'story-04.png', w: 1024, h: 768, opt: { sky: ['#4F6272', '#8FA3B0'], ground: ['#EFE6D8', '#D8CCBC'], glow: '#FFE1A8', glowAt: [0.72, 0.34] }, motifs: (w, h) => `${cupBean(w, h)}` },
  { file: 'story-05.png', w: 1024, h: 768, opt: { sky: ['#6B3A22', '#D9822B'], ground: ['#F9ECDF', '#E0C9A8'], glow: '#FFD79A', glowAt: [0.24, 0.26] }, motifs: (w, h) => `${fair(w, h)}` },
  { file: 'story-06.png', w: 1024, h: 768, opt: { sky: ['#7A4A4A', '#D9A0A8'], ground: ['#FBE9EC', '#EBD0D6'], glow: '#FFF1E0', glowAt: [0.5, 0.3] }, motifs: (w, h) => `${bowl(w, h)}` },
  { file: 'story-07.png', w: 1024, h: 768, opt: { sky: ['#B98A3E', '#E8C687'], ground: ['#FBF0D7', '#E5D3AE'], glow: '#FFF6E4', glowAt: [0.26, 0.26] }, motifs: (w, h) => `${doorframe(w, h)}` },
  { file: 'story-08.png', w: 1024, h: 768, opt: { sky: ['#4A3F63', '#8B74A8'], ground: ['#F1EAF7', '#DCD0E6'], glow: '#FFE1A8', glowAt: [0.62, 0.34] }, motifs: (w, h) => `${rabbitLamp(w, h)}` },
  { file: 'story-09.png', w: 1024, h: 768, opt: { sky: ['#4E6B57', '#A8C08C'], ground: ['#EDF2E8', '#D5E0C8'], glow: '#FFF6E4', glowAt: [0.34, 0.3] }, motifs: (w, h) => `${branch(w, h)}` },
  { file: 'story-10.png', w: 1024, h: 768, opt: { sky: ['#1E3350', '#4F7398'], ground: ['#E8F1F8', '#C9DCE8'], glow: '#FFD79A', glowAt: [0.5, 0.26] }, motifs: (w, h) => `${pathLanterns(w, h)}` }
];

for (const scene of scenes) {
  const svg = frame(scene.w, scene.h, {
    ...scene.opt,
    motifs: scene.motifs(scene.w, scene.h)
  });
  const out = path.join(outDir, scene.file);
  await sharp(Buffer.from(svg)).png().toFile(out);
  console.log(`  ${scene.file}  ${scene.w}×${scene.h}`);
}

console.log(`\n已生成 ${scenes.length} 张临时插画（无文字）。`);
