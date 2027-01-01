import * as THREE from 'three';
import {
  createAvatar,
  createBlockyTree,
  createCloud,
  createCoin,
  createFloatingIsland,
  createGem,
  createRoundedBox,
  createSignpost,
  createSkyDome,
  createSpawnPad,
  drawHudCorners,
  drawOutlinedText,
  drawPill,
  drawSparkle,
  makePlasticMat,
  setupDayLighting,
} from './common.js';

/* ========================================================================== */
/* PLAYER JOURNEY — EDUCATION PROGRESSION ADVENTURE MAP (880×290)             */
/* ========================================================================== */
export function buildJourneyScene() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x93c5fd, 0.008);
  scene.add(createSkyDome('#1E6CE0', '#5CC8FF', '#E0F2FE'));
  setupDayLighting(scene, [12, 22, 16], 0xfff8e6, 2.2, 0xa8e0ff, 0x2f855a);

  const camera = new THREE.PerspectiveCamera(36, 880 / 290, 0.5, 260);
  camera.position.set(0, 5.4, 18.8);
  camera.lookAt(0, 2.1, -0.8);

  // 4 progressive floating checkpoint islands!
  const stages = [
    [-9.6, 0.0, 0, '#22C55E', 'STAGE 1', 'FOUNDATIONS', '#F5B700'],
    [-3.2, 1.0, -0.6, '#10B981', 'B.TECH CSE', 'MLRIT HYD', '#00E096'],
    [3.2, 1.9, -0.2, '#0EA5E9', 'FULL STACK', 'WEB & APIS', '#38BDF8'],
    [9.6, 2.8, -0.8, '#8B5CF6', 'AI & AUTO', 'NEXT QUEST', '#C084FC'],
  ];
  const islands = [];
  for (const [x, y, z, col, t1, t2, accent] of stages) {
    const isl = createFloatingIsland(4.4, 3.8, 1.5, col, '#7C5230');
    isl.position.set(x, y, z);
    const sp = createSignpost(t1, t2, accent);
    sp.position.set(0, 0.45, -1.05);
    sp.scale.setScalar(0.84);
    isl.add(sp);
    scene.add(isl);
    islands.push(isl);
  }

  // Highlighted subtle glowing halo ring at B.Tech stage (behind sign, never obscuring text!)
  const btechBeacon = new THREE.Mesh(
    new THREE.TorusGeometry(1.9, 0.08, 8, 32),
    makePlasticMat('#00E096', { emissive: 0x00e096, emissiveIntensity: 0.9 })
  );
  btechBeacon.rotation.x = Math.PI / 2;
  btechBeacon.position.set(-3.2, 1.5, -0.6);
  scene.add(btechBeacon);

  // Connecting stepping-stones & coins between islands
  const coins = [];
  for (let i = 0; i < 3; i++) {
    const a = stages[i];
    const b = stages[i + 1];
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2 + 0.2;
    const mz = (a[2] + b[2]) / 2;
    const stone = new THREE.Mesh(createRoundedBox(1.5, 0.38, 1.5, 0.1, 1), makePlasticMat('#FDE68A', { studs: true, repeatX: 1, repeatY: 1, roughness: 0.35 }));
    stone.position.set(mx, my, mz);
    stone.castShadow = true;
    scene.add(stone);

    const coin = createCoin(0.6);
    coin.position.set(mx, my + 1.45, mz);
    scene.add(coin);
    coins.push({ m: coin, baseY: my + 1.45, ph: i * 1.4 });
  }

  // Goal crystal on Stage 4 (offset right so sign stays crystal clear!)
  const goalGem = createGem('#FFD84D', 0.95);
  goalGem.position.set(11.1, 5.2, -0.6);
  scene.add(goalGem);

  // Small decorative clouds & tree (offset left away from Stage 1 sign!)
  const t1 = createBlockyTree(0.5); t1.position.set(-11.4, 0.4, -1.2); scene.add(t1);
  const c1 = createCloud(1.0); c1.position.set(-7.5, 6.2, -8.5); scene.add(c1);
  const c2 = createCloud(1.1); c2.position.set(4.5, 7.0, -9.5); scene.add(c2);

  // Traveler Mirza hopping along the progression path!
  const traveler = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#00E096',
    shirtText: '</>',
    hairStyle: 'developer',
    headphones: true,
    backpack: true,
    backpackColor: '#F5B700',
    expr: 'excited',
    scale: 0.72,
  });
  scene.add(traveler.root);

  function update(u) {
    const a = u * Math.PI * 2;
    // Smooth loop back and forth along checkpoints 1 → 2 → 3 → 4
    const prog = (Math.sin(a - Math.PI / 2) + 1) / 2; // 0..1..0
    const tx = -9.6 + prog * 19.2;
    const baseY = 0.45 + prog * 2.8;
    const hop = Math.abs(Math.sin(a * 4)) * 0.95;
    traveler.root.position.set(tx, baseY + hop, 0.35);
    traveler.root.rotation.y = Math.cos(a - Math.PI / 2) >= 0 ? Math.PI / 2 : -Math.PI / 2;
    traveler.legL.rotation.x = Math.sin(a * 4) * 0.55;
    traveler.legR.rotation.x = -Math.sin(a * 4) * 0.55;
    traveler.armL.rotation.x = -Math.sin(a * 4) * 0.5;
    traveler.armR.rotation.x = Math.sin(a * 4) * 0.5;

    coins.forEach(({ m, baseY: by, ph }) => {
      m.rotation.y = a * 2 + ph;
      m.position.y = by + Math.sin(a * 2 + ph) * 0.22;
    });
    goalGem.rotation.y = -a;
    goalGem.position.y = 5.2 + Math.sin(a * 2) * 0.28;
    c1.position.x = -7.5 + Math.sin(a) * 1.4;
    c2.position.x = 4.5 + Math.cos(a) * 1.4;
  }

  function drawOverlay(ctx, w, h, u) {
    drawPill(ctx, 16, 14, 178, 26, 'ADVENTURE PROGRESSION', 'rgba(15,23,42,0.85)', '#F5B700', '#FFD84D', 'bold 10.5px "Segoe UI", sans-serif');
    // Clean milestone pill strip along bottom so every stage reads crystal clear!
    const bar = [
      ['1', 'CORE FOUNDATIONS', '#F5B700'],
      ['2', 'B.TECH CSE (DS) • MLRIT', '#00E096'],
      ['3', 'FULL STACK & APIS', '#38BDF8'],
      ['4', 'AI & AUTOMATION', '#C084FC'],
    ];
    const bw = 200;
    const gap = 14;
    let bx = (w - (bw * 4 + gap * 3)) / 2;
    for (const [num, lbl, col] of bar) {
      drawPill(ctx, bx, h - 40, bw, 28, `STAGE ${num} • ${lbl}`, 'rgba(15,23,42,0.88)', col, '#F8FAFC', 'bold 10px "Segoe UI", sans-serif');
      bx += bw + gap;
    }
    drawHudCorners(ctx, w, h, 8, 14, 'rgba(255,255,255,0.55)', 2);
    drawSparkle(ctx, w - 38, 32, 7 + Math.sin(u * Math.PI * 4) * 2.5, '#FFD84D', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 880, height: 290 };
}

