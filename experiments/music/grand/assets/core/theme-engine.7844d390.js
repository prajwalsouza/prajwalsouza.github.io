// Grandlight Asset-Level 3D Theme Engine
// Lazily generates & caches procedural PBR textures, lighting rigs, and scene atmospheres per theme.

const STORE_KEY = 'grand-music-scene-v1';

export const SCENE_THEMES = {
  Sketch: {
    id: 'Sketch',
    baseSkin: 'Sketch',
    name: 'Studio Paper',
    tone: 'Light · Paper',
    chromeDefault: 'Sketch',
    desc: 'Cotton rag paper floor, crisp north-window daylight, bone-ivory keys.',
    bg: 0xf4f2eb,
    fog: { color: 0xf4f2eb, density: 0.014 },
    exposure: 1.06,
    lights: {
      hemi: { sky: 0xffffff, ground: 0xd9d4c7, intensity: 1.05 },
      key:  { color: 0xfffcf5, intensity: 1.25 },
      rim:  { color: 0xcbe0de, intensity: 0.42 }
    },
    floor: { type: 'paper', base: '#efede5', grain: '#dedad0', accent: '#c9c4b8', roughness: 0.92, metalness: 0.02 },
    piano: { type: 'satin', color: 0x26282a, roughness: 0.34, metalness: 0.08, clearcoat: 0.25 },
    harp:  { color: 0x9b8764, roughness: 0.42, metalness: 0.65 }
  },
  Drafting: {
    id: 'Drafting',
    baseSkin: 'Sketch',
    name: 'TraceCite Drafting',
    tone: 'Light · Mineral',
    chromeDefault: 'Sketch',
    desc: 'Subtle vellum drafting grid, mineral slate reflections, brushed teal-steel rim.',
    bg: 0xedf1f0,
    fog: { color: 0xedf1f0, density: 0.016 },
    exposure: 1.04,
    lights: {
      hemi: { sky: 0xf7fbfb, ground: 0xc4d2d0, intensity: 1.08 },
      key:  { color: 0xffffff, intensity: 1.2 },
      rim:  { color: 0x5ca49f, intensity: 0.52 }
    },
    floor: { type: 'grid', base: '#e8eeed', grain: '#d5dfde', accent: '#2c6e6a', roughness: 0.78, metalness: 0.06 },
    piano: { type: 'satin', color: 0x1e2629, roughness: 0.28, metalness: 0.14, clearcoat: 0.45 },
    harp:  { color: 0x769492, roughness: 0.34, metalness: 0.72 }
  },
  Cathedral: {
    id: 'Cathedral',
    baseSkin: 'Cathedral',
    name: 'Cloister Stone',
    tone: 'Light · Stone',
    chromeDefault: 'Cathedral',
    desc: 'Honed limestone floor, cool vaulted key light, warm clerestory fill, patina bronze.',
    bg: 0xcfdad4,
    fog: { color: 0xcfdad4, density: 0.021 },
    exposure: 1.0,
    lights: {
      hemi: { sky: 0xe6f0ec, ground: 0x8ea099, intensity: 1.02 },
      key:  { color: 0xf2f7f4, intensity: 1.22 },
      rim:  { color: 0xe9cca2, intensity: 0.55 }
    },
    floor: { type: 'stone', base: '#c5d1cb', grain: '#aebdb6', accent: '#e0e7e2', roughness: 0.84, metalness: 0.04 },
    piano: { type: 'wood', base: '#2b3331', grain: '#1f2624', roughness: 0.36, metalness: 0.08, clearcoat: 0.3 },
    harp:  { color: 0x9f8b67, roughness: 0.44, metalness: 0.62 }
  },
  Birch: {
    id: 'Birch',
    baseSkin: 'Sketch',
    name: 'Nordic Birch',
    tone: 'Light · Timber',
    chromeDefault: 'Sketch',
    desc: 'Quarter-sawn pale birch floorboards, warm timber case veneer, overcast skylight.',
    bg: 0xf3eee6,
    fog: { color: 0xf3eee6, density: 0.015 },
    exposure: 1.07,
    lights: {
      hemi: { sky: 0xfffaf2, ground: 0xd9cbb6, intensity: 1.12 },
      key:  { color: 0xfff6e8, intensity: 1.24 },
      rim:  { color: 0xd5e1e8, intensity: 0.44 }
    },
    floor: { type: 'wood', base: '#e2d4be', grain: '#cbb79b', accent: '#b79e7c', roughness: 0.66, metalness: 0.03 },
    piano: { type: 'wood', base: '#6e4e35', grain: '#4e3522', roughness: 0.3, metalness: 0.06, clearcoat: 0.45 },
    harp:  { color: 0xc5b8a1, roughness: 0.32, metalness: 0.78 }
  },
  Photoreal: {
    id: 'Photoreal',
    baseSkin: 'Photoreal',
    name: 'Evening Recital',
    tone: 'Dark · Hall',
    chromeDefault: 'Photoreal',
    desc: 'High-gloss concert ebony, brushed dark oak stage planks, warm brass spotlight.',
    bg: 0x16171a,
    fog: { color: 0x16171a, density: 0.022 },
    exposure: 1.12,
    lights: {
      hemi: { sky: 0x454a5c, ground: 0x1c1713, intensity: 0.78 },
      key:  { color: 0xffebd0, intensity: 1.68 },
      rim:  { color: 0xd4a36a, intensity: 0.72 }
    },
    floor: { type: 'wood', base: '#25211e', grain: '#1a1715', accent: '#362f29', roughness: 0.48, metalness: 0.08 },
    piano: { type: 'lacquer', color: 0x121316, roughness: 0.14, metalness: 0.18, clearcoat: 0.92 },
    harp:  { color: 0xd4a36a, roughness: 0.26, metalness: 0.88 }
  },
  Amber: {
    id: 'Amber',
    baseSkin: 'Amber',
    name: 'Candlelight Salon',
    tone: 'Dark · Salon',
    chromeDefault: 'Amber',
    desc: 'Figured mahogany lacquer, espresso herringbone floor, warm tungsten hearth glow.',
    bg: 0x1d130f,
    fog: { color: 0x1d130f, density: 0.026 },
    exposure: 1.08,
    lights: {
      hemi: { sky: 0x6b4630, ground: 0x1d110b, intensity: 0.84 },
      key:  { color: 0xffd194, intensity: 1.62 },
      rim:  { color: 0xe59c4d, intensity: 0.78 }
    },
    floor: { type: 'herringbone', base: '#2d1c15', grain: '#1f130e', accent: '#442b20', roughness: 0.54, metalness: 0.06 },
    piano: { type: 'wood', base: '#3d1e14', grain: '#220f09', roughness: 0.2, metalness: 0.12, clearcoat: 0.78 },
    harp:  { color: 0xc98f4d, roughness: 0.3, metalness: 0.84 }
  }
};

