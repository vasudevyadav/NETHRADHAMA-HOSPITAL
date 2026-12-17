/* Suman Opticals hero: 3D eyeglasses, built in code, turning 360 degrees.
   Uses assets/vendor/three.min.js (works offline). If WebGL is unavailable the
   SVG illustration in the markup stays visible instead. */
(() => {
  'use strict';
  const stage = document.getElementById('op-3d');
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

  const acetate = new T.MeshPhysicalMaterial({ color: 0x25397e, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.55 });
  const accent = new T.MeshPhysicalMaterial({ color: 0xff6705, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.5 });
  // Hex brand colours are sRGB; convert so they render true to the palette
  acetate.color.convertSRGBToLinear();
  accent.color.convertSRGBToLinear();
  const metal = new T.MeshStandardMaterial({ color: 0xe8ecf4, roughness: 0.2, metalness: 1 });
  const glass = new T.MeshPhysicalMaterial({ color: 0xbfd9ff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false, envMapIntensity: 1.6 });

  const rounded = (path, cx, cy, w, h, r) => {
    const x = cx - w / 2, y = cy - h / 2;
    path.moveTo(x + r, y);
    path.lineTo(x + w - r, y);
    path.quadraticCurveTo(x + w, y, x + w, y + r);
    path.lineTo(x + w, y + h - r);
    path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    path.lineTo(x + r, y + h);
    path.quadraticCurveTo(x, y + h, x, y + h - r);
    path.lineTo(x, y + r);
    path.quadraticCurveTo(x, y, x + r, y);
    return path;
  };

  const LENS_W = 1.42, LENS_H = 1.08, LENS_X = 0.9, RIM = 0.13;
  const glasses = new T.Group();

  [-1, 1].forEach((side) => {
    const cx = side * LENS_X;
    // Rim: a solid rounded frame with the lens opening cut out
    const rimShape = rounded(new T.Shape(), cx, 0, LENS_W + RIM * 2, LENS_H + RIM * 2, 0.4);
    rimShape.holes.push(rounded(new T.Path(), cx, 0, LENS_W, LENS_H, 0.3));
    const rim = new T.Mesh(new T.ExtrudeGeometry(rimShape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 20 }), acetate);
    rim.position.z = -0.05;
    glasses.add(rim);

    const lens = new T.Mesh(new T.ShapeGeometry(rounded(new T.Shape(), cx, 0, LENS_W + 0.02, LENS_H + 0.02, 0.3), 20), glass);
    lens.renderOrder = 2;
    glasses.add(lens);

    // Hinge block
    const hx = side * (LENS_X + LENS_W / 2 + RIM + 0.05);
    const hinge = new T.Mesh(new T.BoxGeometry(0.22, 0.15, 0.13), acetate);
    hinge.position.set(hx - side * 0.05, 0.2, -0.04);
    glasses.add(hinge);
    const pin = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 0.17, 12), metal);
    pin.position.set(hx + side * 0.03, 0.2, -0.11);
    glasses.add(pin);

    // Temple arm, seen from the side: straight, then curving down behind the ear
    const armShape = new T.Shape();
    armShape.moveTo(0, 0.065);
    armShape.lineTo(2.25, 0.05);
    armShape.lineTo(2.25, -0.05);
    armShape.lineTo(0, -0.065);
    armShape.closePath();
    const armOpts = { depth: 0.05, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 };
    const armGeo = new T.ExtrudeGeometry(armShape, armOpts);
    armGeo.rotateY(Math.PI / 2);
    const arm = new T.Mesh(armGeo, acetate);
    arm.position.set(hx + side * 0.01 - 0.025, 0.2, -0.13);
    glasses.add(arm);

    const tipShape = new T.Shape();
    tipShape.moveTo(0, 0.05);
    tipShape.quadraticCurveTo(0.55, 0.05, 0.92, -0.42);
    tipShape.lineTo(0.84, -0.5);
    tipShape.quadraticCurveTo(0.5, -0.07, 0, -0.05);
    tipShape.closePath();
    const tipGeo = new T.ExtrudeGeometry(tipShape, Object.assign({ curveSegments: 16 }, armOpts));
    tipGeo.rotateY(Math.PI / 2);
    const tip = new T.Mesh(tipGeo, accent);
    tip.position.set(hx + side * 0.01 - 0.025, 0.2, -2.38);
    glasses.add(tip);

    // Nose pad
    const pad = new T.Mesh(new T.SphereGeometry(0.06, 16, 12), metal);
    pad.scale.set(0.7, 1.4, 0.7);
    pad.position.set(side * 0.13, -0.2, -0.13);
    glasses.add(pad);
  });

  // Bridge
  const bridgeCurve = new T.QuadraticBezierCurve3(new T.Vector3(-0.2, 0.2, 0), new T.Vector3(0, 0.36, 0.03), new T.Vector3(0.2, 0.2, 0));
  glasses.add(new T.Mesh(new T.TubeGeometry(bridgeCurve, 24, 0.065, 12, false), acetate));

  // Turn around the middle of the whole frame, not just the front
  glasses.position.z = 1.45;
  const spinner = new T.Group();
  spinner.add(glasses);
  const tilt = new T.Group();
  tilt.rotation.x = 0.16;
  tilt.add(spinner);
  scene.add(tilt);

  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the widest view (front-on, about 3.9 units) inside the stage
    const fov = T.MathUtils.degToRad(camera.fov);
    const needW = 4.15 / (2 * Math.tan(fov / 2) * camera.aspect);
    const needH = 3.1 / (2 * Math.tan(fov / 2));
    camera.position.set(0, 0, Math.max(needW, needH) + 1.6);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  };
  const draw = () => renderer.render(scene, camera);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  spinner.rotation.y = -0.5; // a flattering three-quarter view to start from
  fit();
  draw();
  new ResizeObserver(() => { fit(); draw(); }).observe(stage);
  if (still) return;

  // One full turn every 9 seconds; pauses while off screen to save battery
  const SPEED = (Math.PI * 2) / 9;
  let visible = true, last = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; }).observe(stage);
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { last = 0; return; }
    if (last) spinner.rotation.y += SPEED * Math.min((t - last) / 1000, 0.1);
    last = t;
    draw();
  };
  requestAnimationFrame(tick);
})();
