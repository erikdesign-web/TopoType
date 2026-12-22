const GLYPHS = [
  { char: 'a', role: 'El Teide' },
  { char: 's', role: 'Ordesa y Monte Perdido' },
  { char: 'd', role: 'Sierra Nevada' },
  { char: 'f', role: 'Guadarrama' },
  { char: 'g', role: 'Monteagudo' },
  { char: 'z', role: 'Cresta 01' },
  { char: 'x', role: 'Cresta 02' },
  { char: 'c', role: 'Cresta 03' },
  { char: 'v', role: 'Cresta 04' },
  { char: 'b', role: 'Cresta 05' },
  { char: 'Q', role: 'Recto Q' },
  { char: 'W', role: 'Recto W' },
  { char: 'E', role: 'Recto E' },
  { char: 'R', role: 'Recto R' },
  { char: 'T', role: 'Recto T' },
  { char: 'A', role: 'Enlace A' },
  { char: 'S', role: 'Enlace S' },
  { char: 'D', role: 'Enlace D' },
  { char: 'F', role: 'Enlace F' },
  { char: 'G', role: 'Enlace G' }
];

const PALETTES = [
  { key: 'light-dark', label: 'Amarillo y verde' },
  { key: 'green', label: 'Verde claro' },
  { key: 'blue', label: 'Azul' },
  { key: 'brown', label: 'Marrón' }
];

const state = { gros: 24, alti: 45, rota: 0, hoverReactive: true, cursorAxis: true, paletteIdx: 0 };

const root = document.documentElement;
const glyphGrid = document.getElementById('glyphGrid');
const heroDisplay = document.getElementById('heroDisplay');
const testerInput = document.getElementById('testerInput');
const testerStage = document.getElementById('testerStage');
const brandGlyph = document.getElementById('brandGlyph');

// Cycling brand glyph: GROS 100, ALTI 0, ROTA 0
const brandChars = ['a', 's', 'd', 'f', 'g'];
let brandIdx = 0;
setInterval(() => {
  brandIdx = (brandIdx + 1) % brandChars.length;
  brandGlyph.textContent = brandChars[brandIdx];
  brandGlyph.style.fontVariationSettings = '"GROS" 100, "ALTI" 0, "ROTA" 0';
}, 1400);

// Cycle through the available palettes
const paletteToggle = document.getElementById('paletteToggle');
paletteToggle.addEventListener('click', () => {
  state.paletteIdx = (state.paletteIdx + 1) % PALETTES.length;
  const p = PALETTES[state.paletteIdx];
  root.dataset.palette = p.key;
  paletteToggle.setAttribute('aria-label', `Cambiar paleta de colores. Paleta actual: ${p.label}`);
});

const topbarMenu = document.querySelector('.topbar__menu');
document.querySelectorAll('.topbar__nav a').forEach(link => {
  link.addEventListener('click', () => {
    topbarMenu.open = false;
  });
});

function applyAxes(gros = state.gros, alti = state.alti, rota = state.rota) {
  root.style.setProperty('--gros', gros);
  root.style.setProperty('--alti', alti);
  root.style.setProperty('--rota', rota);
  document.getElementById('outGros').textContent = Math.round(gros);
  document.getElementById('outAlti').textContent = Math.round(alti);
  document.getElementById('outRota').textContent = Number(rota).toFixed(2);
}

function renderGlyphs() {
  glyphGrid.innerHTML = '';
  GLYPHS.forEach((g, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'glyph-card';
    const num = String(idx + 1).padStart(2, '0');
    card.innerHTML = `
      <span class="glyph-card__char">${g.char}</span>
      <span class="glyph-card__meta"><span>${num}</span><span>${g.char}</span></span>
      <span class="glyph-card__role">${g.role}</span>
    `;
    card.addEventListener('pointerenter', () => {
      if (!state.hoverReactive) return;
      const charEl = card.querySelector('.glyph-card__char');
      charEl.style.fontVariationSettings = '"GROS" 96, "ALTI" 90, "ROTA" 0';
    });
    card.addEventListener('pointerleave', () => {
      const charEl = card.querySelector('.glyph-card__char');
      charEl.style.fontVariationSettings = '';
    });
    card.addEventListener('click', () => {
      testerInput.value = `${g.char}${g.char}${g.char}`;
      testerStage.textContent = testerInput.value;
      testerStage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    glyphGrid.appendChild(card);
  });
}

// Hero controls
const heroGros = document.getElementById('heroGros');
const heroAlti = document.getElementById('heroAlti');
function syncHero() {
  const g = Number(heroGros.value);
  const a = Number(heroAlti.value);
  document.getElementById('valGros').textContent = g;
  document.getElementById('valAlti').textContent = a;
  heroDisplay.style.fontVariationSettings = `"GROS" ${g}, "ALTI" ${a}, "ROTA" 0`;
}
[heroGros, heroAlti].forEach(el => el.addEventListener('input', syncHero));

heroDisplay.querySelectorAll('.vf-char').forEach((el) => {
  el.addEventListener('pointerenter', () => {
    if (!state.hoverReactive) return;
    el.style.fontVariationSettings = '"GROS" 98, "ALTI" 95, "ROTA" 0';
  });
  el.addEventListener('pointerleave', () => {
    el.style.fontVariationSettings = '';
  });
});

const ringShapes = [
  { gros: 80, alti: 50 },
  { gros: 35, alti: 82 },
  { gros: 96, alti: 24 }
];

document.querySelectorAll('.ring-cell').forEach((cell, index) => {
  cell.addEventListener('pointerenter', () => {
    if (!state.hoverReactive) return;
    cell.style.fontVariationSettings = '"GROS" 98, "ALTI" 95, "ROTA" var(--r, 0)';
  });
  cell.addEventListener('pointerleave', () => {
    cell.style.fontVariationSettings = '';
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let shapeIndex = 0;
    const advanceShape = () => {
      shapeIndex = (shapeIndex + 1) % ringShapes.length;
      cell.style.setProperty('--ring-gros', ringShapes[shapeIndex].gros);
      cell.style.setProperty('--ring-alti', ringShapes[shapeIndex].alti);
    };
    window.setTimeout(() => {
      advanceShape();
      window.setInterval(advanceShape, 3000);
    }, 3000 + index * 500);
  }
});

const hoverToggle = document.getElementById('hoverToggle');
hoverToggle.addEventListener('click', () => {
  state.hoverReactive = !state.hoverReactive;
  hoverToggle.textContent = `Hover: ${state.hoverReactive ? 'ON' : 'OFF'}`;
});

// Global sliders
const gSlider = document.getElementById('globalGros');
const aSlider = document.getElementById('globalAlti');
const rSlider = document.getElementById('globalRota');
[gSlider, aSlider, rSlider].forEach(el => {
  el.addEventListener('input', () => {
    state.gros = Number(gSlider.value);
    state.alti = Number(aSlider.value);
    state.rota = Number(rSlider.value);
    applyAxes();
  });
});
document.getElementById('resetAxes').addEventListener('click', () => {
  state.gros = 1; state.alti = 0; state.rota = 0;
  gSlider.value = 1; aSlider.value = 0; rSlider.value = 0;
  applyAxes();
});

function updateTextureAxes() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  root.style.setProperty('--texture-gros', (32 + progress * 44).toFixed(1));
  root.style.setProperty('--texture-alti', (70 - progress * 40).toFixed(1));
}
window.addEventListener('scroll', updateTextureAxes, { passive: true });

// Tester input & presets
testerInput.addEventListener('input', () => {
  testerStage.textContent = testerInput.value || 'QWERTASDFG';
});
document.querySelectorAll('#presetsBar .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    testerInput.value = btn.dataset.text;
    testerStage.textContent = btn.dataset.text;
    state.gros = Number(btn.dataset.gros);
    state.alti = Number(btn.dataset.alti);
    state.rota = Number(btn.dataset.rota);
    gSlider.value = state.gros; aSlider.value = state.alti; rSlider.value = state.rota;
    applyAxes();
  });
});

