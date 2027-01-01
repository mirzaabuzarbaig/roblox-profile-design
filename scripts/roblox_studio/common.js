import * as THREE from 'three';

/* -------------------------------------------------------------------------- */
/* Seeded RNG for deterministic scenes                                        */
/* -------------------------------------------------------------------------- */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* -------------------------------------------------------------------------- */
/* Procedural Roblox Plastic Stud & Surface Textures                          */
/* -------------------------------------------------------------------------- */
export function makeStudTexture(baseHex, repeatX = 4, repeatY = 4, studScale = 1.0) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const cells = 2;
  const step = size / cells;
  const r = step * 0.25 * studScale;

  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const cx = (gx + 0.5) * step;
      const cy = (gy + 0.5) * step;
      // Subtle grid seam
      ctx.strokeStyle = 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 2;
      ctx.strokeRect(gx * step + 1, gy * step + 1, step - 2, step - 2);
      // Outer stud shadow
      ctx.beginPath();
      ctx.arc(cx, cy + 3, r + 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fill();
      // Stud top
      const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      grad.addColorStop(0, 'rgba(255,255,255,0.28)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.06)');
      grad.addColorStop(1, 'rgba(0,0,0,0.14)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = baseHex;
      ctx.fill();
      ctx.fillStyle = grad;
      ctx.fill();
      // Inner rim highlight
      ctx.beginPath();
      ctx.arc(cx, cy, r - 2.5, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeStudBump(repeatX = 4, repeatY = 4) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#606060';
  ctx.fillRect(0, 0, size, size);
  const cells = 2;
  const step = size / cells;
  const r = step * 0.25;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const cx = (gx + 0.5) * step;
      const cy = (gy + 0.5) * step;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = '#e8e8e8';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
      ctx.fillStyle = '#c8c8c8';
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export function makePlasticMat(hex, opts = {}) {
  const {
    studs = false,
    repeatX = 2,
    repeatY = 2,
    roughness = 0.36,
    metalness = 0.04,
    emissive = 0x000000,
    emissiveIntensity = 0,
    transparent = false,
    opacity = 1,
  } = opts;
  const params = {
    color: studs ? 0xffffff : new THREE.Color(hex),
    roughness,
    metalness,
    emissive: new THREE.Color(emissive),
    emissiveIntensity,
    transparent,
    opacity,
  };
  if (studs) {
    params.map = makeStudTexture(hex, repeatX, repeatY);
    params.bumpMap = makeStudBump(repeatX, repeatY);
    params.bumpScale = 0.08;
  }
  return new THREE.MeshStandardMaterial(params);
}

export function makeCanvasTex(w, h, drawFn, isSRGB = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/* -------------------------------------------------------------------------- */
/* Beveled Rounded Box & Iconic Roblox Head Geometry                          */
/* -------------------------------------------------------------------------- */
export function createRoundedBox(w, h, d, radius = 0.08, segments = 3) {
  const shape = new THREE.Shape();
  const r = Math.min(radius, w / 2 - 0.001, h / 2 - 0.001);
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const depth = Math.max(0.01, d - r * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: segments,
    steps: 1,
    bevelSize: r * 0.72,
    bevelThickness: r * 0.72,
  });
  geo.center();
  return geo;
}

export function createRobloxHeadGeo(radius = 0.56, height = 1.04) {
  // Smooth rounded cylinder matching the classic Roblox head silhouette
  const pts = [];
  const halfH = height / 2;
  const bevel = 0.24;
  const segs = 10;
  pts.push(new THREE.Vector2(0, -halfH));
  pts.push(new THREE.Vector2(radius - bevel, -halfH));
  for (let i = 0; i <= segs; i++) {
    const a = -Math.PI / 2 + (Math.PI / 2) * (i / segs);
    pts.push(new THREE.Vector2(radius - bevel + Math.cos(a) * bevel, -halfH + bevel + Math.sin(a) * bevel));
  }
  for (let i = 0; i <= segs; i++) {
    const a = (Math.PI / 2) * (i / segs);
    pts.push(new THREE.Vector2(radius - bevel + Math.cos(a) * bevel, halfH - bevel + Math.sin(a) * bevel));
  }
  pts.push(new THREE.Vector2(0, halfH));
  const geo = new THREE.LatheGeometry(pts, 28);
  return geo;
}

/* -------------------------------------------------------------------------- */
/* Sky Dome with Lush Atmospheric Gradient                                    */
/* -------------------------------------------------------------------------- */
export function createSkyDome(topHex, midHex, bottomHex) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(topHex) },
      midColor: { value: new THREE.Color(midHex) },
      bottomColor: { value: new THREE.Color(bottomHex) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = mix(bottomColor, midColor, smoothstep(-0.18, 0.16, h));
        col = mix(col, topColor, smoothstep(0.14, 0.72, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(90, 32, 18), mat);
}

/* -------------------------------------------------------------------------- */
/* Roblox Face & Shirt Textures                                               */
/* -------------------------------------------------------------------------- */
export function makeFaceTex(skinHex = '#F4C28E', expr = 'smile') {
  return makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = skinHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle rosy cheeks
    const blush = (x, y) => {
      const g = ctx.createRadialGradient(x, y, 2, x, y, 22);
      g.addColorStop(0, 'rgba(255,115,115,0.28)');
      g.addColorStop(1, 'rgba(255,115,115,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    };
    blush(74, 152);
    blush(182, 152);

    ctx.fillStyle = '#1B1F24';
    ctx.strokeStyle = '#1B1F24';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawEye = (cx, cy, happy = false) => {
      if (happy) {
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy + 8, 16, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        return;
      }
      ctx.beginPath();
      ctx.ellipse(cx, cy, 13, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 6, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1B1F24';
    };

    if (expr === 'cool') {
      // Classic Roblox dark shades
      ctx.fillStyle = '#11141A';
      ctx.fillRect(58, 92, 62, 34);
      ctx.fillRect(136, 92, 62, 34);
      ctx.fillRect(116, 102, 24, 9);
      ctx.fillStyle = 'rgba(255,255,255,0.38)';
      ctx.beginPath();
      ctx.moveTo(68, 96); ctx.lineTo(88, 96); ctx.lineTo(74, 122); ctx.lineTo(62, 122); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(146, 96); ctx.lineTo(166, 96); ctx.lineTo(152, 122); ctx.lineTo(140, 122); ctx.fill();
    } else if (expr === 'excited') {
      drawEye(88, 112, true);
      drawEye(168, 112, true);
    } else {
      drawEye(88, 112, false);
      drawEye(168, 112, false);
    }

    // Eyebrows
    ctx.lineWidth = 7;
    if (expr === 'focused') {
      ctx.beginPath(); ctx.moveTo(68, 82); ctx.lineTo(108, 88); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(188, 82); ctx.lineTo(148, 88); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(70, 84); ctx.quadraticCurveTo(88, 76, 106, 84); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(150, 84); ctx.quadraticCurveTo(168, 76, 186, 84); ctx.stroke();
    }

    // Mouth
    if (expr === 'excited' || expr === 'laugh') {
      ctx.fillStyle = '#2A1818';
      ctx.beginPath();
      ctx.arc(128, 152, 34, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(102, 152, 52, 10);
      ctx.fillStyle = '#FF7675';
      ctx.beginPath();
      ctx.ellipse(128, 174, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (expr === 'focused') {
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(128, 150, 22, Math.PI * 0.18, Math.PI * 0.78);
      ctx.stroke();
    } else {
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(128, 142, 30, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  });
}

export function makeShirtTex(bgHex, accentHex, badgeText = '</>', style = 'hoodie') {
  return makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, w, h);

    if (style === 'hoodie') {
      // Zipper line
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(w / 2 - 4, 0, 8, h);
      // Collar / hood trim
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.moveTo(48, 0); ctx.lineTo(w - 48, 0); ctx.lineTo(w / 2, 54); ctx.closePath();
      ctx.fill();
      // Drawstrings
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(106, 22); ctx.lineTo(104, 78); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(150, 22); ctx.lineTo(152, 78); ctx.stroke();
      // Pocket
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.beginPath();
      ctx.roundRect(54, 178, 148, 52, 12);
      ctx.fill();
      // Chest emblem
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.roundRect(66, 86, 124, 62, 14);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 38px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, w / 2, 118);
    } else if (style === 'labcoat') {
      ctx.fillStyle = '#253142';
      ctx.beginPath(); ctx.moveTo(92, 0); ctx.lineTo(164, 0); ctx.lineTo(146, 180); ctx.lineTo(110, 180); ctx.closePath(); ctx.fill();
      ctx.fillStyle = accentHex;
      ctx.fillRect(118, 42, 20, 74);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(92, 0); ctx.lineTo(76, 110); ctx.lineTo(110, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(164, 0); ctx.lineTo(180, 110); ctx.lineTo(146, 128); ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(172, 122, 48, 34);
      ctx.fillStyle = accentHex;
      ctx.fillRect(176, 126, 40, 10);
    } else if (style === 'vest') {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, w, 24);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(0, 195, w, 61);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.roundRect(74, 82, 108, 60, 10); ctx.fill();
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 30px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, w / 2, 113);
    } else {
      // Sporty striped tee
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 96, w, 40);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(0, 146, w, 12);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, w / 2, 116);
    }
  });
}

/* -------------------------------------------------------------------------- */
/* Iconic Blocky Roblox Character Builder                                     */
/* -------------------------------------------------------------------------- */
export function createAvatar(opts = {}) {
  const {
    skin = '#F4C28E',
    shirt = '#0EA5E9',
    shirtAccent = '#00E096',
    shirtText = '</>',
    shirtStyle = 'hoodie',
    pants = '#1E293B',
    shoes = '#F8FAFC',
    hair = '#1E1B18',
    hairStyle = 'developer', // 'developer', 'cap', 'spiky', 'bob', 'beanie', 'helmet'
    capColor = '#1E293B',
    expr = 'smile',
    headphones = false,
    backpack = false,
    backpackColor = '#F59E0B',
    glasses = false,
    scale = 1.0,
  } = opts;

  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const skinMat = makePlasticMat(skin, { roughness: 0.34 });
  const shirtMat = makePlasticMat(shirt, { roughness: 0.42 });
  const shirtFrontMat = new THREE.MeshStandardMaterial({
    map: makeShirtTex(shirt, shirtAccent, shirtText, shirtStyle),
    roughness: 0.42,
    metalness: 0.04,
  });
  const pantsMat = makePlasticMat(pants, { roughness: 0.46 });
  const shoeMat = makePlasticMat(shoes, { roughness: 0.35 });
  const hairMat = makePlasticMat(hair, { roughness: 0.48 });

  // Torso (centered around y = 2.05)
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, 1.32, 0);
  root.add(bodyPivot);

  const torsoGeo = new THREE.BoxGeometry(1.52, 1.56, 0.78);
  const torsoMats = [shirtMat, shirtMat, shirtMat, pantsMat, shirtFrontMat, shirtMat];
  const torso = new THREE.Mesh(torsoGeo, torsoMats);
  torso.position.set(0, 0.78, 0);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyPivot.add(torso);

  // Subtle belt
  const belt = new THREE.Mesh(createRoundedBox(1.56, 0.14, 0.82, 0.03, 1), makePlasticMat('#0F172A', { roughness: 0.3 }));
  belt.position.set(0, 0.06, 0);
  belt.castShadow = true;
  bodyPivot.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.08), makePlasticMat('#F5B700', { roughness: 0.25, metalness: 0.6 }));
  buckle.position.set(0, 0.06, 0.41);
  bodyPivot.add(buckle);

  if (backpack) {
    const bp = new THREE.Mesh(createRoundedBox(1.12, 1.18, 0.56, 0.1, 2), makePlasticMat(backpackColor, { roughness: 0.42 }));
    bp.position.set(0, 0.8, -0.62);
    bp.castShadow = true;
    bodyPivot.add(bp);
    const pocket = new THREE.Mesh(createRoundedBox(0.84, 0.48, 0.18, 0.06, 1), makePlasticMat('#1E293B', { roughness: 0.4 }));
    pocket.position.set(0, 0.56, -0.92);
    bodyPivot.add(pocket);
  }

  // Head
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.56, 0);
  bodyPivot.add(headPivot);

  const headGeo = createRobloxHeadGeo(0.55, 1.0);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.position.set(0, 0.52, 0);
  head.castShadow = true;
  headPivot.add(head);

  // Curved face decal plane wrapping cleanly in front of head
  const faceTex = makeFaceTex(skin, expr);
  const faceGeo = new THREE.CylinderGeometry(0.558, 0.558, 0.72, 20, 1, true, -Math.PI * 0.36, Math.PI * 0.72);
  const faceMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.32,
    transparent: false,
  });
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  faceMesh.position.set(0, 0.52, 0);
  headPivot.add(faceMesh);

  // Hair / Hat accessories
  if (hairStyle === 'developer' || hairStyle === 'spiky') {
    const crown = new THREE.Mesh(createRoundedBox(1.16, 0.28, 1.14, 0.08, 2), hairMat);
    crown.position.set(0, 1.0, -0.05);
    crown.castShadow = true;
    headPivot.add(crown);
    const back = new THREE.Mesh(createRoundedBox(1.1, 0.56, 0.28, 0.06, 2), hairMat);
    back.position.set(0, 0.72, -0.46);
    headPivot.add(back);
    // Clean swept front fringe sitting neatly above eyebrows
    const tuft1 = new THREE.Mesh(createRoundedBox(0.52, 0.16, 0.28, 0.05, 1), hairMat);
    tuft1.position.set(-0.22, 1.06, 0.34);
    tuft1.rotation.set(0.08, 0.2, 0.1);
    headPivot.add(tuft1);
    const tuft2 = new THREE.Mesh(createRoundedBox(0.46, 0.15, 0.26, 0.05, 1), hairMat);
    tuft2.position.set(0.24, 1.05, 0.32);
    tuft2.rotation.set(0.08, -0.18, -0.12);
    headPivot.add(tuft2);
    if (hairStyle === 'spiky') {
      for (let i = -1; i <= 1; i++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.38, 6), hairMat);
        sp.position.set(i * 0.25, 1.24, -0.02);
        sp.rotation.z = -i * 0.24;
        headPivot.add(sp);
      }
    }
  } else if (hairStyle === 'cap') {
    const capMat = makePlasticMat(capColor, { roughness: 0.38 });
    const cap = new THREE.Mesh(createRoundedBox(1.16, 0.36, 1.16, 0.11, 2), capMat);
    cap.position.set(0, 0.99, -0.02);
    cap.castShadow = true;
    headPivot.add(cap);
    const visor = new THREE.Mesh(createRoundedBox(0.92, 0.08, 0.56, 0.03, 1), makePlasticMat(shirtAccent, { roughness: 0.32 }));
    visor.position.set(0, 0.86, 0.6);
    visor.rotation.x = 0.06;
    visor.castShadow = true;
    headPivot.add(visor);
    const backHair = new THREE.Mesh(createRoundedBox(1.06, 0.36, 0.24, 0.06, 1), hairMat);
    backHair.position.set(0, 0.68, -0.46);
    headPivot.add(backHair);
  } else if (hairStyle === 'beanie') {
    const bMat = makePlasticMat(capColor, { roughness: 0.62 });
    const beanie = new THREE.Mesh(createRoundedBox(1.2, 0.48, 1.2, 0.16, 2), bMat);
    beanie.position.set(0, 0.96, 0);
    headPivot.add(beanie);
    const cuff = new THREE.Mesh(createRoundedBox(1.26, 0.18, 1.26, 0.06, 1), makePlasticMat(shirtAccent, { roughness: 0.5 }));
    cuff.position.set(0, 0.76, 0);
    headPivot.add(cuff);
  } else if (hairStyle === 'bob') {
    const crown = new THREE.Mesh(createRoundedBox(1.22, 0.36, 1.2, 0.1, 2), hairMat);
    crown.position.set(0, 0.95, -0.02);
    headPivot.add(crown);
    const sideL = new THREE.Mesh(createRoundedBox(0.24, 0.74, 0.96, 0.06, 1), hairMat);
    sideL.position.set(-0.56, 0.62, -0.1);
    headPivot.add(sideL);
    const sideR = sideL.clone();
    sideR.position.x = 0.56;
    headPivot.add(sideR);
    const back = new THREE.Mesh(createRoundedBox(1.16, 0.76, 0.32, 0.06, 1), hairMat);
    back.position.set(0, 0.58, -0.46);
    headPivot.add(back);
  } else if (hairStyle === 'helmet') {
    const hMat = makePlasticMat('#E2E8F0', { roughness: 0.24, metalness: 0.2 });
    const helm = new THREE.Mesh(createRoundedBox(1.24, 0.52, 1.24, 0.16, 2), hMat);
    helm.position.set(0, 0.94, 0);
    headPivot.add(helm);
    const visor = new THREE.Mesh(
      createRoundedBox(0.96, 0.3, 0.2, 0.05, 1),
      makePlasticMat('#00A2FF', { roughness: 0.15, emissive: 0x00a2ff, emissiveIntensity: 0.45, transparent: true, opacity: 0.85 })
    );
    visor.position.set(0, 0.68, 0.54);
    headPivot.add(visor);
  }

  if (headphones) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.075, 10, 24, Math.PI), makePlasticMat('#0F172A', { roughness: 0.3 }));
    band.position.set(0, 0.72, 0);
    headPivot.add(band);
    for (const side of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 16), makePlasticMat('#1E293B', { roughness: 0.32 }));
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.62, 0.58, 0);
      headPivot.add(cup);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.18, 16), makePlasticMat(shirtAccent, { emissive: shirtAccent, emissiveIntensity: 0.55, roughness: 0.2 }));
      ring.rotation.z = Math.PI / 2;
      ring.position.set(side * 0.63, 0.58, 0);
      headPivot.add(ring);
    }
  }

  if (glasses) {
    const gMat = makePlasticMat('#0F172A', { roughness: 0.2 });
    for (const s of [-0.2, 0.2]) {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.025, 6, 16), gMat);
      frame.position.set(s, 0.56, 0.56);
      headPivot.add(frame);
    }
  }

  // Arms (pivoted at shoulders)
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 1.06, 1.44, 0);
    const sleeve = new THREE.Mesh(createRoundedBox(0.62, 0.96, 0.66, 0.08, 2), shirtMat);
    sleeve.position.set(0, -0.44, 0);
    sleeve.castShadow = true;
    pivot.add(sleeve);
    const hand = new THREE.Mesh(createRoundedBox(0.58, 0.56, 0.62, 0.08, 2), skinMat);
    hand.position.set(0, -1.16, 0);
    hand.castShadow = true;
    pivot.add(hand);
    bodyPivot.add(pivot);
    return pivot;
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // Legs (pivoted at hips)
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.39, 1.32, 0);
    const leg = new THREE.Mesh(createRoundedBox(0.68, 1.12, 0.72, 0.07, 2), pantsMat);
    leg.position.set(0, -0.56, 0);
    leg.castShadow = true;
    pivot.add(leg);
    const shoe = new THREE.Mesh(createRoundedBox(0.72, 0.28, 0.88, 0.06, 1), shoeMat);
    shoe.position.set(0, -1.18, 0.08);
    shoe.castShadow = true;
    pivot.add(shoe);
    root.add(pivot);
    return pivot;
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  return { root, bodyPivot, headPivot, armL, armR, legL, legR };
}

