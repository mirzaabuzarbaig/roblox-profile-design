import * as THREE from 'three';
import {
  createAvatar,
  createCloud,
  createCoin,
  createFloatingIsland,
  createGem,
  createPalmTree,
  createRoundedBox,
  createScreenPanel,
  createSkyDome,
  drawHudCorners,
  drawOutlinedText,
  drawPill,
  drawSparkle,
  makePlasticMat,
  setupDayLighting,
} from './common.js';

/* ========================================================================== */
/* PROJECT 1: VOYA AI — TRAVEL ADVENTURE WORLD (520×300)                      */
/* ========================================================================== */
export function buildProjectVoya() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x7dd3fc, 0.018);
  scene.add(createSkyDome('#0284C7', '#38BDF8', '#FEF08A'));
  setupDayLighting(scene, [14, 20, 12], 0xfff7dc, 2.2, 0xa5f3fc, 0x0e7490);

  const camera = new THREE.PerspectiveCamera(42, 520 / 300, 0.5, 260);
  camera.position.set(0, 6.2, 13.8);
  camera.lookAt(0, 1.8, -0.5);

  // Sparkling turquoise ocean base
  const ocean = new THREE.Mesh(
    new THREE.BoxGeometry(50, 1.2, 42),
    makePlasticMat('#00B4D8', { roughness: 0.14, metalness: 0.18, emissive: 0x0077b6, emissiveIntensity: 0.14 })
  );
  ocean.position.set(0, -1.6, -4);
  ocean.receiveShadow = true;
  scene.add(ocean);

  // Tropical destination floating island
  const beach = createFloatingIsland(10.6, 7.6, 1.6, '#FDE68A', '#D97706');
  beach.position.set(0, -0.4, 0);
  scene.add(beach);

  const grassHill = new THREE.Mesh(createRoundedBox(6.8, 1.1, 4.8, 0.25, 2), makePlasticMat('#22C55E', { studs: true, repeatX: 4, repeatY: 3, roughness: 0.42 }));
  grassHill.position.set(-1.1, 0.55, -0.8);
  grassHill.receiveShadow = true;
  grassHill.castShadow = true;
  scene.add(grassHill);

  // Palm trees & miniature iconic arch landmark
  const p1 = createPalmTree(0.95); p1.position.set(-3.4, 0.9, -1.3); scene.add(p1);
  const p2 = createPalmTree(0.75); p2.position.set(3.4, 0.05, -1.6); scene.add(p2);

  // Cute stylized destination arch/tower on hill
  const lmMat = makePlasticMat('#F59E0B', { roughness: 0.35 });
  const leg1 = new THREE.Mesh(createRoundedBox(0.5, 2.5, 0.5, 0.06, 1), lmMat); leg1.position.set(-1.0, 2.2, -1.4); leg1.castShadow = true; scene.add(leg1);
  const leg2 = leg1.clone(); leg2.position.x = 0.6; scene.add(leg2);
  const topArch = new THREE.Mesh(createRoundedBox(2.2, 0.55, 0.7, 0.08, 1), makePlasticMat('#FBBF24', { roughness: 0.3 })); topArch.position.set(-0.2, 3.45, -1.4); topArch.castShadow = true; scene.add(topArch);

  // Giant tilted travel map board!
  const mapPanel = createScreenPanel(2.9, 1.85, (ctx, w, h) => {
    ctx.fillStyle = '#FEF3C7'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38BDF8'; ctx.fillRect(16, 16, w - 32, h - 32);
    ctx.fillStyle = '#4ADE80';
    ctx.beginPath(); ctx.roundRect(42, 48, 170, 140, 28); ctx.fill();
    ctx.beginPath(); ctx.roundRect(275, 110, 185, 150, 28); ctx.fill();
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 10; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(130, 125); ctx.quadraticCurveTo(250, 40, 365, 180); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#EF4444';
    ctx.beginPath(); ctx.arc(130, 125, 16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(365, 180, 16, 0, Math.PI * 2); ctx.fill();
  }, 0.28);
  mapPanel.position.set(2.55, 1.85, 0.5);
  mapPanel.rotation.y = -0.5;
  scene.add(mapPanel);

  // Floating glowing red/gold location pins!
  const pins = [];
  const pinCoords = [[-2.0, 2.7, 0.8], [0.8, 3.9, -1.4], [3.6, 2.1, 1.9]];
  for (const [x, y, z] of pinCoords) {
    const pin = new THREE.Group();
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 14), makePlasticMat('#FF5E5B', { emissive: 0xef4444, emissiveIntensity: 0.45, roughness: 0.2 }));
    head.position.y = 0.55;
    pin.add(head);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 12), makePlasticMat('#FF5E5B', { roughness: 0.25 }));
    tip.rotation.x = Math.PI;
    tip.position.y = 0.16;
    pin.add(tip);
    pin.position.set(x, y, z);
    scene.add(pin);
    pins.push({ mesh: pin, baseY: y, ph: x });
  }

  // Cute blocky flying airplane!
  const plane = new THREE.Group();
  const fuselage = new THREE.Mesh(createRoundedBox(0.85, 0.72, 2.2, 0.14, 2), makePlasticMat('#FFFFFF', { roughness: 0.28 }));
  plane.add(fuselage);
  const stripe = new THREE.Mesh(createRoundedBox(0.88, 0.22, 1.8, 0.04, 1), makePlasticMat('#00A2FF', { roughness: 0.3 }));
  plane.add(stripe);
  const wings = new THREE.Mesh(createRoundedBox(3.4, 0.16, 0.8, 0.04, 1), makePlasticMat('#00A2FF', { roughness: 0.3 }));
  wings.position.set(0, -0.05, 0.15);
  plane.add(wings);
  const tail = new THREE.Mesh(createRoundedBox(0.18, 0.85, 0.75, 0.04, 1), makePlasticMat('#FF5E5B', { roughness: 0.3 }));
  tail.position.set(0, 0.5, -0.85);
  plane.add(tail);
  const prop = new THREE.Mesh(createRoundedBox(1.1, 0.14, 0.1, 0.02, 1), makePlasticMat('#F5B700', { roughness: 0.2 }));
  prop.position.set(0, 0, 1.18);
  plane.add(prop);
  plane.scale.setScalar(0.82);
  scene.add(plane);

  // Explorer avatar waving happily!
  const explorer = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#F5B700',
    shirtText: 'FLY',
    shirtStyle: 'vest',
    backpack: true,
    backpackColor: '#FF5E5B',
    hairStyle: 'cap',
    capColor: '#1E293B',
    expr: 'excited',
    scale: 0.88,
  });
  explorer.root.position.set(-1.3, 0.12, 2.0);
  explorer.root.rotation.y = 0.25;
  scene.add(explorer.root);

  const cloudA = createCloud(0.85); cloudA.position.set(-6.5, 5.2, -5.5); scene.add(cloudA);
  const cloudB = createCloud(0.75); cloudB.position.set(5.5, 4.9, -6.0); scene.add(cloudB);

  function update(u) {
    const a = u * Math.PI * 2;
    // Plane smoothly orbits around destination island!
    const px = Math.cos(a) * 5.2;
    const pz = Math.sin(a) * 3.1 - 0.8;
    plane.position.set(px, 4.9 + Math.sin(a * 2) * 0.45, pz);
    plane.rotation.y = -a;
    plane.rotation.z = -0.25;
    prop.rotation.z = a * 12;

    pins.forEach(({ mesh, baseY, ph }) => {
      mesh.position.y = baseY + Math.sin(a * 2 + ph) * 0.3;
      mesh.rotation.y = a;
    });
    explorer.bodyPivot.position.y = 1.32 + Math.abs(Math.sin(a * 2)) * 0.12;
    explorer.armR.rotation.z = 2.4 + Math.sin(a * 4) * 0.3;
    cloudA.position.x = -6.5 + Math.sin(a) * 1.1;
    cloudB.position.x = 5.5 + Math.cos(a) * 1.1;
  }

  function drawOverlay(ctx, w, h, u) {
    const bg = ctx.createLinearGradient(0, h - 68, 0, h);
    bg.addColorStop(0, 'rgba(12, 24, 48, 0)');
    bg.addColorStop(1, 'rgba(12, 24, 48, 0.82)');
    ctx.fillStyle = bg; ctx.fillRect(0, h - 68, w, 68);
    drawPill(ctx, 14, 14, 114, 24, 'EXPERIENCE 01', 'rgba(15,23,42,0.86)', '#00A2FF', '#7DD3FC', 'bold 10.5px "Segoe UI", sans-serif');
    drawOutlinedText(ctx, 'VOYA AI', 18, h - 18, {
      font: '900 28px "Arial Black", "Segoe UI", sans-serif',
      fillTop: '#FFFFFF', fillBot: '#BAE6FD', stroke: '#0F172A', strokeWidth: 6, extrude: 3,
    });
    drawPill(ctx, w - 122, h - 42, 108, 26, 'TRAVEL WORLD', 'rgba(0,162,255,0.28)', '#38BDF8', '#FFFFFF', 'bold 10px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(125,211,252,0.65)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.sin(u * Math.PI * 4) * 2, '#FFD84D', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 520, height: 300 };
}

/* ========================================================================== */
/* PROJECT 2: AGENTIC RAG SCHEDULE ASSISTANT — AI LAB (520×300)               */
/* ========================================================================== */
export function buildProjectRag() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#0F172A', '#1E1B4B', '#312E81'));
  const hemi = new THREE.HemisphereLight(0xa78bfa, 0x0f172a, 1.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xe0f2fe, 1.85);
  key.position.set(10, 14, 12);
  key.castShadow = true;
  scene.add(key);
  const pt = new THREE.PointLight(0x38bdf8, 2.2, 18);
  pt.position.set(0, 4, 2);
  scene.add(pt);

  const camera = new THREE.PerspectiveCamera(40, 520 / 300, 0.5, 260);
  camera.position.set(0.3, 5.2, 12.2);
  camera.lookAt(0, 1.9, 0);

  const labFloor = createFloatingIsland(11.4, 8.2, 1.8, '#1E293B', '#0F172A');
  labFloor.position.set(0, -0.45, 0);
  scene.add(labFloor);

  // Back curved research glass wall
  const wall = new THREE.Mesh(
    createRoundedBox(10.8, 4.6, 0.25, 0.12, 1),
    makePlasticMat('#3730A3', { transparent: true, opacity: 0.52, emissive: 0x4f46e5, emissiveIntensity: 0.35 })
  );
  wall.position.set(0, 2.2, -3.5);
  scene.add(wall);

  // Central AI schedule screen panel (holographic!)
  const calPanel = createScreenPanel(3.1, 2.05, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8B5CF6'; ctx.fillRect(0, 0, w, 46);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 26px "Segoe UI", sans-serif';
    ctx.fillText('AI SCHEDULE • RAG', 18, 32);
    // Mini calendar blocks
    const rows = [
      ['#38BDF8', '09:00  RAG Sync'],
      ['#39D98A', '11:30  Lab Review'],
      ['#FFD84D', '14:00  Agent Task'],
      ['#C084FC', '16:30  Deploy Check'],
    ];
    rows.forEach(([c, t], i) => {
      ctx.fillStyle = c; ctx.fillRect(24, 68 + i * 56, 18, 38);
      ctx.fillStyle = '#1E293B'; ctx.fillRect(46, 68 + i * 56, 440, 38);
      ctx.fillStyle = '#F8FAFC'; ctx.font = 'bold 22px Consolas, monospace'; ctx.fillText(t, 60, 95 + i * 56);
    });
  }, 0.78);
  calPanel.position.set(0.55, 2.75, -1.6);
  scene.add(calPanel);

  // Stacked glowing ChromaDB vector data-blocks on right!
  const dbBlocks = [];
  const dbCols = ['#00A2FF', '#8B5CF6', '#39D98A', '#FFD84D'];
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(
      createRoundedBox(1.15, 0.56, 1.15, 0.1, 1),
      makePlasticMat(dbCols[i], { emissive: dbCols[i], emissiveIntensity: 0.45, roughness: 0.2 })
    );
    b.position.set(3.8, 0.55 + i * 0.78, -0.1);
    b.castShadow = true;
    scene.add(b);
    dbBlocks.push({ m: b, baseY: 0.55 + i * 0.78 });
  }

  // Animated data packets zipping between AI screen & ChromaDB stack!
  const packets = [];
  for (let i = 0; i < 3; i++) {
    const pkt = createGem('#38BDF8', 0.48);
    scene.add(pkt);
    packets.push({ m: pkt, ph: i / 3 });
  }

  // Cute glowing AI assistant hover-bot
  const aiBot = new THREE.Group();
  const bHead = new THREE.Mesh(createRoundedBox(1.0, 0.85, 0.9, 0.18, 2), makePlasticMat('#E2E8F0', { roughness: 0.25 }));
  aiBot.add(bHead);
  const bFace = new THREE.Mesh(createRoundedBox(0.78, 0.42, 0.1, 0.06, 1), makePlasticMat('#0F172A', { roughness: 0.15 }));
  bFace.position.z = 0.44;
  aiBot.add(bFace);
  for (const s of [-0.18, 0.18]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), makePlasticMat('#38BDF8', { emissive: 0x38bdf8, emissiveIntensity: 1.0 }));
    eye.position.set(s, 0.02, 0.5);
    aiBot.add(eye);
  }
  aiBot.position.set(-1.75, 3.65, -0.45);
  scene.add(aiBot);

  // Roblox character interacting with terminal & AI bot
  const userAvatar = createAvatar({
    skin: '#F4C28E',
    shirt: '#8B5CF6',
    shirtAccent: '#39D98A',
    shirtText: 'RAG',
    shirtStyle: 'hoodie',
    hairStyle: 'developer',
    headphones: true,
    expr: 'smile',
    scale: 0.9,
  });
  userAvatar.root.position.set(-3.1, 0.05, 1.35);
  userAvatar.root.rotation.y = 0.82;
  scene.add(userAvatar.root);

  function update(u) {
    const a = u * Math.PI * 2;
    calPanel.position.y = 2.75 + Math.sin(a) * 0.12;
    aiBot.position.y = 3.65 + Math.sin(a * 2) * 0.24;
    aiBot.rotation.y = 0.25 + Math.sin(a) * 0.22;
    dbBlocks.forEach(({ m, baseY }, i) => {
      m.position.y = baseY + Math.sin(a * 2 + i * 0.8) * 0.08;
      m.material.emissiveIntensity = 0.35 + Math.max(0, Math.sin(a * 2 - i * 1.1)) * 0.65;
    });
    packets.forEach(({ m, ph }) => {
      const t = (u + ph) % 1;
      m.position.set(1.7 + t * 1.8, 2.4 + Math.sin(t * Math.PI) * 0.85, -1.2 + t * 1.1);
      m.rotation.y = a * 3;
    });
    userAvatar.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.06;
    userAvatar.armR.rotation.x = -1.1 + Math.sin(a * 2) * 0.22;
  }

  function drawOverlay(ctx, w, h, u) {
    const bg = ctx.createLinearGradient(0, h - 68, 0, h);
    bg.addColorStop(0, 'rgba(15, 23, 42, 0)');
    bg.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
    ctx.fillStyle = bg; ctx.fillRect(0, h - 68, w, 68);
    drawPill(ctx, 14, 14, 114, 24, 'EXPERIENCE 02', 'rgba(15,23,42,0.88)', '#8B5CF6', '#C084FC', 'bold 10.5px "Segoe UI", sans-serif');
    drawOutlinedText(ctx, 'AGENTIC RAG', 18, h - 18, {
      font: '900 26px "Arial Black", "Segoe UI", sans-serif',
      fillTop: '#FFFFFF', fillBot: '#DDD6FE', stroke: '#0F172A', strokeWidth: 6, extrude: 3,
    });
    drawPill(ctx, w - 102, h - 42, 88, 26, 'AI LAB', 'rgba(139,92,246,0.3)', '#C084FC', '#FFFFFF', 'bold 10px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(192,132,252,0.65)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.cos(u * Math.PI * 4) * 2, '#38BDF8', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 520, height: 300 };
}

/* ========================================================================== */
/* PROJECT 3: FOODFORALL — DISTRIBUTION MANAGEMENT SIM (520×300)              */
/* ========================================================================== */
export function buildProjectFoodForAll() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#0F766E', '#14B8A6', '#FEF3C7'));
  setupDayLighting(scene, [12, 18, 14], 0xfff8e1, 2.1, 0xccfbf1, 0x78350f);

  const camera = new THREE.PerspectiveCamera(40, 520 / 300, 0.5, 260);
  camera.position.set(0.4, 5.4, 12.6);
  camera.lookAt(0, 1.7, 0);

  // Clean management-sim platform
  const floor = createFloatingIsland(11.6, 8.4, 1.8, '#E2E8F0', '#475569');
  floor.position.set(0, -0.45, 0);
  scene.add(floor);

  // Safety teal floor stripe
  const stripe = new THREE.Mesh(createRoundedBox(9.2, 0.08, 1.5, 0.05, 1), makePlasticMat('#00B06F', { roughness: 0.45 }));
  stripe.position.set(0, 0.04, 1.3);
  scene.add(stripe);

  // Stocked Inventory Shelf unit (left-back)
  const shelf = new THREE.Group();
  shelf.position.set(-3.1, 0, -1.5);
  const frameMat = makePlasticMat('#334155', { roughness: 0.4 });
  for (const sx of [-1.45, 1.45]) {
    const post = new THREE.Mesh(createRoundedBox(0.24, 3.6, 1.2, 0.04, 1), frameMat);
    post.position.set(sx, 1.8, 0);
    post.castShadow = true;
    shelf.add(post);
  }
  const crateCols = ['#F59E0B', '#00B06F', '#00A2FF', '#EF4444'];
  for (let row = 0; row < 3; row++) {
    const board = new THREE.Mesh(createRoundedBox(3.1, 0.16, 1.3, 0.03, 1), frameMat);
    board.position.y = 0.6 + row * 1.15;
    shelf.add(board);
    for (let col = 0; col < 3; col++) {
      const box = new THREE.Mesh(
        createRoundedBox(0.76, 0.68, 0.84, 0.06, 1),
        makePlasticMat(crateCols[(row + col) % crateCols.length], { roughness: 0.45 })
      );
      box.position.set(-0.92 + col * 0.92, 1.04 + row * 1.15, 0);
      box.castShadow = true;
      shelf.add(box);
    }
  }
  scene.add(shelf);

  // Animated Data & Prediction Dashboard screen (right-back)
  const dash = createScreenPanel(3.4, 2.0, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00B06F'; ctx.fillRect(0, 0, w, 44);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px "Segoe UI", sans-serif';
    ctx.fillText('DISTRIBUTION • FORECAST', 18, 30);
    const bars = [120, 170, 145, 200, 185, 225];
    bars.forEach((bh, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#00E096' : '#00A2FF';
      ctx.fillRect(36 + i * 74, 282 - bh, 50, bh);
    });
    ctx.strokeStyle = '#FFD84D'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(60, 165); ctx.lineTo(135, 118); ctx.lineTo(285, 92); ctx.lineTo(430, 58); ctx.stroke();
  }, 0.68);
  dash.position.set(2.55, 2.6, -1.9);
  dash.rotation.y = -0.22;
  scene.add(dash);

  // Resource Distribution Conveyor Belt!
  const belt = new THREE.Mesh(createRoundedBox(6.8, 0.56, 1.32, 0.08, 1), makePlasticMat('#1E293B', { roughness: 0.55 }));
  belt.position.set(0.3, 0.35, 1.3);
  belt.castShadow = true;
  scene.add(belt);
  const crates = [];
  for (let i = 0; i < 4; i++) {
    const c = new THREE.Mesh(
      createRoundedBox(0.76, 0.64, 0.76, 0.06, 1),
      makePlasticMat(crateCols[i], { studs: true, repeatX: 1, repeatY: 1, roughness: 0.4 })
    );
    c.castShadow = true;
    scene.add(c);
    crates.push({ m: c, ph: i / 4 });
  }

  // Manager character overseeing operations
  const mgr = createAvatar({
    skin: '#C68642',
    shirt: '#00B06F',
    shirtAccent: '#F5B700',
    shirtText: 'OPS',
    shirtStyle: 'vest',
    hairStyle: 'cap',
    capColor: '#F59E0B',
    expr: 'smile',
    scale: 0.88,
  });
  mgr.root.position.set(-0.35, 0.05, -0.35);
  mgr.root.rotation.y = 0.22;
  scene.add(mgr.root);

  // Friendly recipient/helper character at end of conveyor
  const helper = createAvatar({
    skin: '#F4C28E',
    shirt: '#00A2FF',
    shirtAccent: '#FFFFFF',
    shirtText: '★',
    shirtStyle: 'tee',
    hairStyle: 'bob',
    expr: 'excited',
    scale: 0.82,
  });
  helper.root.position.set(4.15, 0.05, 1.35);
  helper.root.rotation.y = -1.2;
  scene.add(helper.root);

  function update(u) {
    const a = u * Math.PI * 2;
    crates.forEach(({ m, ph }) => {
      const t = (u + ph) % 1;
      m.position.set(-2.8 + t * 6.0, 0.96, 1.3);
      m.scale.setScalar(t < 0.08 ? t / 0.08 : t > 0.92 ? (1 - t) / 0.08 : 1.0);
    });
    mgr.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.06;
    mgr.armR.rotation.x = -0.8 + Math.sin(a * 2) * 0.25;
    helper.bodyPivot.position.y = 1.32 + Math.abs(Math.sin(a * 2)) * 0.09;
    helper.armL.rotation.x = -0.9 + Math.sin(a * 2) * 0.25;
  }

  function drawOverlay(ctx, w, h, u) {
    const bg = ctx.createLinearGradient(0, h - 68, 0, h);
    bg.addColorStop(0, 'rgba(15, 23, 42, 0)');
    bg.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
    ctx.fillStyle = bg; ctx.fillRect(0, h - 68, w, 68);
    drawPill(ctx, 14, 14, 114, 24, 'EXPERIENCE 03', 'rgba(15,23,42,0.86)', '#00B06F', '#39D98A', 'bold 10.5px "Segoe UI", sans-serif');
    drawOutlinedText(ctx, 'FOODFORALL', 18, h - 18, {
      font: '900 28px "Arial Black", "Segoe UI", sans-serif',
      fillTop: '#FFFFFF', fillBot: '#A7F3D0', stroke: '#0F172A', strokeWidth: 6, extrude: 3,
    });
    drawPill(ctx, w - 110, h - 42, 96, 26, 'SIMULATION', 'rgba(0,176,111,0.3)', '#39D98A', '#FFFFFF', 'bold 10px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(57,217,138,0.65)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.sin(u * Math.PI * 4) * 2, '#FFD84D', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 520, height: 300 };
}
