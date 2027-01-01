import * as THREE from 'three';
import {
  createAvatar,
  createBlockyTree,
  createCloud,
  createCoin,
  createFloatingIsland,
  createGem,
  createPalmTree,
  createRoundedBox,
  createScreenPanel,
  createSignpost,
  createSkyDome,
  createSpawnPad,
  drawHudCorners,
  drawOutlinedText,
  drawPill,
  drawSparkle,
  makePlasticMat,
  mulberry32,
  setupDayLighting,
} from './common.js';

/* ========================================================================== */
/* SCENE 1: HERO BANNER — WIDE CINEMATIC MULTIPLAYER ROBLOX WORLD (920×420)   */
/* ========================================================================== */
export function buildHeroScene() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x8ed6ff, 0.0115);
  scene.add(createSkyDome('#1E88E5', '#64B5F6', '#FFE6B3'));
  setupDayLighting(scene, [20, 28, 18], 0xfff5dc, 2.25, 0xa8e0ff, 0x3f8f51);

  const camera = new THREE.PerspectiveCamera(42, 920 / 420, 0.5, 260);
  camera.position.set(0.2, 9.2, 24.0);
  camera.lookAt(1.8, 3.6, -2.0);

  // Glowing golden sun disc in distant right sky
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
  );
  sunDisc.position.set(34, 22, -46);
  scene.add(sunDisc);

  // Main studded green baseplate
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(72, 2, 54),
    makePlasticMat('#27AE60', { studs: true, repeatX: 28, repeatY: 22, roughness: 0.45 })
  );
  ground.position.set(0, -1, -4);
  ground.receiveShadow = true;
  scene.add(ground);

  // Winding cream stone path
  const pathMat = makePlasticMat('#E5D3B3', { studs: true, repeatX: 2, repeatY: 2, roughness: 0.55 });
  const pathCoords = [
    [-2, 0.05, 8, 5, 4],
    [1.8, 0.05, 5.2, 4.4, 3.6],
    [5.2, 0.05, 2.4, 4.4, 3.6],
    [8.2, 0.05, -0.6, 4.4, 3.6],
    [10.2, 0.05, -3.8, 4.2, 3.4],
    [-5.8, 0.05, 5.8, 4.2, 3.4],
    [4.2, 0.05, 7.6, 3.8, 3.2],
  ];
  for (const [x, y, z, w, d] of pathCoords) {
    const tile = new THREE.Mesh(createRoundedBox(w, 0.16, d, 0.06, 1), pathMat);
    tile.position.set(x, y, z);
    tile.receiveShadow = true;
    scene.add(tile);
  }

  // Sparkling turquoise pond on lower-right foreground
  const pondBorder = new THREE.Mesh(createRoundedBox(7.2, 0.25, 4.6, 0.16, 1), makePlasticMat('#CBD5E1', { roughness: 0.5 }));
  pondBorder.position.set(13.6, 0.04, 6.2);
  pondBorder.receiveShadow = true;
  scene.add(pondBorder);
  const water = new THREE.Mesh(
    createRoundedBox(6.4, 0.22, 3.8, 0.14, 1),
    makePlasticMat('#00B4D8', { roughness: 0.12, metalness: 0.18, emissive: 0x0077b6, emissiveIntensity: 0.18, transparent: true, opacity: 0.88 })
  );
  water.position.set(13.6, 0.1, 6.2);
  scene.add(water);

  // Distant colorful low-poly blocky mountain ridge
  const rng = mulberry32(42);
  const mtnCols = ['#4EA8DE', '#56CFE1', '#3A86FF', '#2EC4B6'];
  for (let i = 0; i < 12; i++) {
    const w = 7 + rng() * 6;
    const h = 8 + rng() * 14;
    const m = new THREE.Mesh(
      createRoundedBox(w, h, 6 + rng() * 5, 0.25, 1),
      makePlasticMat(mtnCols[i % mtnCols.length], { roughness: 0.65 })
    );
    m.position.set(-28 + i * 6.2, h / 2 - 1.2, -26 - rng() * 10);
    scene.add(m);
    // Snow cap
    if (h > 13) {
      const cap = new THREE.Mesh(
        createRoundedBox(w * 0.72, 2.2, 5.2, 0.2, 1),
        makePlasticMat('#F8FAFC', { roughness: 0.55 })
      );
      cap.position.set(m.position.x, h - 1.8, m.position.z);
      scene.add(cap);
    }
  }

  // Dev Studio HQ Tower (center-back right)
  const tower = new THREE.Group();
  tower.position.set(11.4, 0, -9.8);
  const tBase = new THREE.Mesh(createRoundedBox(7.2, 5.4, 5.2, 0.18, 2), makePlasticMat('#F1F5F9', { studs: true, repeatX: 4, repeatY: 3, roughness: 0.38 }));
  tBase.position.y = 2.7;
  tBase.castShadow = true;
  tBase.receiveShadow = true;
  tower.add(tBase);
  const tTop = new THREE.Mesh(createRoundedBox(5.4, 4.6, 4.2, 0.18, 2), makePlasticMat('#00A2FF', { studs: true, repeatX: 3, repeatY: 2, roughness: 0.35 }));
  tTop.position.y = 7.4;
  tTop.castShadow = true;
  tower.add(tTop);
  const tRoof = new THREE.Mesh(createRoundedBox(6.1, 0.7, 4.8, 0.12, 1), makePlasticMat('#1E293B', { roughness: 0.35 }));
  tRoof.position.y = 9.95;
  tower.add(tRoof);
  // Roof glowing emerald beacon cube
  const beacon = new THREE.Mesh(createRoundedBox(1.2, 1.2, 1.2, 0.16, 2), makePlasticMat('#00E096', { emissive: 0x00b06f, emissiveIntensity: 0.85, roughness: 0.15 }));
  beacon.position.y = 11.4;
  tower.add(beacon);
  // Big glowing screen on tower facade
  const towerScreen = createScreenPanel(4.2, 2.5, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00B06F';
    ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Consolas, monospace';
    ctx.fillText('● DEV_WORLD.EXE', 18, 28);
    const lines = [
      ['#38BDF8', 'const world = build("RobloxDev");'],
      ['#39D98A', 'world.spawn(Mirza, "FullStack");'],
      ['#C084FC', 'world.launch(["VOYA AI","RAG"]);'],
      ['#FFD84D', 'status => ONLINE & BUILDING!'],
    ];
    lines.forEach(([col, txt], i) => {
      ctx.fillStyle = col;
      ctx.font = 'bold 22px Consolas, monospace';
      ctx.fillText(txt, 22, 92 + i * 54);
    });
  }, 0.6);
  towerScreen.position.set(0, 7.2, 2.15);
  tower.add(towerScreen);
  // Doorway + awning
  const door = new THREE.Mesh(createRoundedBox(2.2, 3.0, 0.3, 0.08, 1), makePlasticMat('#1E293B', { roughness: 0.3 }));
  door.position.set(0, 1.5, 2.62);
  tower.add(door);
  const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.5), makePlasticMat('#38BDF8', { emissive: 0x00a2ff, emissiveIntensity: 0.6 }));
  doorGlow.position.set(0, 1.5, 2.8);
  tower.add(doorGlow);
  for (let i = -2; i <= 2; i++) {
    const stripe = new THREE.Mesh(createRoundedBox(0.92, 0.32, 1.4, 0.04, 1), makePlasticMat(i % 2 === 0 ? '#FF5E5B' : '#FFFFFF', { roughness: 0.35 }));
    stripe.position.set(i * 0.92, 3.4, 3.1);
    stripe.rotation.x = 0.24;
    tower.add(stripe);
  }
  scene.add(tower);

  // Colorful Arcade / Game Kiosk (mid-center-back)
  const kiosk = new THREE.Group();
  kiosk.position.set(2.8, 0, -10.8);
  const kBody = new THREE.Mesh(createRoundedBox(5.2, 3.8, 3.8, 0.16, 2), makePlasticMat('#8B5CF6', { studs: true, repeatX: 3, repeatY: 2, roughness: 0.38 }));
  kBody.position.y = 1.9;
  kBody.castShadow = true;
  kiosk.add(kBody);
  const kCap = new THREE.Mesh(createRoundedBox(5.8, 0.9, 4.4, 0.14, 1), makePlasticMat('#F5B700', { roughness: 0.3 }));
  kCap.position.y = 4.1;
  kCap.castShadow = true;
  kiosk.add(kCap);
  const kWin = createScreenPanel(3.4, 1.8, (ctx, w, h) => {
    ctx.fillStyle = '#1E1B4B';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFD84D';
    ctx.font = '900 58px "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PLAY GAMES', w / 2, h / 2 - 14);
    ctx.fillStyle = '#39D98A';
    ctx.font = 'bold 28px "Segoe UI", sans-serif';
    ctx.fillText('CODE • CREATE • EXPLORE', w / 2, h / 2 + 56);
  }, 0.65);
  kWin.position.set(0, 2.25, 1.95);
  kiosk.add(kWin);
  scene.add(kiosk);

  // Floating Sky Islands (left-high and right-high + obby trail!)
  const islLeft = createFloatingIsland(6.6, 5.2, 2.2, '#2ECC71', '#8B5A2B');
  islLeft.position.set(-7.5, 9.2, -13.5);
  const islLeftTree = createBlockyTree(0.75, '#10B981', '#34D399');
  islLeftTree.position.set(-1.4, 0.45, -0.4);
  islLeft.add(islLeftTree);
  scene.add(islLeft);

  const islRight = createFloatingIsland(6.4, 5.0, 2.2, '#22C55E', '#7C5230');
  islRight.position.set(20.5, 7.6, -12.2);
  const palmR = createPalmTree(0.8);
  palmR.position.set(1.2, 0.42, -0.3);
  islRight.add(palmR);
  scene.add(islRight);

  // Glowing Obby floating stepping stones arching over center!
  const obbyColors = ['#FF5E5B', '#F5B700', '#00B06F', '#00A2FF', '#8B5CF6'];
  const obbyPads = [];
  for (let i = 0; i < 5; i++) {
    const pad = new THREE.Mesh(
      createRoundedBox(2.2, 0.55, 2.2, 0.12, 2),
      makePlasticMat(obbyColors[i], { studs: true, repeatX: 2, repeatY: 2, roughness: 0.3, emissive: obbyColors[i], emissiveIntensity: 0.16 })
    );
    pad.position.set(-1.5 + i * 2.9, 2.4 + Math.sin(i * 0.85) * 1.3, -2.5 - (i % 2) * 1.1);
    pad.castShadow = true;
    pad.receiveShadow = true;
    scene.add(pad);
    obbyPads.push(pad);
  }

  // Spawn pad foreground center-right for Mirza!
  const spawn = createSpawnPad(1.9, '#00E096');
  spawn.position.set(7.6, 0.08, 7.6);
  scene.add(spawn);

  // Trees & Props
  const treePositions = [
    [-11.8, 0, -5.2, 1.0],
    [-4.6, 0, -9.2, 0.9],
    [16.8, 0, -4.6, 1.08],
    [18.6, 0, 2.4, 0.92],
    [5.8, 0, -10.8, 0.85],
    [-1.2, 0, -15.5, 1.15],
  ];
  for (const [x, y, z, s] of treePositions) {
    const t = createBlockyTree(s, '#22C55E', '#4ADE80');
    t.position.set(x, y, z);
    scene.add(t);
  }
  const palmPond = createPalmTree(0.95);
  palmPond.position.set(16.9, 0, 5.4);
  scene.add(palmPond);

  const sign = createSignpost('OBBY ZONE', 'LEVEL UP!', '#F5B700');
  sign.position.set(-3.4, 0, 3.8);
  sign.rotation.y = 0.35;
  scene.add(sign);

  // Streetlamps
  const lampGlows = [];
  for (const [lx, lz] of [[2.8, 2.2], [11.6, 2.2]]) {
    const lg = new THREE.Group();
    lg.position.set(lx, 0, lz);
    const pole = new THREE.Mesh(createRoundedBox(0.24, 3.8, 0.24, 0.04, 1), makePlasticMat('#1E293B', { roughness: 0.35 }));
    pole.position.y = 1.9;
    pole.castShadow = true;
    lg.add(pole);
    const bulb = new THREE.Mesh(createRoundedBox(0.68, 0.56, 0.68, 0.14, 1), makePlasticMat('#FFF3B0', { emissive: 0xffd84d, emissiveIntensity: 0.95, roughness: 0.15 }));
    bulb.position.y = 3.95;
    lg.add(bulb);
    lampGlows.push(bulb);
    scene.add(lg);
  }

  // Spinning coins & floating gems
  const coins = [];
  const coinCoords = [
    [1.4, 4.7, -3.6], [4.3, 5.2, -2.5], [7.2, 4.5, -3.6],
    [10.8, 2.2, 4.2], [-0.4, 2.1, 6.2], [13.5, 2.3, 6.2],
  ];
  for (const [x, y, z] of coinCoords) {
    const c = createCoin(0.75);
    c.position.set(x, y, z);
    scene.add(c);
    coins.push({ mesh: c, baseY: y, phase: x * 0.4 + z * 0.2 });
  }
  const gems = [];
  const gemCoords = [[-6.5, 11.4, -12.8, '#00E096'], [19.2, 9.8, -11.5, '#00A2FF'], [1.2, 6.2, -10.4, '#C084FC']];
  for (const [x, y, z, col] of gemCoords) {
    const gem = createGem(col, 0.95);
    gem.position.set(x, y, z);
    scene.add(gem);
    gems.push({ mesh: gem, baseY: y, phase: x });
  }

  // Drifting puffy clouds
  const clouds = [];
  const cloudData = [
    [-16, 15.5, -24, 1.35],
    [2, 16.8, -28, 1.55],
    [19, 14.8, -22, 1.2],
    [-6, 13.0, -34, 1.1],
    [28, 18.0, -32, 1.4],
  ];
  for (const [x, y, z, s] of cloudData) {
    const cl = createCloud(s, '#FFFFFF');
    cl.position.set(x, y, z);
    scene.add(cl);
    clouds.push({ mesh: cl, baseX: x, y, z });
  }

  // Floating decorative mini-laptop prop orbiting Mirza slightly
  const miniLaptop = new THREE.Group();
  const lBase = new THREE.Mesh(createRoundedBox(1.1, 0.08, 0.78, 0.02, 1), makePlasticMat('#334155', { roughness: 0.3 }));
  miniLaptop.add(lBase);
  const lScr = createScreenPanel(0.95, 0.62, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#39D98A'; ctx.font = 'bold 54px Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('</>', w / 2, h / 2);
  }, 0.8);
  lScr.position.set(0, 0.34, -0.34);
  lScr.rotation.x = -0.22;
  miniLaptop.add(lScr);
  miniLaptop.position.set(9.7, 3.3, 8.1);
  miniLaptop.rotation.y = -0.45;
  scene.add(miniLaptop);

  // ---- 5 ANIMATED ROBLOX CHARACTERS ----
  // 1) Mirza (Developer Hero Avatar on spawn pad waving!)
  const mirza = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#00E096',
    shirtText: '</>',
    shirtStyle: 'hoodie',
    pants: '#1E293B',
    shoes: '#F8FAFC',
    hair: '#1A1715',
    hairStyle: 'developer',
    expr: 'excited',
    headphones: true,
    scale: 1.05,
  });
  mirza.root.position.set(7.6, 0.24, 7.6);
  mirza.root.rotation.y = -0.42;
  scene.add(mirza.root);

  // 2) Obby Jumper (bouncing across rainbow floating platforms!)
  const jumper = createAvatar({
    skin: '#F6CFA4',
    shirt: '#FF5E5B',
    shirtAccent: '#FFD84D',
    shirtText: '★',
    shirtStyle: 'tee',
    pants: '#334155',
    hair: '#4A2C2A',
    hairStyle: 'cap',
    capColor: '#F5B700',
    expr: 'excited',
    scale: 0.82,
  });
  scene.add(jumper.root);

  // 3) Explorer walking along path
  const explorer = createAvatar({
    skin: '#C68642',
    shirt: '#10B981',
    shirtAccent: '#FDE047',
    shirtText: 'MAP',
    shirtStyle: 'vest',
    pants: '#3F2E21',
    hair: '#1E1B18',
    hairStyle: 'spiky',
    backpack: true,
    backpackColor: '#EA580C',
    expr: 'smile',
    scale: 0.86,
  });
  scene.add(explorer.root);

  // 4) AI Builder near Dev Tower
  const builderA = createAvatar({
    skin: '#F4C28E',
    shirt: '#8B5CF6',
    shirtAccent: '#38BDF8',
    shirtText: 'AI',
    shirtStyle: 'hoodie',
    pants: '#1E293B',
    hair: '#3B2F2F',
    hairStyle: 'beanie',
    capColor: '#00A2FF',
    expr: 'cool',
    scale: 0.84,
  });
  builderA.root.position.set(11.4, 0.0, -5.2);
  builderA.root.rotation.y = -0.5;
  scene.add(builderA.root);

  // 5) Arcade Gamer bouncing near kiosk
  const gamer = createAvatar({
    skin: '#F8D5B2',
    shirt: '#F59E0B',
    shirtAccent: '#EC4899',
    shirtText: 'GG',
    shirtStyle: 'tee',
    pants: '#1D4ED8',
    hair: '#271C19',
    hairStyle: 'bob',
    expr: 'smile',
    scale: 0.84,
  });
  gamer.root.position.set(2.4, 0.0, -5.8);
  gamer.root.rotation.y = 0.35;
  scene.add(gamer.root);

  function update(u) {
    const a = u * Math.PI * 2;
    // Gentle cinematic camera breathing pan
    camera.position.set(0.2 + Math.sin(a) * 0.9, 9.2 + Math.cos(a) * 0.3, 24.0 - Math.sin(a) * 0.5);
    camera.lookAt(1.8 + Math.sin(a) * 0.25, 3.6, -2.0);

    // Floating islands gentle bob
    islLeft.position.y = 9.2 + Math.sin(a) * 0.45;
    islRight.position.y = 7.6 + Math.cos(a) * 0.4;

    // Tower beacon spin
    beacon.rotation.y = a;
    beacon.rotation.x = Math.sin(a) * 0.25;
    beacon.position.y = 11.4 + Math.sin(a * 2) * 0.22;

    // Floating laptop bob & sway
    miniLaptop.position.y = 3.35 + Math.sin(a * 2) * 0.22;
    miniLaptop.rotation.y = -0.45 + Math.sin(a) * 0.16;

    // Obby pads subtle ripple wave
    obbyPads.forEach((p, i) => {
      p.position.y = 2.4 + Math.sin(i * 0.85) * 1.3 + Math.sin(a + i * 0.9) * 0.22;
    });

    // Coins spin + bob
    coins.forEach(({ mesh, baseY, phase }) => {
      mesh.rotation.y = a * 2 + phase;
      mesh.position.y = baseY + Math.sin(a * 2 + phase) * 0.25;
    });
    gems.forEach(({ mesh, baseY, phase }) => {
      mesh.rotation.y = -a + phase;
      mesh.position.y = baseY + Math.cos(a * 2 + phase) * 0.25;
    });

    // Clouds smooth loop drift (seamless periodic wrap)
    clouds.forEach(({ mesh, baseX }, i) => {
      mesh.position.x = baseX + Math.sin(a + i * 1.2) * 2.6;
    });

    // Character 1: Mirza waving enthusiastically on spawn pad!
    mirza.bodyPivot.position.y = 1.32 + Math.abs(Math.sin(a * 2)) * 0.12;
    mirza.headPivot.rotation.y = Math.sin(a) * 0.2;
    mirza.headPivot.rotation.z = Math.sin(a * 2) * 0.06;
    mirza.armR.rotation.z = 2.55 + Math.sin(a * 4) * 0.35;
    mirza.armR.rotation.x = -0.25;
    mirza.armL.rotation.x = Math.sin(a * 2) * 0.22;

    // Character 2: Obby Jumper hopping back & forth across pads 1..3 seamlessly!
    const hopProgress = (Math.sin(a) + 1) / 2; // 0..1..0
    const padIdx = hopProgress * 2.0; // travels between pad 0, 1, 2
    const jx = -1.5 + padIdx * 2.9;
    const jz = -2.5 - Math.sin(padIdx * Math.PI) * 0.85;
    const jumpArc = Math.abs(Math.sin(a * 2)) * 1.45;
    const baseObbyY = 2.7 + Math.sin(padIdx * 0.85) * 1.3;
    jumper.root.position.set(jx, baseObbyY + jumpArc, jz);
    jumper.root.rotation.y = Math.cos(a) >= 0 ? Math.PI / 2 : -Math.PI / 2;
    jumper.legL.rotation.x = Math.sin(a * 2) * 0.65;
    jumper.legR.rotation.x = -Math.sin(a * 2) * 0.65;
    jumper.armL.rotation.x = -Math.sin(a * 2) * 0.7;
    jumper.armR.rotation.x = Math.sin(a * 2) * 0.7;

    // Character 3: Explorer patrolling along path loop!
    const ex = 1.6 + Math.sin(a) * 3.8;
    const ez = 5.2 + Math.cos(a * 2) * 1.25;
    explorer.root.position.set(ex, 0.14 + Math.abs(Math.sin(a * 4)) * 0.14, ez);
    explorer.root.rotation.y = Math.cos(a) >= 0 ? Math.PI / 2.2 : -Math.PI / 2.2;
    explorer.legL.rotation.x = Math.sin(a * 4) * 0.58;
    explorer.legR.rotation.x = -Math.sin(a * 4) * 0.58;
    explorer.armL.rotation.x = -Math.sin(a * 4) * 0.55;
    explorer.armR.rotation.x = Math.sin(a * 4) * 0.55;

    // Character 4: AI Builder interacting with glowing tower
    builderA.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.08;
    builderA.armL.rotation.x = -0.9 + Math.sin(a * 2) * 0.25;
    builderA.armR.rotation.x = -0.9 - Math.sin(a * 2) * 0.25;
    builderA.headPivot.rotation.y = Math.sin(a) * 0.28;

    // Character 5: Arcade Gamer jumping joyfully!
    gamer.root.position.y = Math.abs(Math.sin(a * 2)) * 0.95;
    gamer.armL.rotation.z = -2.2 + Math.sin(a * 2) * 0.25;
    gamer.armR.rotation.z = 2.2 - Math.sin(a * 2) * 0.25;
  }

  function drawOverlay(ctx, w, h, u) {
    const a = u * Math.PI * 2;
    // Soft dark-navy gradient wash ONLY on left side so gameplay in center/right pops freely
    const leftGrad = ctx.createLinearGradient(0, 0, w * 0.56, 0);
    leftGrad.addColorStop(0, 'rgba(10, 20, 42, 0.80)');
    leftGrad.addColorStop(0.68, 'rgba(10, 20, 42, 0.42)');
    leftGrad.addColorStop(1, 'rgba(10, 20, 42, 0.0)');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, w * 0.58, h);

    // Subtle bottom vignette for crisp edge
    const botGrad = ctx.createLinearGradient(0, h - 60, 0, h);
    botGrad.addColorStop(0, 'rgba(10, 20, 42, 0)');
    botGrad.addColorStop(1, 'rgba(10, 20, 42, 0.52)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h - 60, w, 60);

    // Subtle reveal scale bounce at start of loop while staying 100% readable even on frame 0!
    const bounce = u < 0.14 ? 0.96 + Math.sin((u / 0.14) * Math.PI * 0.8) * 0.07 : 1.0;
    const sheenX = u > 0.1 && u < 0.55 ? 20 + ((u - 0.1) / 0.45) * 440 : null;

    // Live Roblox status badge top-left
    drawPill(ctx, 32, 26, 178, 28, '●  DEV WORLD  •  ONLINE', 'rgba(15, 23, 42, 0.85)', '#00E096', '#FFFFFF', 'bold 11.5px "Segoe UI", Arial, sans-serif');
    // Subtle pulse dot highlight
    ctx.fillStyle = '#00E096';
    ctx.globalAlpha = 0.55 + Math.sin(a * 2) * 0.45;
    ctx.beginPath(); ctx.arc(51, 40, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Top-right mini Roblox HUD coins badge (decorative)
    drawPill(ctx, w - 150, 26, 118, 28, '★  BUILDER HUB', 'rgba(15, 23, 42, 0.72)', '#F5B700', '#FFD84D', 'bold 11px "Segoe UI", Arial, sans-serif');

    // Hero Name Block — positioned elegantly on the left without obstructing gameplay
    ctx.save();
    ctx.translate(30, 198);
    ctx.scale(bounce, bounce);
    ctx.rotate(-0.02);
    drawOutlinedText(ctx, 'MIRZA', 0, -40, {
      font: '900 48px "Arial Black", "Segoe UI", Impact, sans-serif',
      fillTop: '#FFFFFF',
      fillBot: '#C7EEFF',
      stroke: '#0B162C',
      strokeWidth: 9,
      extrude: 5,
      extrudeColor: '#0077B6',
      sheenX,
    });
    drawOutlinedText(ctx, 'ABUZAR BAIG', 0, 10, {
      font: '900 37px "Arial Black", "Segoe UI", Impact, sans-serif',
      fillTop: '#FFE066',
      fillBot: '#F5B700',
      stroke: '#0B162C',
      strokeWidth: 8,
      extrude: 5,
      extrudeColor: '#8B5A00',
      sheenX: sheenX !== null ? sheenX - 40 : null,
    });
    ctx.restore();

    // Role accent bar & crisp role text
    ctx.fillStyle = '#00E096';
    ctx.beginPath(); ctx.roundRect(34, 240, 318, 4, 2); ctx.fill();

    drawOutlinedText(ctx, 'FULL STACK DEVELOPER', 34, 268, {
      font: '800 18px "Segoe UI", Arial, sans-serif',
      fillTop: '#FFFFFF',
      fillBot: '#E2E8F0',
      stroke: '#0F172A',
      strokeWidth: 5,
      extrude: 2,
      extrudeColor: '#0B162C',
    });
    drawOutlinedText(ctx, 'WEB SOLUTIONS & AUTOMATION', 34, 291, {
      font: '800 15.5px "Segoe UI", Arial, sans-serif',
      fillTop: '#7DD3FC',
      fillBot: '#38BDF8',
      stroke: '#0F172A',
      strokeWidth: 4.5,
      extrude: 2,
      extrudeColor: '#0B162C',
    });

    // Tagline pill
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(32, 312, 360, 34, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'italic 600 13.5px "Segoe UI", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('"Building digital experiences, one solution at a time."', 46, 329.5);
    ctx.restore();

    // Animated subtle sparkles near the name & sun
    drawSparkle(ctx, 292, 128, 8 + Math.sin(a * 2) * 3, '#FFD84D', 0.9);
    drawSparkle(ctx, 360, 200, 6 + Math.cos(a * 2) * 2.5, '#39D98A', 0.85);
    drawSparkle(ctx, 815, 86, 9 + Math.sin(a * 2 + 1) * 3, '#FFFFFF', 0.8);

    // Subtle Roblox HUD frame corners
    drawHudCorners(ctx, w, h, 10, 18, 'rgba(255,255,255,0.48)', 2.5);
  }

  return { scene, camera, update, drawOverlay, width: 920, height: 420 };
}

/* ========================================================================== */
/* SCENE 2: PLAYER PROFILE — ABOUT ME AVATAR CARD (880×310)                   */
/* ========================================================================== */
export function buildProfileScene() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#1E3A8A', '#0EA5E9', '#0F172A'));
  const hemi = new THREE.HemisphereLight(0x8ecae6, 0x1e293b, 1.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 1.85);
  key.position.set(5, 10, 8);
  key.castShadow = true;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x00e096, 1.15);
  rim.position.set(-7, 6, -5);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0x38bdf8, 0.9);
  rim2.position.set(8, 3, -6);
  scene.add(rim2);

  const camera = new THREE.PerspectiveCamera(36, 880 / 310, 0.5, 260);
  camera.position.set(6.1, 2.25, 10.4);
  camera.lookAt(6.1, 2.05, 0);

  // Pedestal placed cleanly on LEFT third of viewport!
  const ped = createSpawnPad(1.85, '#00E096');
  ped.position.set(0, 0, 0);
  scene.add(ped);

  const pedestalGlow = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.055, 8, 40),
    makePlasticMat('#38BDF8', { emissive: 0x00a2ff, emissiveIntensity: 0.9 })
  );
  pedestalGlow.rotation.x = Math.PI / 2;
  pedestalGlow.position.y = 0.08;
  scene.add(pedestalGlow);

  // Mirza's blocky avatar standing on pedestal
  const mirza = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#00E096',
    shirtText: '</>',
    shirtStyle: 'hoodie',
    pants: '#1E293B',
    shoes: '#F8FAFC',
    hair: '#1A1715',
    hairStyle: 'developer',
    expr: 'smile',
    headphones: true,
    scale: 1.04,
  });
  mirza.root.position.set(0, 0.16, 0);
  mirza.root.rotation.y = 0.35;
  scene.add(mirza.root);

  // Floating decorative orbiting developer mini-icons (cube, coin, gem, DB cylinder)
  const floaters = [];
  const iconSpecs = [
    [createGem('#00E096', 0.65), 2.1, 2.8, 0],
    [createCoin(0.55), 2.1, 3.1, Math.PI * 0.66],
    [new THREE.Mesh(createRoundedBox(0.58, 0.58, 0.58, 0.1, 1), makePlasticMat('#8B5CF6', { emissive: 0x8b5cf6, emissiveIntensity: 0.55 })), 2.1, 2.4, Math.PI * 1.33],
    [new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.52, 16), makePlasticMat('#00A2FF', { emissive: 0x00a2ff, emissiveIntensity: 0.5 })), 1.75, 1.5, Math.PI * 0.33],
  ];
  for (const [m, rad, y, ph] of iconSpecs) {
    scene.add(m);
    floaters.push({ m, rad, y, ph });
  }

  function update(u) {
    const a = u * Math.PI * 2;
    mirza.root.rotation.y = 0.35 + Math.sin(a) * 0.28;
    mirza.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.06;
    mirza.headPivot.rotation.z = Math.sin(a) * 0.06;
    mirza.armR.rotation.z = 2.45 + Math.sin(a * 2) * 0.22;
    mirza.armL.rotation.x = Math.sin(a) * 0.18;
    pedestalGlow.rotation.z = a;
    pedestalGlow.scale.setScalar(1 + Math.sin(a * 2) * 0.035);
    for (const f of floaters) {
      f.m.position.set(Math.cos(a + f.ph) * f.rad, f.y + Math.sin(a * 2 + f.ph) * 0.22, Math.sin(a + f.ph) * f.rad * 0.72);
      f.m.rotation.y = a * 2 + f.ph;
      f.m.rotation.x = Math.sin(a + f.ph) * 0.35;
    }
  }

  function drawOverlay(ctx, w, h, u) {
    const a = u * Math.PI * 2;
    // Outer frame border
    ctx.strokeStyle = '#364152';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(2, 2, w - 4, h - 4, 16); ctx.stroke();

    // Top bar accent
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(4, 4, w - 8, 38);
    ctx.fillStyle = '#00B06F';
    ctx.fillRect(4, 40, w - 8, 3);
    ctx.fillStyle = '#39D98A';
    ctx.beginPath(); ctx.arc(24, 23, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('PLAYER PROFILE  •  @mirzaabuzarbaig', 38, 23.5);
    drawPill(ctx, w - 152, 11, 134, 24, '●  ONLINE  •  DEV', 'rgba(0,176,111,0.18)', '#00B06F', '#39D98A', 'bold 10.5px "Segoe UI", Arial, sans-serif');

    // Right info card panel
    ctx.fillStyle = 'rgba(20, 26, 36, 0.88)';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(298, 58, w - 322, h - 76, 14); ctx.fill(); ctx.stroke();

    // Player Name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 30px "Segoe UI", Arial, sans-serif';
    ctx.textBaseline = 'alphabetic';
    const pName = 'Mirza Abuzar Baig';
    ctx.fillText(pName, 324, 98);
    const badgeX = 324 + ctx.measureText(pName).width + 20;

    // Subtle Roblox verified-builder checkmark icon cleanly spaced after name
    ctx.fillStyle = '#00A2FF';
    ctx.beginPath(); ctx.arc(badgeX, 88, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(badgeX - 5.5, 88); ctx.lineTo(badgeX - 1.5, 92.2); ctx.lineTo(badgeX + 6, 84); ctx.stroke();

    // Education details
    ctx.fillStyle = '#7DD3FC';
    ctx.font = 'bold 14.5px "Segoe UI", Arial, sans-serif';
    ctx.fillText('B.Tech Computer Science (Data Science)', 324, 126);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 13.5px "Segoe UI", Arial, sans-serif';
    ctx.fillText('MLR Institute of Technology, Hyderabad', 324, 148);

    // Divider
    ctx.fillStyle = '#334155';
    ctx.fillRect(324, 162, w - 376, 1.5);

    // Interests badges row
    const tags = [
      ['Full Stack Dev', '#00A2FF'],
      ['Backend Dev', '#00B06F'],
      ['AI Applications', '#8B5CF6'],
      ['Automation', '#F5B700'],
    ];
    let tx = 324;
    for (const [label, col] of tags) {
      const tw = label.length * 7.6 + 26;
      drawPill(ctx, tx, 178, tw, 28, label, 'rgba(30,41,59,0.9)', col, '#F8FAFC', 'bold 11.5px "Segoe UI", Arial, sans-serif');
      tx += tw + 10;
    }

    // Focus summary
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 13.5px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Focused on building practical software solutions — connecting clean', 324, 232);
    ctx.fillText('web interfaces, resilient backend APIs, databases, and applied AI.', 324, 253);

    // Bottom subtle status bar
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'bold 11.5px Consolas, monospace';
    ctx.fillText('SPAWN: HYDERABAD, INDIA   |   MODE: BUILD & LEARN', 324, 279);

    drawSparkle(ctx, 258, 92, 6 + Math.sin(a * 2) * 2.5, '#FFD84D', 0.9);
    drawSparkle(ctx, 64, 118, 5 + Math.cos(a * 2) * 2, '#39D98A', 0.85);
  }

  return { scene, camera, update, drawOverlay, width: 880, height: 310 };
}