/* -------------------------------------------------------------------------- */
/* Reusable Roblox World Props                                                */
/* -------------------------------------------------------------------------- */
export function createBlockyTree(scale = 1, leafHex = '#22C55E', leafTopHex = '#4ADE80') {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(createRoundedBox(0.7, 2.2, 0.7, 0.06, 1), makePlasticMat('#8B5A2B', { roughness: 0.75 }));
  trunk.position.y = 1.1;
  trunk.castShadow = true;
  g.add(trunk);
  const l1 = new THREE.Mesh(createRoundedBox(2.4, 1.1, 2.4, 0.14, 2), makePlasticMat(leafHex, { studs: true, repeatX: 2, repeatY: 2, roughness: 0.45 }));
  l1.position.y = 2.55;
  l1.castShadow = true;
  g.add(l1);
  const l2 = new THREE.Mesh(createRoundedBox(1.8, 0.95, 1.8, 0.14, 2), makePlasticMat(leafTopHex, { studs: true, repeatX: 2, repeatY: 2, roughness: 0.42 }));
  l2.position.y = 3.45;
  l2.castShadow = true;
  g.add(l2);
  const l3 = new THREE.Mesh(createRoundedBox(1.1, 0.65, 1.1, 0.12, 1), makePlasticMat('#86EFAC', { roughness: 0.4 }));
  l3.position.y = 4.15;
  l3.castShadow = true;
  g.add(l3);
  g.scale.setScalar(scale);
  return g;
}