const packCache = new Map();
const inFlight = new Map();
let live = null;
let currentThemeId = (() => {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    return (saved && SCENE_THEMES[saved]) ? saved : (document.body.dataset.skin || 'Sketch');
  } catch {
    return document.body.dataset.skin || 'Sketch';
  }
})();

/* Deterministic PRNG for procedural textures (identical across visits, zero network bytes) */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildProceduralTexture(THREE, spec, seed, repeat = 4) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const rnd = mulberry32(seed);

  ctx.fillStyle = spec.base || '#d8d4ca';
  ctx.fillRect(0, 0, size, size);

  if (spec.type === 'wood' || spec.type === 'herringbone') {
    const planks = spec.type === 'herringbone' ? 8 : 6;
    const h = size / planks;
    for (let i = 0; i < planks; i++) {
      ctx.fillStyle = i % 2 === 0 ? spec.base : spec.grain;
      ctx.globalAlpha = 0.45 + rnd() * 0.25;
      ctx.fillRect(0, i * h, size, h - 1);
      ctx.strokeStyle = spec.grain;
      ctx.globalAlpha = 0.28;
      for (let g = 0; g < 14; g++) {
        ctx.beginPath();
        const y = i * h + rnd() * h;
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(size * 0.33, y + (rnd() - 0.5) * 6, size * 0.66, y + (rnd() - 0.5) * 6, size, y);
        ctx.stroke();
      }
      ctx.fillStyle = spec.accent || spec.grain;
      ctx.globalAlpha = 0.22;
      ctx.fillRect(0, i * h + h - 1, size, 1);
    }
    if (spec.type === 'herringbone') {
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = spec.accent || spec.grain;
      for (let x = -size; x < size * 2; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + size, size);
        ctx.stroke();
      }
    }
  } else if (spec.type === 'stone') {
    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = i % 3 === 0 ? spec.accent : spec.grain;
      ctx.globalAlpha = 0.05 + rnd() * 0.09;
      ctx.beginPath();
      ctx.arc(rnd() * size, rnd() * size, 2 + rnd() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = spec.grain;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
    ctx.beginPath();
    ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
    ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
    ctx.stroke();
  } else if (spec.type === 'grid') {
    ctx.strokeStyle = spec.grain;
    ctx.globalAlpha = 0.5;
    for (let p = 0; p <= size; p += 32) {
      ctx.beginPath(); ctx.moveTo(p + 0.5, 0); ctx.lineTo(p + 0.5, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, p + 0.5); ctx.lineTo(size, p + 0.5); ctx.stroke();
    }
    ctx.strokeStyle = spec.accent;
    ctx.globalAlpha = 0.14;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
  } else {
    // Cotton rag paper fibers
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = i % 2 === 0 ? spec.grain : spec.accent;
      ctx.globalAlpha = 0.06 + rnd() * 0.07;
      ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 3, 1);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  if ('SRGBColorSpace' in THREE) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function classifyScene(scene, THREE) {
  const buckets = { floor: [], pianoCase: [], harp: [], lights: [] };
  scene.traverse((obj) => {
    if (obj.isLight) buckets.lights.push(obj);
    if (!obj.isMesh || !obj.material) return;
    const name = (obj.name || '').toLowerCase();
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    box.getSize(size);

    for (const mat of mats) {
      if (!mat || mat.isShaderMaterial) continue;
      if (/floor|ground|stage|plane|room/.test(name) || (size.x > 6 && size.z > 6 && size.y < 0.4)) {
        buckets.floor.push({ obj, mat });
      } else if (/harp|frame|pedal|brass|string/.test(name) || (mat.metalness > 0.55 && mat.color)) {
        buckets.harp.push({ obj, mat });
      } else if (!/key|white|black|ivory|label|note/.test(name) && size.x > 0.5 && size.z > 0.4) {
        buckets.pianoCase.push({ obj, mat });
      }
    }
  });
  return buckets;
}

async function ensurePack(id, THREE) {
  if (packCache.has(id)) {
    window.grandlightAssets?.report?.(`theme:${id}`, {
      label: `Theme · ${SCENE_THEMES[id].name}`,
      kind: 'theme',
      state: 'cached',
      detail: 'Procedural materials & lighting cached'
    });
    return packCache.get(id);
  }
  if (inFlight.has(id)) return inFlight.get(id);

  const spec = SCENE_THEMES[id] || SCENE_THEMES.Sketch;
  window.grandlightAssets?.report?.(`theme:${id}`, {
    label: `Theme · ${spec.name}`,
    kind: 'theme',
    state: 'loading',
    detail: 'Generating room textures & lighting…'
  });

  const job = new Promise((resolve) => {
    const build = () => {
      const seed = [...id].reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17);
      const floorTex = THREE ? buildProceduralTexture(THREE, spec.floor, seed, 6) : null;
      const pianoTex = (THREE && spec.piano.type === 'wood')
        ? buildProceduralTexture(THREE, spec.piano, seed + 97, 2)
        : null;
      const pack = { spec, floorTex, pianoTex };
      packCache.set(id, pack);
      inFlight.delete(id);
      window.grandlightAssets?.report?.(`theme:${id}`, {
        label: `Theme · ${spec.name}`,
        kind: 'theme',
        state: 'ready',
        detail: 'Procedural room assets ready'
      });
      resolve(pack);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(build);
    else build();
  });

  inFlight.set(id, job);
  return job;
}

function applyPackToScene(pack) {
  if (!live || !pack) return;
  const { renderer, scene, THREE, buckets } = live;
  const { spec, floorTex, pianoTex } = pack;

  scene.background = new THREE.Color(spec.bg);
  scene.fog = new THREE.FogExp2(spec.fog.color, spec.fog.density);
  if ('toneMappingExposure' in renderer) renderer.toneMappingExposure = spec.exposure;

  // Tune existing scene lights without duplicating rigs
  let dirIdx = 0;
  for (const light of buckets.lights) {
    if (light.isHemisphereLight) {
      light.color.setHex(spec.lights.hemi.sky);
      light.groundColor.setHex(spec.lights.hemi.ground);
      light.intensity = spec.lights.hemi.intensity;
    } else if (light.isDirectionalLight || light.isSpotLight) {
      const cfg = dirIdx === 0 ? spec.lights.key : spec.lights.rim;
      light.color.setHex(cfg.color);
      light.intensity = cfg.intensity;
      dirIdx++;
    }
  }

  for (const { mat } of buckets.floor) {
    if (floorTex && 'map' in mat) {
      mat.map = floorTex;
      mat.color?.setHex(0xffffff);
    }
    if ('roughness' in mat) mat.roughness = spec.floor.roughness;
    if ('metalness' in mat) mat.metalness = spec.floor.metalness;
    mat.needsUpdate = true;
  }

  for (const { mat } of buckets.pianoCase) {
    if (pianoTex && 'map' in mat) {
      mat.map = pianoTex;
      mat.color?.setHex(0xffffff);
    } else if ('map' in mat) {
      mat.map = null;
      if (spec.piano.color != null) mat.color?.setHex(spec.piano.color);
    }
    if ('roughness' in mat) mat.roughness = spec.piano.roughness;
    if ('metalness' in mat) mat.metalness = spec.piano.metalness;
    if ('clearcoat' in mat && spec.piano.clearcoat != null) mat.clearcoat = spec.piano.clearcoat;
    mat.needsUpdate = true;
  }

  for (const { mat } of buckets.harp) {
    if (spec.harp.color != null) mat.color?.setHex(spec.harp.color);
    if ('roughness' in mat) mat.roughness = spec.harp.roughness;
    if ('metalness' in mat) mat.metalness = spec.harp.metalness;
    mat.needsUpdate = true;
  }
}

export function hookThreeModule() {
  // Three r186 installs render() per renderer instance; actual stage registers below.
}

export function attachStage(renderer, scene, camera, THREE, {floorMat, shell, bronze}) {
  const buckets = { floor: [{mat:floorMat}], pianoCase: [{mat:shell}], harp: [{mat:bronze}], lights: [] };
  scene.traverse(obj => { if (obj.isLight) buckets.lights.push(obj); });
  live = { renderer, scene, camera, THREE, buckets };
  if (!packCache.get(currentThemeId)?.floorTex) packCache.delete(currentThemeId);
  ensurePack(currentThemeId, THREE).then(pack => {if(currentThemeId===pack.spec.id)applyPackToScene(pack);});
}

export function themeQA() {
  if (!live) return null;
  const {buckets,scene,renderer}=live, floor=buckets.floor[0].mat, shell=buckets.pianoCase[0].mat;
  return {id:currentThemeId, floorTex:floor.map?.uuid??null, floorRoughness:floor.roughness,
    caseTex:shell.map?.uuid??null, caseRoughness:shell.roughness,
    lights:buckets.lights.map(l=>[l.type,l.intensity]), fog:scene.fog?.density, exposure:renderer.toneMappingExposure};
}

export async function applySceneTheme(id, { syncSkin = true } = {}) {
  const spec = SCENE_THEMES[id] || SCENE_THEMES.Sketch;
  currentThemeId = spec.id;
  try { localStorage.setItem(STORE_KEY, spec.id); } catch {}
  document.body.dataset.sceneTheme = spec.id;

  if (syncSkin) {
    const skinEl = document.getElementById('skin');
    if (skinEl && skinEl.value !== spec.baseSkin) {
      skinEl.value = spec.baseSkin;
      skinEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  const pack = await ensurePack(spec.id, live?.THREE || null);
  // Apply after any synchronous stage.skin() material reset settles
  requestAnimationFrame(() => { if(currentThemeId===pack.spec.id)applyPackToScene(pack); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setTimeout(() => {if(currentThemeId===pack.spec.id)applyPackToScene(pack);},550);
  window.dispatchEvent(new CustomEvent('grandlight:scene-theme', { detail: { id: spec.id, spec } }));
  return spec;
}

export function getSceneTheme() {
  return currentThemeId;
}

window.grandlightTheme = {
  themes: SCENE_THEMES,
  get: getSceneTheme,
  apply: applySceneTheme,
  hookThreeModule,
  attachStage,
  themeQA,
  isCached: (id) => packCache.has(id)
};
