// ============================================================================
// DEVELCODE × GLAUCO GUEDES — MOTOR VISUAL 3D (THREE.JS + SHADER PROCEDURAL + FALLBACK)
// Renderiza o núcleo geométrico 'X', pilares prismáticos, shader GLSL procedural,
// partículas interativas e detecção WebGPU/WebGL com fallback Canvas 2D.
// ============================================================================

export class DevelHeroScene {
  constructor(containerId, onEngineReady = null) {
    this.container = document.getElementById(containerId);
    this.onEngineReady = onEngineReady;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.isPaused = false;
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.dragOffset = { x: 0, y: 0 };
    this.isDragging = false;
    this.lastPointer = { x: 0, y: 0 };
    this.scrollProgress = 0;
    this.animationFrameId = null;
    this.mode = "none";
    this.focusPreset = 0;
    this.webgpuSupported = typeof navigator !== "undefined" && "gpu" in navigator;

    if (!this.container) return;
    this.init();
  }

  notifyEngine(label) {
    if (typeof this.onEngineReady === "function") {
      this.onEngineReady(label);
    }
  }

  setFocusPreset(index) {
    this.focusPreset = index % 3;
  }

  async init() {
    window.addEventListener(
      "mousemove",
      (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        this.mouse.targetX = nx;
        this.mouse.targetY = ny;

        if (this.isDragging) {
          const dx = e.clientX - this.lastPointer.x;
          const dy = e.clientY - this.lastPointer.y;
          this.dragOffset.y += dx * 0.008;
          this.dragOffset.x = Math.max(-0.9, Math.min(0.9, this.dragOffset.x + dy * 0.006));
          this.lastPointer = { x: e.clientX, y: e.clientY };
        }
      },
      { passive: true }
    );

    this.container.addEventListener("pointerdown", (e) => {
      this.isDragging = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointerup", () => {
      this.isDragging = false;
    });

    window.addEventListener(
      "scroll",
      () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        this.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", () => {
      this.isPaused = document.hidden;
    });