export function createPalmTree(scale = 1) {
  const g = new THREE.Group();
  const trunkMat = makePlasticMat('#A16207', { roughness: 0.7 });
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(createRoundedBox(0.54 - i * 0.04, 0.68, 0.54 - i * 0.04, 0.06, 1), trunkMat);
    seg.position.set(Math.sin(i * 0.25) * 0.35, 0.34 + i * 0.58, 0);
    seg.rotation.z = -i * 0.05;
    seg.castShadow = true;
    g.add(seg);
  }
  const topX = Math.sin(5 * 0.25) * 0.35;
  const topY = 0.68 + 5 * 0.58;
  const frondMat = makePlasticMat('#22C55E', { roughness: 0.45 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const pivot = new THREE.Group();
    pivot.position.set(topX, topY, 0);
    pivot.rotation.y = angle;
    const frond = new THREE.Mesh(createRoundedBox(0.62, 0.18, 2.2, 0.04, 1), frondMat);
    frond.position.set(0, -0.1, 1.05);
    frond.rotation.x = 0.28;
    frond.castShadow = true;
    pivot.add(frond);
    g.add(pivot);
  }
  const cocoMat = makePlasticMat('#713F12', { roughness: 0.6 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), cocoMat);
    c.position.set(topX + Math.cos(a) * 0.22, topY - 0.18, Math.sin(a) * 0.22);
    g.add(c);
  }
  g.scale.setScalar(scale);
  return g;
}