const testerSize = document.getElementById('testerSize');
testerSize.addEventListener('input', () => {
  testerStage.style.fontSize = `${testerSize.value}px`;
  document.getElementById('outSize').textContent = `${testerSize.value}px`;
});

const cursorAxis = document.getElementById('cursorAxis');
cursorAxis.addEventListener('change', () => { state.cursorAxis = cursorAxis.checked; });

testerStage.addEventListener('pointermove', (e) => {
  if (!state.cursorAxis) return;
  const rect = testerStage.getBoundingClientRect();
  const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
  const g = 1 + nx * 99;
  const a = (1 - ny) * 100;
  testerStage.style.fontVariationSettings = `"GROS" ${g.toFixed(1)}, "ALTI" ${a.toFixed(1)}, "ROTA" 0`;
});

// Mask controls (GROS, ALTI and glyph selector working directly on .poster-cut__clip)
const maskGros = document.getElementById('maskGros');
const maskAlti = document.getElementById('maskAlti');
function syncMasks() {
  const g = Number(maskGros.value);
  const a = Number(maskAlti.value);
  document.getElementById('outMaskGros').textContent = g;
  document.getElementById('outMaskAlti').textContent = a;
  document.querySelectorAll('.mask-card').forEach(card => {
    card.style.setProperty('--mask-gros', g);
    card.style.setProperty('--mask-alti', a);
    const clip = card.querySelector('.poster-cut__clip');
    if (clip) {
      clip.style.fontVariationSettings = `"GROS" ${g}, "ALTI" ${a}, "ROTA" 0`;
    }
  });
}
[maskGros, maskAlti].forEach(el => el.addEventListener('input', syncMasks));

document.querySelectorAll('.poster-cut__canvas').forEach(canvas => {
  canvas.addEventListener('pointermove', event => {
    if (!state.hoverReactive) return;
    const bounds = canvas.getBoundingClientRect();
    const horizontal = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const vertical = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    maskGros.value = String(Math.round(1 + horizontal * 99));
    maskAlti.value = String(Math.round((1 - vertical) * 100));
    syncMasks();
  });
});

document.querySelectorAll('.mask-card').forEach((card) => {
  const select = card.querySelector('.mask-glyph-select');
  const clip = card.querySelector('.poster-cut__clip');
  if (select && clip) {
    select.addEventListener('change', () => {
      clip.textContent = select.value;
    });
  }
});

document.querySelectorAll('.id-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (!state.hoverReactive) return;
    const bounds = card.getBoundingClientRect();
    const horizontal = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const vertical = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    card.style.setProperty('--module-gros', Math.round(1 + horizontal * 99));
    card.style.setProperty('--module-alti', Math.round((1 - vertical) * 100));
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--module-gros', 80);
    card.style.setProperty('--module-alti', 50);
  });
});

// Init
renderGlyphs();
applyAxes();
syncHero();
syncMasks();
updateTextureAxes();

// Ambient slow drift
let ambientTick = 0;
setInterval(() => {
  ambientTick += 0.015;
  const x = 50 + Math.sin(ambientTick) * 18;
  const y = 50 + Math.cos(ambientTick * 0.8) * 14;
  document.documentElement.style.setProperty('--bg-shift-x', `${x.toFixed(1)}%`);
  document.documentElement.style.setProperty('--bg-shift-y', `${y.toFixed(1)}%`);
}, 80);