    try {
      const THREE = await import("https://esm.sh/three@0.169.0");
      this.setupThreeWebGL(THREE);
    } catch (_err) {
      this.setupCanvas2DFallback();
    }
  }

  setReducedMotion(flag) {
    this.reducedMotion = Boolean(flag);
  }

  setupThreeWebGL(THREE) {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch (_e) {
      this.setupCanvas2DFallback();
      return;
    }

    this.mode = "webgl";
    const engineLabel = this.webgpuSupported
      ? "Three.js WebGL2 (WebGPU Ready)"
      : "Three.js WebGL2 + GLSL";
    this.notifyEngine(engineLabel);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    this.container.innerHTML = "";
    this.container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 11);

    // Iluminação arquitetônica azul cobalto + luz fria superior
    const ambient = new THREE.AmbientLight(0x93c5fd, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x0052ff, 46, 32);
    keyLight.position.set(4.5, 3.2, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 30, 28);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.9, 0.1, 0);
    scene.add(coreGroup);

    // Shader procedural GLSL para campo de energia ao fundo do monograma
    const shaderUniforms = {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(0x0052ff) },
      uColorB: { value: new THREE.Color(0x38bdf8) }
    };

    const haloShaderMat = new THREE.ShaderMaterial({
      uniforms: shaderUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float dist = length(p);
          float wave = sin(dist * 10.0 - uTime * 2.2) * 0.5 + 0.5;
          float glow = smoothstep(1.0, 0.15, dist) * (0.28 + 0.16 * wave);
          vec3 col = mix(uColorA, uColorB, wave * 0.65);
          gl_FragColor = vec4(col, glow);
        }
      `
    });

    const haloPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), haloShaderMat);
    haloPlane.position.z = -1.6;
    coreGroup.add(haloPlane);

    // Núcleo geométrico "X" inspirado no monograma Develcode
    const ribbonMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0052ff,
      emissive: 0x00247a,
      emissiveIntensity: 0.72,
      metalness: 0.25,
      roughness: 0.18,
      transmission: 0.32,
      transparent: true,
      opacity: 0.94
    });

    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });

    const barGeo1 = new THREE.BoxGeometry(0.62, 4.3, 0.42);
    const bar1 = new THREE.Mesh(barGeo1, ribbonMaterial);
    bar1.rotation.z = Math.PI * 0.23;
    coreGroup.add(bar1);

    const bar2 = new THREE.Mesh(barGeo1, ribbonMaterial);
    bar2.rotation.z = -Math.PI * 0.23;
    bar2.position.z = 0.22;
    coreGroup.add(bar2);

    const wireFrameRing = new THREE.Mesh(new THREE.OctahedronGeometry(2.65, 1), wireMaterial);
    coreGroup.add(wireFrameRing);

    // Pilares prismáticos verticais translúcidos ao fundo
    const pillars = [];
    const pillarMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x0038b8,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.22
    });

    for (let i = 0; i < 9; i++) {
      const pGeo = new THREE.BoxGeometry(0.24, 7.6, 0.24);
      const pMesh = new THREE.Mesh(pGeo, pillarMat);
      pMesh.position.set(-1.6 + i * 0.52, 0, -2.4 + (i % 3) * 0.35);
      coreGroup.add(pMesh);
      pillars.push({ mesh: pMesh, offset: i * 0.65 });
    }

    // Campo de partículas interativas
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.35) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.06,
      transparent: true,
      opacity: 0.72
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const presetColors = [0x0052ff, 0x0ea5e9, 0x2563eb];

    const handleResize = () => {
      if (!this.container) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      coreGroup.position.x = w < 980 ? 0 : 2.9;
      coreGroup.position.y = w < 980 ? -1.4 : 0.1;
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    const clock = new THREE.Clock();
    const animate = () => {
      this.animationFrameId = requestAnimationFrame(animate);
      if (this.isPaused) return;

      const elapsed = clock.getElapsedTime();
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.06;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.06;

      const speedFactor = this.reducedMotion ? 0.08 : 1;
      shaderUniforms.uTime.value = elapsed * speedFactor;

      const targetHex = presetColors[this.focusPreset] || 0x0052ff;
      ribbonMaterial.color.lerp(new THREE.Color(targetHex), 0.05);

      coreGroup.rotation.y =
        this.dragOffset.y + this.mouse.x * 0.35 + Math.sin(elapsed * 0.45) * 0.18 * speedFactor;
      coreGroup.rotation.x =
        this.dragOffset.x + this.mouse.y * 0.22 + Math.cos(elapsed * 0.35) * 0.08 * speedFactor;

      // Parallax sutil com o scroll
      coreGroup.position.z = -this.scrollProgress * 2.4;

      wireFrameRing.rotation.z = elapsed * 0.14 * speedFactor;
      particles.rotation.y = elapsed * 0.03 * speedFactor + this.mouse.x * 0.12;
      particles.rotation.x = this.mouse.y * 0.08;

      pillars.forEach((p) => {
        p.mesh.position.y = Math.sin(elapsed * 0.9 + p.offset) * 0.25 * speedFactor;
      });

      renderer.render(scene, camera);
    };

    animate();
  }

  setupCanvas2DFallback() {
    this.mode = "canvas2d";
    this.notifyEngine("Canvas 2D Fallback");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    this.container.innerHTML = "";
    this.container.appendChild(canvas);

    const resize = () => {
      canvas.width = this.container.clientWidth || window.innerWidth;
      canvas.height = this.container.clientHeight || window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const nodes = Array.from({ length: 46 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.5 + Math.random() * 2.2
    }));

    const render2D = () => {
      this.animationFrameId = requestAnimationFrame(render2D);
      if (this.isPaused || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const speed = this.reducedMotion ? 0.1 : 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * speed;
        n.y += n.vy * speed;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96, 165, 250, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0, 82, 255, ${(1 - dist / 135) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    render2D();
  }
}
