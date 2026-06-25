// ── 3D PARTICLE FIELD (THREE.JS) ──────────────────────────────
(function () {
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.z = 500;

  const N = 4000;
  const positions = new Float32Array(N * 3);
  const colors    = new Float32Array(N * 3);
  const sizes     = new Float32Array(N);

  const paletteCyan   = new THREE.Color(0x00d4ff);
  const paletteViolet = new THREE.Color(0x7b2fff);
  const paletteGreen  = new THREE.Color(0x00ff88);
  const paletteWhite  = new THREE.Color(0xffffff);

  for (let i = 0; i < N; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 1400;

    const r = Math.random();
    const c = r < 0.38 ? paletteCyan
            : r < 0.65 ? paletteViolet
            : r < 0.82 ? paletteGreen
            : paletteWhite;

    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
    sizes[i] = Math.random() * 2.8 + 0.4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      varying float vAlpha;
      uniform float uTime;
      void main() {
        vColor = color;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        float dist = length(mvPos.xyz);
        vAlpha = smoothstep(900.0, 80.0, dist);
        float pulse = sin(uTime * 1.2 + position.x * 0.01) * 0.3 + 1.0;
        gl_PointSize = size * pulse * (380.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float alpha = (1.0 - d * 2.0) * vAlpha;
        gl_FragColor = vec4(vColor, alpha * 0.85);
      }
    `,
    uniforms: { uTime: { value: 0 } }
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Connection lines
  const lineGroup = new THREE.Group();
  scene.add(lineGroup);
  const lineCount = 120;

  for (let i = 0; i < lineCount; i++) {
    const idx1 = Math.floor(Math.random() * N);
    const idx2 = Math.floor(Math.random() * N);
    const lGeo = new THREE.BufferGeometry();
    const pts = new Float32Array(6);
    for (let k = 0; k < 3; k++) {
      pts[k]     = positions[idx1 * 3 + k];
      pts[3 + k] = positions[idx2 * 3 + k];
    }
    lGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const lMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: Math.random() * 0.06 + 0.01,
      blending: THREE.AdditiveBlending
    });
    lineGroup.add(new THREE.Line(lGeo, lMat));
  }

  let mx = 0, my = 0, targetMx = 0, targetMy = 0;
  window.addEventListener('mousemove', e => {
    targetMx = (e.clientX / window.innerWidth  - 0.5) * 0.4;
    targetMy = (e.clientY / window.innerHeight - 0.5) * 0.3;
  });

  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    mat.uniforms.uTime.value = t;

    mx += (targetMx - mx) * 0.05;
    my += (targetMy - my) * 0.05;

    particles.rotation.y  = t * 0.016 + mx * 0.6;
    particles.rotation.x  = t * 0.008 + my * 0.4;
    lineGroup.rotation.y  = t * 0.011 + mx * 0.45;
    lineGroup.rotation.x  = t * 0.005 + my * 0.28;

    camera.position.y = -scrollY * 0.1;
    renderer.render(scene, camera);
  }
  animate();
})();