export function createCloud(scale = 1, tintHex = '#FFFFFF') {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(tintHex), roughness: 0.85, metalness: 0 });
  const parts = [
    [0, 0, 0, 2.8, 1.1, 1.6],
    [-1.4, -0.15, 0.1, 1.9, 0.85, 1.3],
    [1.45, -0.1, -0.1, 2.0, 0.9, 1.4],
    [0.3, 0.62, 0.05, 1.6, 0.78, 1.15],
    [-0.75, 0.46, -0.08, 1.25, 0.64, 1.0],
  ];
  for (const [x, y, z, w, h, d] of parts) {
    const m = new THREE.Mesh(createRoundedBox(w, h, d, 0.22, 2), mat);
    m.position.set(x, y, z);
    g.add(m);
  }
  g.scale.setScalar(scale);
  return g;
}

export function createCoin(scale = 1) {
  const g = new THREE.Group();
  const mat = makePlasticMat('#F5B700', { roughness: 0.22, metalness: 0.65, emissive: 0xd97706, emissiveIntensity: 0.25 });
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.18, 18), mat);
  rim.rotation.x = Math.PI / 2;
  rim.castShadow = true;
  g.add(rim);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.21, 18), makePlasticMat('#FFD84D', { roughness: 0.18, metalness: 0.5, emissive: 0xfacc15, emissiveIntensity: 0.35 }));
  inner.rotation.x = Math.PI / 2;
  g.add(inner);
  g.scale.setScalar(scale);
  return g;
}

