/* Laboratory hero: a 3D microscope, built in code, that turns slowly while the
   nosepiece clicks between objectives and the stage light pulses.
   Uses assets/vendor/three.min.js (works offline). If WebGL is unavailable the
   SVG illustration in the markup stays visible instead. */
(() => {
  'use strict';
  const stage = document.getElementById('lb-3d');
  if (!stage || !window.THREE) return;
  const T = window.THREE;

  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = T.sRGBEncoding;
  stage.appendChild(renderer.domElement);
  stage.classList.add('is-3d');

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(28, 1, 0.1, 50);

  // Soft studio reflections, generated so no image files are needed
  const studio = new T.Scene();
  studio.background = new T.Color(0x20283f);
  [[0, 6, 0, 10, 0.4, 10, 0xffffff], [6, 1, 3, 0.4, 7, 7, 0xffffff], [-6, 1, -2, 0.4, 7, 7, 0xffd9c2], [0, -6, 0, 12, 0.4, 12, 0x25397e]].forEach(([x, y, z, w, h, d, c]) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: c }));
    m.position.set(x, y, z);
    studio.add(m);
  });
  const pmrem = new T.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.05).texture;
  pmrem.dispose();

  const key = new T.DirectionalLight(0xffffff, 1.0);
  key.position.set(3, 5, 6);
  scene.add(key, new T.AmbientLight(0xffffff, 0.3));

  // Hex brand colours are sRGB; convert so they render true to the palette
  const brand = (hex) => new T.Color(hex).convertSRGBToLinear();
  const enamel = new T.MeshPhysicalMaterial({ color: 0xf4f6fb, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, envMapIntensity: 0.6 });
  const navy = new T.MeshPhysicalMaterial({ color: brand(0x25397e), roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.55 });
  const orange = new T.MeshPhysicalMaterial({ color: brand(0xff6705), roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.5 });
  const metal = new T.MeshStandardMaterial({ color: 0xe8ecf4, roughness: 0.2, metalness: 1 });
  const rubber = new T.MeshStandardMaterial({ color: 0x1b2238, roughness: 0.7 });
  const glass = new T.MeshPhysicalMaterial({ color: brand(0x10bdac), roughness: 0.05, transparent: true, opacity: 0.45, envMapIntensity: 1.6, depthWrite: false });
  const lamp = new T.MeshBasicMaterial({ color: brand(0x5ee0d3) });

  const rounded = (w, h, r) => {
    const s = new T.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  // A rounded slab lying flat: w across, d deep, h tall, bottom at y = 0
  const slab = (w, d, h, r, mat) => {
    const geo = new T.ExtrudeGeometry(rounded(w, d, r), { depth: h, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 12 });
    geo.rotateX(-Math.PI / 2);
    return new T.Mesh(geo, mat);
  };
  const cyl = (r, h, mat, seg = 32) => new T.Mesh(new T.CylinderGeometry(r, r, h, seg), mat);

  // The eyepieces face +z (the viewer); the arm stands at the back
  const scope = new T.Group();

  scope.add(slab(1.5, 1.9, 0.26, 0.28, enamel));
  const trim = slab(1.56, 1.96, 0.04, 0.3, orange);
  trim.position.y = -0.02;
  scope.add(trim);

  // Arm: a C-shaped profile seen from the side, extruded across
  const arm = new T.Shape();
  arm.moveTo(-0.8, 0.26);
  arm.lineTo(-0.36, 0.26);
  arm.lineTo(-0.36, 1.2);
  arm.quadraticCurveTo(-0.34, 1.78, 0.02, 1.96);
  arm.lineTo(0.1, 2.3);
  arm.lineTo(-0.22, 2.44);
  arm.quadraticCurveTo(-0.84, 2.14, -0.8, 1.2);
  arm.closePath();
  const armGeo = new T.ExtrudeGeometry(arm, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3, curveSegments: 20 });
  armGeo.translate(0, 0, -0.21);
  armGeo.rotateY(-Math.PI / 2);
  scope.add(new T.Mesh(armGeo, navy));

  // Stage with a glass slide and a sample spot
  const stageY = 1.05, sampleZ = 0.28;
  const plate = slab(1.2, 1.0, 0.07, 0.08, rubber);
  plate.position.set(0, stageY, sampleZ - 0.05);
  scope.add(plate);
  const bracket = new T.Mesh(new T.BoxGeometry(0.34, 0.22, 0.5), navy);
  bracket.position.set(0, stageY - 0.02, -0.3);
  scope.add(bracket);
  const slide = new T.Mesh(new T.BoxGeometry(0.78, 0.018, 0.28), glass);
  slide.position.set(0, stageY + 0.12, sampleZ);
  slide.renderOrder = 2;
  scope.add(slide);
  const sampleMat = new T.MeshBasicMaterial({ color: brand(0xff6705), transparent: true });
  const sample = cyl(0.07, 0.01, sampleMat);
  sample.position.set(0, stageY + 0.135, sampleZ);
  scope.add(sample);
  [-1, 1].forEach((side) => {
    const clip = new T.Mesh(new T.BoxGeometry(0.06, 0.03, 0.34), metal);
    clip.position.set(side * 0.3, stageY + 0.14, sampleZ);
    scope.add(clip);
  });

  // Light source and condenser beneath the stage
  const lightBase = cyl(0.2, 0.06, metal);
  lightBase.position.set(0, 0.32, sampleZ);
  scope.add(lightBase);
  const bulb = cyl(0.14, 0.03, lamp);
  bulb.position.set(0, 0.365, sampleZ);
  scope.add(bulb);
  const condenser = cyl(0.12, 0.2, metal);
  condenser.position.set(0, stageY - 0.14, sampleZ);
  scope.add(condenser);
  const beamMat = new T.MeshBasicMaterial({ color: brand(0x5ee0d3), transparent: true, opacity: 0.25, blending: T.AdditiveBlending, depthWrite: false });
  const beam = new T.Mesh(new T.CylinderGeometry(0.1, 0.16, stageY - 0.6, 24, 1, true), beamMat);
  beam.position.set(0, (0.38 + stageY - 0.24) / 2, sampleZ);
  scope.add(beam);

  // Head with binocular eyepieces tilted toward the viewer
  const head = slab(0.66, 0.78, 0.3, 0.14, enamel);
  head.position.set(0, 2.2, 0.1);
  scope.add(head);
  const headBand = slab(0.7, 0.82, 0.04, 0.15, orange);
  headBand.position.set(0, 2.18, 0.1);
  scope.add(headBand);
  const tilt = 0.72, tubeLen = 0.6;
  [-1, 1].forEach((side) => {
    const dir = new T.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    const start = new T.Vector3(side * 0.13, 2.48, 0.2);
    const tube = cyl(0.085, tubeLen, navy);
    tube.rotation.x = tilt;
    tube.position.copy(start).addScaledVector(dir, tubeLen / 2);
    scope.add(tube);
    const cup = cyl(0.1, 0.1, rubber);
    cup.rotation.x = tilt;
    cup.position.copy(start).addScaledVector(dir, tubeLen + 0.03);
    scope.add(cup);
  });

  // Revolving nosepiece with three objectives
  const nose = new T.Group();
  nose.position.set(0, 2.06, sampleZ - 0.15);
  scope.add(nose);
  nose.add(cyl(0.27, 0.12, metal));
  const ringMats = [orange, new T.MeshPhysicalMaterial({ color: brand(0x10bdac), roughness: 0.3, clearcoat: 1 }), new T.MeshPhysicalMaterial({ color: brand(0x0867d5), roughness: 0.3, clearcoat: 1 })];
  [0.36, 0.46, 0.56].forEach((len, k) => {
    const a = (k * Math.PI * 2) / 3;
    const obj = new T.Group();
    obj.position.set(Math.sin(a) * 0.15, -0.06, Math.cos(a) * 0.15);
    const body = cyl(0.065, len, metal);
    body.position.y = -len / 2;
    const band = cyl(0.07, 0.05, ringMats[k]);
    band.position.y = -len * 0.62;
    const tip = cyl(0.04, 0.05, rubber);
    tip.position.y = -len - 0.02;
    obj.add(body, band, tip);
    nose.add(obj);
  });

  // Coarse and fine focus knobs on both sides of the arm
  const knobs = [];
  [-1, 1].forEach((side) => {
    const coarse = cyl(0.17, 0.1, orange);
    coarse.rotation.z = Math.PI / 2;
    coarse.position.set(side * 0.3, 1.0, -0.58);
    const fine = cyl(0.1, 0.08, navy);
    fine.rotation.z = Math.PI / 2;
    fine.position.set(side * 0.4, 1.0, -0.58);
    scope.add(coarse, fine);
    knobs.push(coarse, fine);
  });

  scope.position.y = -1.38;
  const spinner = new T.Group();
  spinner.add(scope);
  const lean = new T.Group();
  lean.rotation.x = 0.18;
  lean.add(spinner);
  scene.add(lean);

  // Small "cells" orbiting the microscope, in the brand colours
  const cells = new T.Group();
  const cellCols = [0xff6705, 0x10bdac, 0x0867d5, 0xffffff];
  for (let k = 0; k < 14; k++) {
    const r = 0.035 + (k % 4) * 0.014;
    const m = new T.Mesh(new T.SphereGeometry(r, 16, 12), new T.MeshBasicMaterial({ color: brand(cellCols[k % 4]), transparent: true, opacity: 0.85 }));
    const a = (k / 14) * Math.PI * 2;
    m.userData = { a, rad: 1.55 + (k % 3) * 0.2, y: -1 + ((k * 7) % 11) * 0.22, speed: 0.15 + (k % 5) * 0.04 };
    cells.add(m);
  }
  scene.add(cells);
  const placeCells = (time) => cells.children.forEach((m) => {
    const u = m.userData, a = u.a + time * u.speed;
    m.position.set(Math.cos(a) * u.rad, u.y + Math.sin(time * 0.8 + u.a * 3) * 0.12, Math.sin(a) * u.rad * 0.6);
  });

  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fov = T.MathUtils.degToRad(camera.fov);
    const needW = 3.6 / (2 * Math.tan(fov / 2) * camera.aspect);
    const needH = 3.3 / (2 * Math.tan(fov / 2));
    camera.position.set(0, 0, Math.max(needW, needH) + 1.2);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  const draw = () => renderer.render(scene, camera);

  spinner.rotation.y = -0.65; // a three-quarter view showing the curve of the arm
  placeCells(0);
  fit();
  draw();
  new ResizeObserver(() => { fit(); draw(); }).observe(stage);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // One full turn every 16 seconds; the nosepiece clicks to the next objective
  // every few seconds and the focus knobs turn with it. Pauses while off screen.
  const SPEED = (Math.PI * 2) / 16, STEP = (Math.PI * 2) / 3, EVERY = 3.4, SWITCH = 0.7;
  let visible = true, last = 0, time = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; }).observe(stage);
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { last = 0; return; }
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    time += dt;

    spinner.rotation.y += SPEED * dt;
    lean.position.y = Math.sin(time * 0.9) * 0.05;

    const phase = time % EVERY;
    const k = Math.floor(time / EVERY);
    const ease = phase < SWITCH ? 0.5 - Math.cos((phase / SWITCH) * Math.PI) / 2 : 1;
    nose.rotation.y = (k + ease) * STEP;
    const knobTurn = (k + ease) * 1.4;
    knobs.forEach((n, i) => { n.rotation.x = i % 2 ? -knobTurn * 2 : knobTurn; });

    // The light dims while the objective moves, then brightens on the sample
    const glow = phase < SWITCH ? 0.35 : 0.6 + Math.sin(time * 2.4) * 0.25;
    beamMat.opacity = 0.12 + glow * 0.3;
    sampleMat.opacity = 0.55 + glow * 0.45;

    placeCells(time);
    draw();
  };
  requestAnimationFrame(tick);
})();

/* Visit journey: on narrow screens the rail runs down the left, so end it at the
   centre of the last step's icon (the last card's height varies with its text). */
(() => {
  'use strict';
  const journey = document.querySelector('.lb-journey');
  if (!journey) return;
  const rail = journey.querySelector('.lb-rail');
  const icons = journey.querySelectorAll('.lb-step-icon');
  const place = () => {
    rail.style.bottom = '';
    if (getComputedStyle(rail).width !== '4px') return;
    // offsets, not screen positions, so the scroll-in animation can't skew it
    const last = icons[icons.length - 1], steps = last.offsetParent;
    rail.style.bottom = Math.round(journey.offsetHeight - (steps.offsetTop + last.offsetTop + last.offsetHeight / 2)) + 'px';
  };
  place();
  new ResizeObserver(place).observe(journey);
})();
