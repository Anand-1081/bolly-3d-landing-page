/* ---------------------------------------------------------
   bolly — interactive 3D shampoo bottle
   Built with three.js r128 (procedural geometry, no external
   model files needed). Drag / swipe to rotate on desktop
   and mobile.
--------------------------------------------------------- */

(function () {
  const stage = document.getElementById('stage');
  const canvas = document.getElementById('bottle-canvas');
  const dragHint = document.getElementById('dragHint');

  // ---------- renderer / scene / camera ----------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.15, 9);

  function sizeRenderer() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  // ---------- lights ----------
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));

  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(3, 5, 4);
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xc9b8ff, 0.6);
  fill.position.set(-4, 2, 3);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffffff, 0.8);
  rim.position.set(0, 3, -5);
  scene.add(rim);

  // ---------- label texture (canvas) ----------
  function makeLabelTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 640;
    const ctx = c.getContext('2d');

    // base violet gradient
    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#6f4de0');
    grad.addColorStop(1, '#4a2fc4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // subtle top sheen band
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, 0, c.width, 40);

    // small top label
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('HAIRCARE', 46, 150);

    // logo
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 900 88px Georgia, serif';
    ctx.fillText('bolly', 40, 260);

    // divider line
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46, 300);
    ctx.lineTo(300, 300);
    ctx.stroke();

    // product name
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Clarify', 44, 380);
    ctx.font = '400 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Shampoo', 44, 420);

    // volume
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('300 ml e', 44, 470);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    return tex;
  }

  const labelTexture = makeLabelTexture();

  // ---------- bottle group ----------
  const bottle = new THREE.Group();
  scene.add(bottle);

  const violetMat = new THREE.MeshPhysicalMaterial({
    color: 0x5b3fd9,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    map: null
  });

  const labelMat = new THREE.MeshPhysicalMaterial({
    map: labelTexture,
    roughness: 0.35,
    metalness: 0.02,
    clearcoat: 0.5
  });

  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f4f4,
    roughness: 0.35,
    metalness: 0.05,
    clearcoat: 0.4
  });

  const capMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 0.8
  });

  // body — slightly barrel-shaped bottle using a lathe profile
  const profilePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.86, 0.0),
    new THREE.Vector2(0.92, 0.15),
    new THREE.Vector2(0.95, 0.6),
    new THREE.Vector2(0.95, 2.6),
    new THREE.Vector2(0.9, 2.95),
    new THREE.Vector2(0.7, 3.15),
    new THREE.Vector2(0.42, 3.25),
    new THREE.Vector2(0.42, 3.55),
  ];
  const bodyGeo = new THREE.LatheGeometry(profilePts, 64);
  const body = new THREE.Mesh(bodyGeo, violetMat);
  body.position.y = -1.7;
  bottle.add(body);

  // label plane wrapped via cylinder (front-facing panel look)
  const labelGeo = new THREE.CylinderGeometry(0.965, 0.965, 1.9, 64, 1, true, Math.PI * 0.62, Math.PI * 0.86);
  const label = new THREE.Mesh(labelGeo, labelMat);
  label.position.y = -0.55;
  bottle.add(label);

  // neck collar
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 0.12, 48),
    whiteMat
  );
  collar.position.y = 1.91;
  bottle.add(collar);

  // pump head (disc)
  const pumpBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.44, 0.22, 48),
    whiteMat
  );
  pumpBase.position.y = 2.08;
  bottle.add(pumpBase);

  // pump body (the raised dispenser top)
  const pumpTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.3, 0.5, 32),
    whiteMat
  );
  pumpTop.position.y = 2.45;
  bottle.add(pumpTop);

  // nozzle housing (box-ish)
  const nozzleHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.24, 0.62),
    whiteMat
  );
  nozzleHousing.position.set(0, 2.78, 0.05);
  bottle.add(nozzleHousing);

  // nozzle spout
  const nozzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.08, 0.55, 20),
    whiteMat
  );
  nozzle.rotation.z = Math.PI / 2;
  nozzle.position.set(0.42, 2.78, 0.28);
  bottle.add(nozzle);

  // subtle contact shadow
  const shadowGeo = new THREE.CircleGeometry(1.15, 48);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.16
  });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -3.45;
  bottle.add(shadow);

  bottle.scale.setScalar(1.0);
  bottle.position.y = 0.15;

  // ---------- interaction: drag / swipe to rotate ----------
  let targetRotY = 0.35;
  let targetRotX = 0;
  let currentRotY = targetRotY;
  let currentRotX = 0;

  let isDragging = false;
  let lastX = 0, lastY = 0;
  let idleTimer = null;
  let autoRotate = true;

  function pointerDown(x, y) {
    isDragging = true;
    autoRotate = false;
    lastX = x; lastY = y;
    dragHint.classList.add('hide');
    clearTimeout(idleTimer);
  }
  function pointerMove(x, y) {
    if (!isDragging) return;
    const dx = x - lastX;
    const dy = y - lastY;
    lastX = x; lastY = y;
    targetRotY += dx * 0.0085;
    targetRotX += dy * 0.006;
    targetRotX = Math.max(-0.35, Math.min(0.35, targetRotX));
  }
  function pointerUp() {
    isDragging = false;
    idleTimer = setTimeout(() => { autoRotate = true; }, 2200);
  }

  // mouse
  stage.addEventListener('mousedown', (e) => pointerDown(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => pointerMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', pointerUp);

  // touch
  stage.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    pointerDown(t.clientX, t.clientY);
  }, { passive: true });
  stage.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    pointerMove(t.clientX, t.clientY);
  }, { passive: true });
  stage.addEventListener('touchend', pointerUp);

  // ---------- render loop ----------
  function animate() {
    requestAnimationFrame(animate);

    if (autoRotate && !isDragging) {
      targetRotY += 0.0028;
    }

    currentRotY += (targetRotY - currentRotY) * 0.12;
    currentRotX += (targetRotX - currentRotX) * 0.12;

    bottle.rotation.y = currentRotY;
    bottle.rotation.x = currentRotX;

    renderer.render(scene, camera);
  }

  function fitCameraToStage() {
    sizeRenderer();
  }

  window.addEventListener('resize', fitCameraToStage);
  fitCameraToStage();
  animate();
})();