export function createGem(hex = '#00E096', scale = 1) {
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hex),
    emissive: new THREE.Color(hex),
    emissiveIntensity: 0.55,
    roughness: 0.14,
    metalness: 0.25,
  });
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), mat);
  m.scale.set(0.85, 1.28, 0.85);
  m.castShadow = true;
  m.scale.multiplyScalar(scale);
  return m;
}

export function createFloatingIsland(w = 6, d = 6, h = 1.6, topHex = '#2ECC71', rockHex = '#92623A') {
  const g = new THREE.Group();
  const top = new THREE.Mesh(
    createRoundedBox(w, 0.9, d, 0.18, 2),
    makePlasticMat(topHex, { studs: true, repeatX: Math.max(2, Math.round(w / 2)), repeatY: Math.max(2, Math.round(d / 2)), roughness: 0.42 })
  );
  top.receiveShadow = true;
  top.castShadow = true;
  g.add(top);
  const mid = new THREE.Mesh(createRoundedBox(w * 0.82, h * 0.55, d * 0.82, 0.16, 2), makePlasticMat(rockHex, { roughness: 0.72 }));
  mid.position.y = -0.78;
  mid.castShadow = true;
  g.add(mid);
  const bot = new THREE.Mesh(createRoundedBox(w * 0.54, h * 0.6, d * 0.54, 0.16, 2), makePlasticMat('#6B4423', { roughness: 0.8 }));
  bot.position.y = -0.78 - h * 0.46;
  g.add(bot);
  return g;
}

