import * as THREE from 'three';
import {
  createAvatar,
  createCloud,
  createFloatingIsland,
  createGem,
  createRoundedBox,
  createScreenPanel,
  createSkyDome,
  drawHudCorners,
  drawPill,
  drawSparkle,
  makePlasticMat,
  setupDayLighting,
} from './common.js';

/* ========================================================================== */
/* ZONE 1: FULL STACK DEVELOPMENT (460×300)                                   */
/* ========================================================================== */
export function buildZoneFullstack() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#0F2D5C', '#1D4ED8', '#60A5FA'));
  setupDayLighting(scene, [10, 16, 12], 0xfff5e0, 2.0, 0x93c5fd, 0x1e293b);

  const camera = new THREE.PerspectiveCamera(40, 460 / 300, 0.5, 260);
  camera.position.set(0.3, 5.4, 12.2);
  camera.lookAt(0, 1.9, 0);

  // Floating studio island floor
  const floor = createFloatingIsland(11, 8.2, 1.8, '#334155', '#1E293B');
  floor.position.set(0, -0.45, 0);
  scene.add(floor);

  // Bright accent rug
  const rug = new THREE.Mesh(createRoundedBox(6.8, 0.08, 4.6, 0.12, 1), makePlasticMat('#00A2FF', { roughness: 0.55 }));
  rug.position.set(0, 0.04, 0.6);
  rug.receiveShadow = true;
  scene.add(rug);

  // Studio back wall
  const wall = new THREE.Mesh(createRoundedBox(10.6, 4.4, 0.4, 0.12, 1), makePlasticMat('#1E293B', { studs: true, repeatX: 5, repeatY: 2, roughness: 0.5 }));
  wall.position.set(0, 2.2, -3.4);
  wall.receiveShadow = true;
  scene.add(wall);

  // Coding desk
  const desk = new THREE.Mesh(createRoundedBox(5.6, 0.24, 2.1, 0.06, 1), makePlasticMat('#E2E8F0', { roughness: 0.35 }));
  desk.position.set(0, 1.55, -1.3);
  desk.castShadow = true;
  scene.add(desk);
  for (const sx of [-2.3, 2.3]) {
    const leg = new THREE.Mesh(createRoundedBox(0.28, 1.55, 1.6, 0.04, 1), makePlasticMat('#0F172A', { roughness: 0.4 }));
    leg.position.set(sx, 0.78, -1.3);
    scene.add(leg);
  }

  // Left Monitor: Frontend UI
  const monL = createScreenPanel(2.3, 1.48, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00A2FF'; ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px sans-serif'; ctx.fillText('FRONTEND UI', 16, 28);
    ctx.fillStyle = '#38BDF8'; ctx.fillRect(24, 62, 180, 110);
    ctx.fillStyle = '#00E096'; ctx.fillRect(224, 62, 260, 50);
    ctx.fillStyle = '#8B5CF6'; ctx.fillRect(224, 128, 260, 44);
    ctx.fillStyle = '#F5B700'; ctx.fillRect(24, 198, 460, 88);
  }, 0.7);
  monL.position.set(-1.35, 2.55, -1.65);
  monL.rotation.y = 0.2;
  scene.add(monL);

  // Right Monitor: Backend Code
  const monR = createScreenPanel(2.3, 1.48, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00B06F'; ctx.fillRect(0, 0, w, 40);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px Consolas, monospace'; ctx.fillText('API / SERVER', 16, 28);
    ctx.font = 'bold 22px Consolas, monospace';
    ctx.fillStyle = '#38BDF8'; ctx.fillText('GET /api/apps -> 200', 22, 92);
    ctx.fillStyle = '#39D98A'; ctx.fillText('POST /auth    -> OK', 22, 144);
    ctx.fillStyle = '#FFD84D'; ctx.fillText('DB: CONNECTED ✓', 22, 196);
    ctx.fillStyle = '#C084FC'; ctx.fillText('BUILD: READY', 22, 248);
  }, 0.7);
  monR.position.set(1.35, 2.55, -1.65);
  monR.rotation.y = -0.2;
  scene.add(monR);

  // App block stack being constructed on right side!
  const appBlocks = [];
  const blockSpecs = [
    ['#00A2FF', 3.4, 0.5],
    ['#00B06F', 3.4, 1.15],
    ['#F5B700', 3.4, 1.8],
  ];
  for (const [col, x, y] of blockSpecs) {
    const b = new THREE.Mesh(createRoundedBox(1.2, 0.56, 1.2, 0.08, 1), makePlasticMat(col, { studs: true, repeatX: 1, repeatY: 1, roughness: 0.3 }));
    b.position.set(x, y, 0.9);
    b.castShadow = true;
    scene.add(b);
    appBlocks.push({ m: b, baseY: y });
  }

  // Developer avatar facing desk/viewer angled nicely
  const dev = createAvatar({
    skin: '#E0AC7E',
    shirt: '#0EA5E9',
    shirtAccent: '#FFD84D',
    shirtText: '</>',
    hairStyle: 'developer',
    headphones: true,
    expr: 'focused',
    scale: 0.95,
  });
  dev.root.position.set(-2.9, 0.05, 1.35);
  dev.root.rotation.y = 0.85;
  scene.add(dev.root);

  // Floating rotating gem cube above center
  const codeGem = createGem('#38BDF8', 0.85);
  codeGem.position.set(0, 4.1, -0.4);
  scene.add(codeGem);

  function update(u) {
    const a = u * Math.PI * 2;
    dev.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.06;
    dev.armL.rotation.x = -0.95 + Math.sin(a * 4) * 0.16;
    dev.armR.rotation.x = -0.95 - Math.sin(a * 4) * 0.16;
    dev.headPivot.rotation.y = Math.sin(a) * 0.25;
    codeGem.rotation.y = a;
    codeGem.position.y = 4.1 + Math.sin(a * 2) * 0.22;
    appBlocks.forEach(({ m, baseY }, i) => {
      m.position.y = baseY + Math.sin(a * 2 + i * 1.1) * (i === 2 ? 0.32 : 0.05);
      m.rotation.y = i === 2 ? Math.sin(a) * 0.25 : 0;
    });
  }

  function drawOverlay(ctx, w, h, u) {
    drawPill(ctx, 14, 14, 88, 24, 'ZONE 01', 'rgba(15,23,42,0.85)', '#00A2FF', '#7DD3FC', 'bold 11px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(0,162,255,0.6)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.sin(u * Math.PI * 4) * 2, '#FFD84D', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 460, height: 300 };
}

/* ========================================================================== */
/* ZONE 2: WEB SOLUTIONS (460×300)                                            */
/* ========================================================================== */
export function buildZoneWeb() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#0C4A6E', '#00A2FF', '#BAE6FD'));
  setupDayLighting(scene, [12, 18, 12], 0xfff8e7, 2.0, 0xbef2ff, 0x166534);

  const camera = new THREE.PerspectiveCamera(40, 460 / 300, 0.5, 260);
  camera.position.set(0.0, 5.6, 12.4);
  camera.lookAt(0, 1.75, 0);

  const island = createFloatingIsland(11.4, 8.2, 1.9, '#2ECC71', '#8B5A2B');
  island.position.set(0, -0.45, 0);
  scene.add(island);

  // Connected web node platforms
  const nodeSpecs = [
    [-3.1, 0.35, -1.2, '#00A2FF', 'UI'],
    [0, 0.65, -2.0, '#F5B700', 'API'],
    [3.1, 0.35, -1.2, '#8B5CF6', 'DB'],
    [0, 0.25, 1.8, '#00B06F', 'APP'],
  ];
  const nodeMeshes = [];
  for (const [x, y, z, col, label] of nodeSpecs) {
    const pad = new THREE.Mesh(createRoundedBox(2.2, 0.5, 2.2, 0.1, 1), makePlasticMat(col, { studs: true, repeatX: 2, repeatY: 2, roughness: 0.35 }));
    pad.position.set(x, y, z);
    pad.castShadow = true;
    pad.receiveShadow = true;
    scene.add(pad);
    const panel = createScreenPanel(1.6, 0.96, (ctx, w, h) => {
      ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.strokeRect(7, 7, w - 14, h - 14);
      ctx.fillStyle = col; ctx.font = '900 100px "Segoe UI", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, w / 2, h / 2);
    }, 0.65);
    panel.position.set(x, y + 1.55, z);
    scene.add(panel);
    nodeMeshes.push({ panel, baseY: y + 1.55 });
  }

  // Glowing bridge tubes + traveling data packets!
  const paths = [
    [[-3.1, 0.6, -1.2], [0, 0.9, -2.0]],
    [[0, 0.9, -2.0], [3.1, 0.6, -1.2]],
    [[-3.1, 0.6, -1.2], [0, 0.5, 1.8]],
    [[3.1, 0.6, -1.2], [0, 0.5, 1.8]],
  ];
  const packets = [];
  for (let i = 0; i < paths.length; i++) {
    const [p1, p2] = paths[i];
    const v1 = new THREE.Vector3(...p1);
    const v2 = new THREE.Vector3(...p2);
    const mid = v1.clone().add(v2).multiplyScalar(0.5);
    const len = v1.distanceTo(v2);
    const beam = new THREE.Mesh(
      createRoundedBox(0.32, 0.16, len, 0.04, 1),
      makePlasticMat('#38BDF8', { emissive: 0x00a2ff, emissiveIntensity: 0.45 })
    );
    beam.position.copy(mid);
    beam.lookAt(v2);
    scene.add(beam);

    const pkt = new THREE.Mesh(
      createRoundedBox(0.42, 0.42, 0.42, 0.08, 1),
      makePlasticMat('#FFD84D', { emissive: 0xf5b700, emissiveIntensity: 0.85 })
    );
    scene.add(pkt);
    packets.push({ mesh: pkt, v1, v2, phase: i * 0.25 });
  }

  // Builder Avatar connecting the modules!
  const builder = createAvatar({
    skin: '#F4C28E',
    shirt: '#00B06F',
    shirtAccent: '#FFFFFF',
    shirtText: 'WEB',
    shirtStyle: 'vest',
    hairStyle: 'cap',
    capColor: '#0F172A',
    expr: 'excited',
    scale: 0.9,
  });
  builder.root.position.set(-3.15, 0.05, 1.95);
  builder.root.rotation.y = 0.85;
  scene.add(builder.root);

  // Clouds
  const c1 = createCloud(0.75); c1.position.set(-4.5, 4.8, -5.5); scene.add(c1);
  const c2 = createCloud(0.65); c2.position.set(4.8, 4.2, -5.0); scene.add(c2);

  function update(u) {
    const a = u * Math.PI * 2;
    nodeMeshes.forEach((n, i) => {
      n.panel.position.y = n.baseY + Math.sin(a * 2 + i * 1.1) * 0.18;
    });
    packets.forEach(({ mesh, v1, v2, phase }) => {
      const t = (u + phase) % 1;
      mesh.position.lerpVectors(v1, v2, t);
      mesh.position.y += 0.35;
      mesh.rotation.y = a * 2;
    });
    builder.bodyPivot.position.y = 1.32 + Math.abs(Math.sin(a * 2)) * 0.1;
    builder.armL.rotation.z = -1.6 + Math.sin(a * 2) * 0.35;
    builder.armR.rotation.z = 1.6 - Math.sin(a * 2) * 0.35;
    c1.position.x = -4.5 + Math.sin(a) * 0.8;
    c2.position.x = 4.8 + Math.cos(a) * 0.8;
  }

  function drawOverlay(ctx, w, h, u) {
    drawPill(ctx, 14, 14, 88, 24, 'ZONE 02', 'rgba(15,23,42,0.85)', '#00B06F', '#39D98A', 'bold 11px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(0,224,150,0.65)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.cos(u * Math.PI * 4) * 2, '#39D98A', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 460, height: 300 };
}

/* ========================================================================== */
/* ZONE 3: AUTOMATION & AI LAB (460×300)                                      */
/* ========================================================================== */
export function buildZoneAutomation() {
  const scene = new THREE.Scene();
  scene.add(createSkyDome('#140B33', '#2E1065', '#4C1D95'));
  const hemi = new THREE.HemisphereLight(0xc084fc, 0x0f172a, 0.9);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xe0f2fe, 1.8);
  key.position.set(10, 14, 10);
  key.castShadow = true;
  scene.add(key);
  const glowPt = new THREE.PointLight(0x8b5cf6, 2.2, 16);
  glowPt.position.set(0, 3.6, 0);
  scene.add(glowPt);

  const camera = new THREE.PerspectiveCamera(40, 460 / 300, 0.5, 260);
  camera.position.set(0.4, 5.2, 11.8);
  camera.lookAt(0, 1.8, 0);

  const floor = createFloatingIsland(11, 8.2, 1.8, '#1E293B', '#0F172A');
  floor.position.set(0, -0.45, 0);
  scene.add(floor);

  // Futuristic lab grid tile strip
  const labPad = new THREE.Mesh(
    createRoundedBox(6.8, 0.14, 4.4, 0.12, 1),
    makePlasticMat('#312E81', { studs: true, repeatX: 4, repeatY: 3, roughness: 0.3, emissive: 0x4338ca, emissiveIntensity: 0.25 })
  );
  labPad.position.set(0, 0.05, -0.2);
  scene.add(labPad);

  // Central AI Neural Core cylinder & spinning rings
  const coreBase = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 0.65, 16), makePlasticMat('#0F172A', { roughness: 0.3, metalness: 0.4 }));
  coreBase.position.set(0.4, 0.35, -1.0);
  scene.add(coreBase);
  const aiCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.95, 0),
    makePlasticMat('#C084FC', { emissive: 0x8b5cf6, emissiveIntensity: 0.9, roughness: 0.15 })
  );
  aiCore.position.set(0.4, 2.7, -1.0);
  scene.add(aiCore);
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.08, 8, 32), makePlasticMat('#38BDF8', { emissive: 0x00a2ff, emissiveIntensity: 0.9 }));
  ring1.position.copy(aiCore.position);
  scene.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.06, 8, 32), makePlasticMat('#39D98A', { emissive: 0x00e096, emissiveIntensity: 0.8 }));
  ring2.position.copy(aiCore.position);
  scene.add(ring2);

  // Automated workflow machine on right
  const mach = new THREE.Mesh(createRoundedBox(2.0, 2.6, 1.8, 0.12, 1), makePlasticMat('#334155', { roughness: 0.35 }));
  mach.position.set(3.4, 1.3, 0.4);
  mach.castShadow = true;
  scene.add(mach);
  const machScr = createScreenPanel(1.45, 0.95, (ctx, w, h) => {
    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#39D98A'; ctx.font = 'bold 34px Consolas, monospace';
    ctx.textAlign = 'center'; ctx.fillText('AUTO-FLOW', w / 2, 90);
    ctx.fillStyle = '#C084FC'; ctx.font = 'bold 28px Consolas, monospace';
    ctx.fillText('NODE > RUN', w / 2, 175);
    ctx.fillStyle = '#00A2FF'; ctx.fillRect(50, 230, 412, 34);
  }, 0.85);
  machScr.position.set(3.4, 1.75, 1.32);
  scene.add(machScr);

  // Orbiting friendly helper bot cube
  const bot = new THREE.Group();
  const botBody = new THREE.Mesh(createRoundedBox(0.9, 0.72, 0.78, 0.14, 2), makePlasticMat('#E2E8F0', { roughness: 0.28 }));
  bot.add(botBody);
  const botVisor = new THREE.Mesh(createRoundedBox(0.7, 0.3, 0.12, 0.05, 1), makePlasticMat('#00E096', { emissive: 0x00e096, emissiveIntensity: 0.9 }));
  botVisor.position.z = 0.38;
  bot.add(botVisor);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8), makePlasticMat('#94A3B8'));
  ant.position.y = 0.5;
  bot.add(ant);
  const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), makePlasticMat('#FFD84D', { emissive: 0xf5b700, emissiveIntensity: 0.95 }));
  antTip.position.y = 0.74;
  bot.add(antTip);
  scene.add(bot);

  // Roblox scientist / AI dev avatar
  const scientist = createAvatar({
    skin: '#E0AC7E',
    shirt: '#F8FAFC',
    shirtAccent: '#8B5CF6',
    shirtStyle: 'labcoat',
    pants: '#1E293B',
    hairStyle: 'developer',
    glasses: true,
    expr: 'smile',
    scale: 0.94,
  });
  scientist.root.position.set(-2.6, 0.05, 0.85);
  scientist.root.rotation.y = 0.78;
  scene.add(scientist.root);

  function update(u) {
    const a = u * Math.PI * 2;
    aiCore.rotation.y = a;
    aiCore.position.y = 2.7 + Math.sin(a * 2) * 0.22;
    ring1.rotation.x = a;
    ring1.rotation.y = a * 2;
    ring2.rotation.z = -a;
    ring2.rotation.x = Math.PI / 3 + Math.sin(a) * 0.4;
    bot.position.set(0.4 + Math.cos(a) * 2.5, 3.35 + Math.sin(a * 2) * 0.3, -1.0 + Math.sin(a) * 2.0);
    bot.rotation.y = -a;
    scientist.bodyPivot.position.y = 1.32 + Math.sin(a * 2) * 0.06;
    scientist.armR.rotation.x = -1.15 + Math.sin(a * 2) * 0.2;
  }

  function drawOverlay(ctx, w, h, u) {
    drawPill(ctx, 14, 14, 88, 24, 'ZONE 03', 'rgba(15,23,42,0.88)', '#8B5CF6', '#C084FC', 'bold 11px "Segoe UI", sans-serif');
    drawHudCorners(ctx, w, h, 8, 12, 'rgba(192,132,252,0.7)', 2);
    drawSparkle(ctx, w - 34, 34, 6 + Math.sin(u * Math.PI * 4) * 2, '#C084FC', 0.9);
  }

  return { scene, camera, update, drawOverlay, width: 460, height: 300 };
}