/* ========================================================================== */
/* CONTACT — JOIN MY WORLD MULTIPLAYER LOBBY (880×290)                        */
/* ========================================================================== */
export function buildLobbyScene() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x4c1d95, 0.011);
  scene.add(createSkyDome('#1E1B4B', '#7C3AED', '#FB923C'));
  const hemi = new THREE.HemisphereLight(0xfde68a, 0x312e81, 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffedd5, 2.0);
  sun.position.set(10, 14, 14);
  sun.castShadow = true;
  scene.add(sun);
  const glow = new THREE.PointLight(0x00e096, 2.8, 22);
  glow.position.set(0, 2.8, 0);
  scene.add(glow);

  const camera = new THREE.PerspectiveCamera(40, 880 / 290, 0.5, 260);
  camera.position.set(0, 4.9, 15.6);
  camera.lookAt(0, 2.3, 0);

  // Lobby tiled plaza baseplate
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(50, 1.5, 36),
    makePlasticMat('#1E293B', { studs: true, repeatX: 20, repeatY: 14, roughness: 0.42 })
  );
  floor.position.set(0, -0.75, -2);
  floor.receiveShadow = true;
  scene.add(floor);

  // Glowing emerald JOIN spawn pad & portal arch center!
  const spawn = createSpawnPad(2.5, '#00E096');
  spawn.position.set(0, 0.02, -0.8);
  scene.add(spawn);

  const portalRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.28, 12, 36, Math.PI),
    makePlasticMat('#00E096', { emissive: 0x00b06f, emissiveIntensity: 0.9, roughness: 0.18 })
  );
  portalRing.position.set(0, 0.4, -2.5);
  scene.add(portalRing);

  const portalInner = new THREE.Mesh(
    new THREE.CircleGeometry(2.52, 32, 0, Math.PI),
    makePlasticMat('#38BDF8', { emissive: 0x00a2ff, emissiveIntensity: 0.7, transparent: true, opacity: 0.5 })
  );
  portalInner.position.set(0, 0.4, -2.5);
  scene.add(portalInner);

  // Floating decorative coins & gems around lobby
  const coins = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const c = createCoin(0.62);
    c.position.set(Math.cos(a) * 6.5, 2.2 + (i % 2) * 0.8, -1.5 + Math.sin(a) * 2.2);
    scene.add(c);
    coins.push({ m: c, baseY: c.position.y, ph: i });
  }

  // Rising glowing sparkles (floating mini cubes!)
  const sparks = [];
  const spCols = ['#00E096', '#38BDF8', '#FFD84D', '#C084FC'];
  for (let i = 0; i < 10; i++) {
    const s = new THREE.Mesh(createRoundedBox(0.28, 0.28, 0.28, 0.05, 1), makePlasticMat(spCols[i % 4], { emissive: spCols[i % 4], emissiveIntensity: 0.9 }));
    scene.add(s);
    sparks.push({ m: s, x: -7 + i * 1.55, z: -2.4 + (i % 3) * 1.2, ph: i * 0.1 });
  }

  // Mirza welcoming visitors right beside the portal!
  const mirza = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#00E096',
    shirtText: '</>',
    hairStyle: 'developer',
    headphones: true,
    expr: 'excited',
    scale: 1.0,
  });
  mirza.root.position.set(-2.6, 0.05, 1.3);
  mirza.root.rotation.y = 0.28;
  scene.add(mirza.root);

  // Two welcoming multiplayer friends on right!
  const friend1 = createAvatar({
    skin: '#F4C28E',
    shirt: '#F59E0B',
    shirtAccent: '#FFFFFF',
    shirtText: 'HI!',
    shirtStyle: 'tee',
    hairStyle: 'cap',
    capColor: '#8B5CF6',
    expr: 'smile',
    scale: 0.88,
  });
  friend1.root.position.set(2.9, 0.05, 1.0);
  friend1.root.rotation.y = -0.35;
  scene.add(friend1.root);

  const friend2 = createAvatar({
    skin: '#C68642',
    shirt: '#8B5CF6',
    shirtAccent: '#38BDF8',
    shirtText: 'GG',
    shirtStyle: 'hoodie',
    hairStyle: 'spiky',
    expr: 'excited',
    scale: 0.84,
  });
  friend2.root.position.set(5.4, 0.05, -0.4);
  friend2.root.rotation.y = -0.5;
  scene.add(friend2.root);

  // Cozy lobby glowing lanterns framing the plaza!
  for (const lx of [-8.2, 8.2]) {
    const post = new THREE.Mesh(createRoundedBox(0.32, 3.6, 0.32, 0.05, 1), makePlasticMat('#334155', { roughness: 0.4 }));
    post.position.set(lx, 1.8, -1.6);
    scene.add(post);
    const bulb = new THREE.Mesh(createRoundedBox(0.85, 0.72, 0.85, 0.16, 1), makePlasticMat('#FFE066', { emissive: 0xf5b700, emissiveIntensity: 0.9 }));
    bulb.position.set(lx, 3.85, -1.6);
    scene.add(bulb);
  }

  // Distant sunset clouds
  const cl1 = createCloud(1.3, '#FED7AA'); cl1.position.set(-10, 7.2, -12); scene.add(cl1);
  const cl2 = createCloud(1.2, '#DDD6FE'); cl2.position.set(10, 7.8, -14); scene.add(cl2);

  function update(u) {
    const a = u * Math.PI * 2;
    portalInner.material.emissiveIntensity = 0.55 + Math.sin(a * 2) * 0.25;
    mirza.bodyPivot.position.y = 1.32 + Math.abs(Math.sin(a * 2)) * 0.1;
    mirza.armR.rotation.z = 2.55 + Math.sin(a * 4) * 0.35;
    friend1.bodyPivot.position.y = 1.32 + Math.sin(a * 2 + 1) * 0.08;
    friend1.armL.rotation.z = -2.3 - Math.sin(a * 4) * 0.28;
    friend2.root.position.y = 0.05 + Math.abs(Math.sin(a * 2 + 0.6)) * 0.85;
    coins.forEach(({ m, baseY, ph }) => {
      m.rotation.y = a * 2 + ph;
      m.position.y = baseY + Math.sin(a * 2 + ph) * 0.25;
    });
    sparks.forEach(({ m, x, z, ph }) => {
      const t = (u + ph) % 1;
      m.position.set(x, 0.4 + t * 5.2, z);
      m.rotation.y = a * 2 + ph;
      m.scale.setScalar(Math.sin(t * Math.PI));
    });
    cl1.position.x = -10 + Math.sin(a) * 1.5;
    cl2.position.x = 10 + Math.cos(a) * 1.5;
  }

  function drawOverlay(ctx, w, h, u) {
    const a = u * Math.PI * 2;
    const topWash = ctx.createLinearGradient(0, 0, 0, 108);
    topWash.addColorStop(0, 'rgba(15,23,42,0.72)');
    topWash.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = topWash; ctx.fillRect(0, 0, w, 108);

    drawOutlinedText(ctx, 'READY TO BUILD SOMETHING?', w / 2, 54, {
      font: '900 32px "Arial Black", "Segoe UI", sans-serif',
      fillTop: '#FFFFFF',
      fillBot: '#FFE066',
      stroke: '#0F172A',
      strokeWidth: 7,
      extrude: 4,
      extrudeColor: '#4C1D95',
      align: 'center',
    });
    drawPill(ctx, w / 2 - 110, 68, 220, 24, '●  MULTIPLAYER LOBBY  •  OPEN', 'rgba(15,23,42,0.85)', '#00E096', '#39D98A', 'bold 10.5px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 14, 'rgba(57,217,138,0.6)', 2);
    drawSparkle(ctx, 118, 46, 7 + Math.sin(a * 2) * 2.5, '#FFD84D', 0.9);
    drawSparkle(ctx, w - 118, 46, 7 + Math.cos(a * 2) * 2.5, '#39D98A', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 880, height: 290 };
}