export function createSignpost(title, sub = '', accentHex = '#00B06F') {
  const g = new THREE.Group();
  const post = new THREE.Mesh(createRoundedBox(0.28, 2.2, 0.28, 0.04, 1), makePlasticMat('#78350F', { roughness: 0.7 }));
  post.position.set(0, 1.1, -0.16);
  post.castShadow = true;
  g.add(post);

  const boardTex = makeCanvasTex(384, 160, (ctx, w, h) => {
    ctx.fillStyle = '#1E2228';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, 20);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, w / 2, sub ? 68 : 90);
    if (sub) {
      ctx.fillStyle = '#CBD5E1';
      ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
      ctx.fillText(sub, w / 2, 118);
    }
  });
  const boardMat = makePlasticMat('#1E2228', { roughness: 0.35 });
  const board = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.15, 0.2), [
    boardMat, boardMat, boardMat, boardMat,
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.32, emissive: 0x111827, emissiveIntensity: 0.35 }),
    boardMat,
  ]);
  board.position.y = 2.05;
  board.castShadow = true;
  g.add(board);
  return g;
}

export function createScreenPanel(w, h, drawFn, emissiveBoost = 0.55) {
  const tex = makeCanvasTex(512, 320, drawFn);
  const frameMat = makePlasticMat('#111827', { roughness: 0.28, metalness: 0.35 });
  const scrMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissiveMap: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: emissiveBoost,
    roughness: 0.16,
  });
  const g = new THREE.Group();
  const frame = new THREE.Mesh(createRoundedBox(w + 0.22, h + 0.22, 0.14, 0.06, 1), frameMat);
  frame.castShadow = true;
  g.add(frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), scrMat);
  screen.position.z = 0.085;
  g.add(screen);
  return g;
}

export function createSpawnPad(radius = 1.6, accentHex = '#00B06F') {
  const g = new THREE.Group();
  const base = new THREE.Mesh(createRoundedBox(radius * 2, 0.26, radius * 2, 0.08, 1), makePlasticMat('#334155', { studs: true, repeatX: 2, repeatY: 2, roughness: 0.4 }));
  base.receiveShadow = true;
  g.add(base);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, 0.08, 24), makePlasticMat(accentHex, { emissive: accentHex, emissiveIntensity: 0.4, roughness: 0.25 }));
  plate.position.y = 0.15;
  g.add(plate);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.85, 0.06, 8, 32), makePlasticMat('#FFFFFF', { emissive: accentHex, emissiveIntensity: 0.7, roughness: 0.2 }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.17;
  g.add(ring);
  return g;
}

/* -------------------------------------------------------------------------- */
/* Crisp Roblox-Inspired 2D Canvas Typography & HUD Helpers                   */
/* -------------------------------------------------------------------------- */
export function drawOutlinedText(ctx, text, x, y, opts = {}) {
  const {
    font = '900 44px "Arial Black", "Segoe UI", Impact, sans-serif',
    fillTop = '#FFFFFF',
    fillBot = '#DDF3FF',
    stroke = '#0B1324',
    strokeWidth = 9,
    extrude = 5,
    extrudeColor = '#081020',
    align = 'left',
    baseline = 'alphabetic',
    sheenX = null,
  } = opts;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  // Hard 3D extrusion
  for (let i = extrude; i >= 1; i--) {
    ctx.strokeStyle = extrudeColor;
    ctx.lineWidth = strokeWidth;
    ctx.strokeText(text, x, y + i);
    ctx.fillStyle = extrudeColor;
    ctx.fillText(text, x, y + i);
  }
  // Crisp outer outline
  ctx.strokeStyle = stroke;
  ctx.lineWidth = strokeWidth;
  ctx.strokeText(text, x, y);

  // Glossy vertical gradient fill
  const metrics = ctx.measureText(text);
  const h = (metrics.actualBoundingBoxAscent || 36) + (metrics.actualBoundingBoxDescent || 8);
  const g = ctx.createLinearGradient(x, y - h, x, y + 6);
  g.addColorStop(0, fillTop);
  g.addColorStop(1, fillBot);
  ctx.fillStyle = g;
  ctx.fillText(text, x, y);

  // Optional energy gleam sweep
  if (sheenX !== null) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(sheenX - 48, y - h - 10, 96, h + 30);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillText(text, x, y);
    ctx.restore();
  }
  ctx.restore();
}

export function drawPill(ctx, x, y, w, h, text, bg = 'rgba(15,23,42,0.86)', border = '#00B06F', textColor = '#FFFFFF', font = 'bold 12px "Segoe UI", Arial, sans-serif') {
  ctx.save();
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
  ctx.restore();
}

export function drawSparkle(ctx, x, y, r, color = '#FFD84D', alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : r * 0.28;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawHudCorners(ctx, w, h, pad = 12, len = 18, color = 'rgba(255,255,255,0.55)', lw = 2.5) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  const corners = [
    [pad, pad + len, pad, pad, pad + len, pad],
    [w - pad - len, pad, w - pad, pad, w - pad, pad + len],
    [pad, h - pad - len, pad, h - pad, pad + len, h - pad],
    [w - pad - len, h - pad, w - pad, h - pad, w - pad, h - pad - len],
  ];
  for (const [x1, y1, x2, y2, x3, y3] of corners) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.stroke();
  }
  ctx.restore();
}

/* -------------------------------------------------------------------------- */
/* Default Lighting Setup                                                     */
/* -------------------------------------------------------------------------- */
export function setupDayLighting(scene, sunPos = [16, 26, 18], sunHex = 0xfff7e6, sunInt = 2.0, skyHex = 0x99d9ff, groundHex = 0x4b7f52) {
  const hemi = new THREE.HemisphereLight(skyHex, groundHex, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(sunHex, sunInt);
  sun.position.set(...sunPos);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 85;
  const d = 22;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x60a5fa, 0.45);
  rim.position.set(-14, 8, -14);
  scene.add(rim);
  return { hemi, sun, rim };
}
