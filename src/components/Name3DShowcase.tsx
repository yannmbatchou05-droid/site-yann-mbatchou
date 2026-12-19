import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { AnimatedSantaSleighTeam } from './ChristmasDecorations';

// Pre-allocated math helpers outside render loop (zero GC)
const _vec3 = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _euler = new THREE.Euler();
const _scaleVec = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _mouseNdc = new THREE.Vector2();

interface GlyphDef {
  shape: THREE.Shape;
  width: number;
}

function buildGlyph(char: string): GlyphDef {
  const s = new THREE.Shape();

  switch (char) {
    case 'Y': {
      s.moveTo(0.29, 0);
      s.lineTo(0.47, 0);
      s.lineTo(0.47, 0.44);
      s.lineTo(0.76, 1.0);
      s.lineTo(0.56, 1.0);
      s.lineTo(0.38, 0.62);
      s.lineTo(0.2, 1.0);
      s.lineTo(0.0, 1.0);
      s.lineTo(0.29, 0.44);
      s.closePath();
      return { shape: s, width: 0.76 };
    }

    case 'A': {
      s.moveTo(0.0, 0);
      s.lineTo(0.19, 0);
      s.lineTo(0.25, 0.22);
      s.lineTo(0.53, 0.22);
      s.lineTo(0.59, 0);
      s.lineTo(0.78, 0);
      s.lineTo(0.49, 1.0);
      s.lineTo(0.29, 1.0);
      s.closePath();

      const hole = new THREE.Path();
      hole.moveTo(0.29, 0.38);
      hole.lineTo(0.39, 0.75);
      hole.lineTo(0.49, 0.38);
      hole.closePath();
      s.holes.push(hole);
      return { shape: s, width: 0.78 };
    }

    case 'N': {
      s.moveTo(0.0, 0);
      s.lineTo(0.18, 0);
      s.lineTo(0.18, 0.64);
      s.lineTo(0.58, 0);
      s.lineTo(0.76, 0);
      s.lineTo(0.76, 1.0);
      s.lineTo(0.58, 1.0);
      s.lineTo(0.58, 0.36);
      s.lineTo(0.18, 1.0);
      s.lineTo(0.0, 1.0);
      s.closePath();
      return { shape: s, width: 0.76 };
    }

    case 'M': {
      s.moveTo(0.0, 0);
      s.lineTo(0.18, 0);
      s.lineTo(0.18, 0.66);
      s.lineTo(0.38, 0.24);
      s.lineTo(0.5, 0.24);
      s.lineTo(0.7, 0.66);
      s.lineTo(0.7, 0);
      s.lineTo(0.88, 0);
      s.lineTo(0.88, 1.0);
      s.lineTo(0.69, 1.0);
      s.lineTo(0.44, 0.46);
      s.lineTo(0.19, 1.0);
      s.lineTo(0.0, 1.0);
      s.closePath();
      return { shape: s, width: 0.88 };
    }

    case 'B': {
      s.moveTo(0.0, 0);
      s.lineTo(0.46, 0);
      s.quadraticCurveTo(0.74, 0.0, 0.74, 0.26);
      s.quadraticCurveTo(0.74, 0.45, 0.57, 0.51);
      s.quadraticCurveTo(0.7, 0.57, 0.7, 0.76);
      s.quadraticCurveTo(0.7, 1.0, 0.44, 1.0);
      s.lineTo(0.0, 1.0);
      s.closePath();

      const topHole = new THREE.Path();
      topHole.moveTo(0.18, 0.59);
      topHole.lineTo(0.18, 0.83);
      topHole.lineTo(0.42, 0.83);
      topHole.quadraticCurveTo(0.52, 0.83, 0.52, 0.71);
      topHole.quadraticCurveTo(0.52, 0.59, 0.42, 0.59);
      topHole.closePath();
      s.holes.push(topHole);

      const botHole = new THREE.Path();
      botHole.moveTo(0.18, 0.17);
      botHole.lineTo(0.18, 0.42);
      botHole.lineTo(0.44, 0.42);
      botHole.quadraticCurveTo(0.55, 0.42, 0.55, 0.295);
      botHole.quadraticCurveTo(0.55, 0.17, 0.44, 0.17);
      botHole.closePath();
      s.holes.push(botHole);
      return { shape: s, width: 0.74 };
    }

    case 'T': {
      s.moveTo(0.28, 0);
      s.lineTo(0.46, 0);
      s.lineTo(0.46, 0.82);
      s.lineTo(0.74, 0.82);
      s.lineTo(0.74, 1.0);
      s.lineTo(0.0, 1.0);
      s.lineTo(0.0, 0.82);
      s.lineTo(0.28, 0.82);
      s.closePath();
      return { shape: s, width: 0.74 };
    }

    case 'C': {
      s.moveTo(0.72, 0.74);
      s.lineTo(0.54, 0.69);
      s.quadraticCurveTo(0.49, 0.83, 0.37, 0.83);
      s.quadraticCurveTo(0.19, 0.83, 0.19, 0.5);
      s.quadraticCurveTo(0.19, 0.17, 0.37, 0.17);
      s.quadraticCurveTo(0.49, 0.17, 0.54, 0.31);
      s.lineTo(0.72, 0.26);
      s.quadraticCurveTo(0.65, 0.0, 0.37, 0.0);
      s.quadraticCurveTo(0.0, 0.0, 0.0, 0.5);
      s.quadraticCurveTo(0.0, 1.0, 0.37, 1.0);
      s.quadraticCurveTo(0.65, 1.0, 0.72, 0.74);
      s.closePath();
      return { shape: s, width: 0.72 };
    }

    case 'H': {
      s.moveTo(0.0, 0);
      s.lineTo(0.18, 0);
      s.lineTo(0.18, 0.41);
      s.lineTo(0.58, 0.41);
      s.lineTo(0.58, 0);
      s.lineTo(0.76, 0);
      s.lineTo(0.76, 1.0);
      s.lineTo(0.58, 1.0);
      s.lineTo(0.58, 0.59);
      s.lineTo(0.18, 0.59);
      s.lineTo(0.18, 1.0);
      s.lineTo(0.0, 1.0);
      s.closePath();
      return { shape: s, width: 0.76 };
    }

    case 'O': {
      s.absellipse(0.39, 0.5, 0.39, 0.5, 0, Math.PI * 2, false, 0);
      const hole = new THREE.Path();
      hole.absellipse(0.39, 0.5, 0.2, 0.32, 0, Math.PI * 2, true, 0);
      s.holes.push(hole);
      return { shape: s, width: 0.78 };
    }

    case 'U': {
      s.moveTo(0.0, 1.0);
      s.lineTo(0.18, 1.0);
      s.lineTo(0.18, 0.35);
      s.quadraticCurveTo(0.18, 0.17, 0.38, 0.17);
      s.quadraticCurveTo(0.58, 0.17, 0.58, 0.35);
      s.lineTo(0.58, 1.0);
      s.lineTo(0.76, 1.0);
      s.lineTo(0.76, 0.35);
      s.quadraticCurveTo(0.76, 0.0, 0.38, 0.0);
      s.quadraticCurveTo(0.0, 0.0, 0.0, 0.35);
      s.closePath();
      return { shape: s, width: 0.76 };
    }

    default:
      return { shape: s, width: 0.5 };
  }
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    grad.addColorStop(0, 'rgba(37, 72, 232, 0.13)');
    grad.addColorStop(0.55, 'rgba(37, 72, 232, 0.04)');
    grad.addColorStop(1, 'rgba(37, 72, 232, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface Name3DShowcaseProps {
  isDark?: boolean;
  ariaLabel?: string;
}

export const Name3DShowcase: React.FC<Name3DShowcaseProps> = ({
  isDark = false,
  ariaLabel = 'Nom Yann Mbatchou en typographie 3D bleue intégrée au fond',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);
  const themeRefs = useRef<{
    front: THREE.MeshPhysicalMaterial | null;
    bevel: THREE.MeshPhysicalMaterial | null;
    speck: THREE.MeshStandardMaterial | null;
    hemi: THREE.HemisphereLight | null;
    rim: THREE.DirectionalLight | null;
    shadowMat: THREE.MeshBasicMaterial | null;
  }>({
    front: null,
    bevel: null,
    speck: null,
    hemi: null,
    rim: null,
    shadowMat: null,
  });

  useEffect(() => {
    const { front, bevel, speck, hemi, rim, shadowMat } = themeRefs.current;
    if (front && bevel) {
      if (isDark) {
        front.color.setHex(0x3b82f6);
        front.emissive.setHex(0x2563eb);
        front.emissiveIntensity = 0.28;
        bevel.color.setHex(0x93c5fd);
        bevel.emissive.setHex(0x3b82f6);
        bevel.emissiveIntensity = 0.35;
      } else {
        front.color.setHex(0x1e38b8);
        front.emissive.setHex(0x1d4ed8);
        front.emissiveIntensity = 0.1;
        bevel.color.setHex(0x3b82f6);
        bevel.emissive.setHex(0x2563eb);
        bevel.emissiveIntensity = 0.14;
      }
    }
    if (speck) {
      speck.color.setHex(isDark ? 0x93c5fd : 0x3b82f6);
      speck.opacity = isDark ? 0.5 : 0.36;
    }
    if (hemi) {
      hemi.intensity = isDark ? 1.7 : 1.45;
    }
    if (rim) {
      rim.intensity = isDark ? 2.2 : 1.7;
    }
    if (shadowMat) {
      shadowMat.opacity = isDark ? 0.35 : 0.85;
    }
  }, [isDark]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setFallback(true);
      return;
    }

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = mount.clientWidth || 560;
    const height = mount.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);

    // Dynamically fit camera distance so wide MBATCHOU row never clips at any viewport aspect
    const fitCameraToWidth = (aspect: number) => {
      const targetHalfWidth = 3.25; // generous padding beyond MBATCHOU edges + 3D tilt
      const halfFovRad = THREE.MathUtils.degToRad(camera.fov / 2);
      const neededZ = targetHalfWidth / (Math.tan(halfFovRad) * Math.max(aspect, 0.72));
      camera.position.set(0, 0.12, Math.max(8.4, neededZ));
      camera.lookAt(0, 0, 0);
    };
    fitCameraToWidth(width / height);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x93c5fd, 1.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.7);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Moderate 3D Blue Materials
    const frontBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e38b8,
      roughness: 0.18,
      metalness: 0.15,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.1,
    });

    const bevelBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.28,
      metalness: 0.4,
      clearcoat: 0.75,
      emissive: 0x2563eb,
      emissiveIntensity: 0.14,
    });

    interface LetterNode {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      phase: number;
      appearDelay: number;
      spinTarget: number;
    }

    const letterNodes: LetterNode[] = [];
    const clickableMeshes: THREE.Mesh[] = [];
    const geometriesToDispose: THREE.BufferGeometry[] = [];

    const buildWordRow = (
      word: string,
      yOffset: number,
      letterScale: number,
      gap: number,
      startPhase: number,
      baseDelay: number
    ) => {
      const glyphs = word.split('').map((ch) => buildGlyph(ch));
      const totalWidth =
        glyphs.reduce((sum, g) => sum + g.width * letterScale, 0) +
        gap * (glyphs.length - 1);
      let cursorX = -totalWidth / 2;

      glyphs.forEach((g, idx) => {
        const geo = new THREE.ExtrudeGeometry(g.shape, {
          depth: 0.24,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.016,
          bevelSegments: 4,
          curveSegments: 20,
        });
        const w = g.width * letterScale;
        geo.scale(letterScale, letterScale, 1);
        geo.translate(-w / 2, -0.5 * letterScale, -0.12);
        geometriesToDispose.push(geo);

        const mesh = new THREE.Mesh(geo, [frontBlueMat, bevelBlueMat]);
        const posX = cursorX + w / 2;
        mesh.position.set(posX, yOffset - 0.55, -0.9);
        mesh.rotation.x = 0.45;
        mesh.scale.setScalar(0.01);
        mesh.layers.enable(1);
        mesh.userData.letterIndex = letterNodes.length;
        rootGroup.add(mesh);

        clickableMeshes.push(mesh);
        letterNodes.push({
          mesh,
          basePos: new THREE.Vector3(posX, yOffset, 0),
          phase: startPhase + idx * 0.42,
          appearDelay: baseDelay + idx * 0.065,
          spinTarget: 0,
        });

        cursorX += w + gap;
      });
    };

    // Calibrated scales so YANN and MBATCHOU fit comfortably inside the viewport with generous side margin
    buildWordRow('YANN', 0.64, 0.96, 0.16, 0, 0.05);
    buildWordRow('MBATCHOU', -0.54, 0.64, 0.11, 1.2, 0.3);

    const speckCount = 36;
    const speckGeo = new THREE.OctahedronGeometry(0.03, 0);
    const speckMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.36,
      roughness: 0.3,
      metalness: 0.35,
    });
    const specks = new THREE.InstancedMesh(speckGeo, speckMat, speckCount);
    specks.frustumCulled = false;
    const speckSeeds = Array.from({ length: speckCount }, (_, i) => ({
      x: ((i % 9) - 4) * 0.64 + Math.sin(i) * 0.22,
      y: (Math.floor(i / 9) - 1.5) * 0.85 + Math.cos(i) * 0.22,
      z: -1.1 - (i % 5) * 0.4,
      speed: 0.55 + (i % 4) * 0.18,
      scale: 0.5 + (i % 3) * 0.25,
    }));
    scene.add(specks);

    const shadowTex = createSoftShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: isDark ? 0.35 : 0.85,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 2.3),
      shadowMat
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.48;
    scene.add(shadowPlane);

    themeRefs.current = {
      front: frontBlueMat,
      bevel: bevelBlueMat,
      speck: speckMat,
      hemi: hemiLight,
      rim: rimLight,
      shadowMat,
    };

    if (isDark) {
      frontBlueMat.color.setHex(0x3b82f6);
      frontBlueMat.emissive.setHex(0x2563eb);
      frontBlueMat.emissiveIntensity = 0.28;
      bevelBlueMat.color.setHex(0x93c5fd);
      bevelBlueMat.emissive.setHex(0x3b82f6);
      bevelBlueMat.emissiveIntensity = 0.35;
      speckMat.color.setHex(0x93c5fd);
      speckMat.opacity = 0.5;
      hemiLight.intensity = 1.7;
      rimLight.intensity = 2.2;
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let pointerX = 0;
    let pointerY = 0;
    let hoveredIdx: number | null = null;
    let lastRaycast = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerX = _mouseNdc.x;
      pointerY = _mouseNdc.y;

      const now = performance.now();
      if (now - lastRaycast < 45) return;
      lastRaycast = now;

      raycaster.setFromCamera(_mouseNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        hoveredIdx = hits[0].object.userData.letterIndex as number;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredIdx = null;
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onPointerClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_mouseNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.letterIndex as number;
        letterNodes[idx].spinTarget += Math.PI * 2;
      } else {
        letterNodes.forEach((node) => {
          node.spinTarget += Math.PI * 2;
        });
      }
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
      hoveredIdx = null;
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('click', onPointerClick);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    const onContextRestored = () => {
      setFallback(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w <= 0 || h <= 0) return;
      const aspect = w / h;
      camera.aspect = aspect;
      fitCameraToWidth(aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const targetRotY = -0.1 + pointerX * 0.2 + Math.sin(elapsed * 0.4) * 0.05;
      const targetRotX = 0.04 - pointerY * 0.11;
      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 4.5, dt);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 4.5, dt);

      letterNodes.forEach((node, idx) => {
        const appeared = elapsed >= node.appearDelay;
        const isHovered = hoveredIdx === idx;
        const floatY = appeared ? Math.sin(elapsed * 1.45 + node.phase) * 0.045 : -0.45;
        const targetZ = appeared
          ? isHovered
            ? 0.32
            : Math.cos(elapsed * 1.1 + node.phase) * 0.032
          : -0.9;
        const targetRotX = appeared ? 0 : 0.45;
        const targetScale = appeared ? (isHovered ? 1.12 : 1.0) : 0.01;

        node.mesh.position.y = THREE.MathUtils.damp(
          node.mesh.position.y,
          node.basePos.y + floatY + (isHovered ? 0.06 : 0),
          6.5,
          dt
        );
        node.mesh.position.z = THREE.MathUtils.damp(node.mesh.position.z, targetZ, 6.5, dt);
        node.mesh.rotation.x = THREE.MathUtils.damp(node.mesh.rotation.x, targetRotX, 6.5, dt);
        node.mesh.rotation.y = THREE.MathUtils.damp(
          node.mesh.rotation.y,
          node.spinTarget,
          5.5,
          dt
        );
        const s = THREE.MathUtils.damp(node.mesh.scale.x, targetScale, 7.5, dt);
        node.mesh.scale.setScalar(s);
      });

      for (let i = 0; i < speckCount; i++) {
        const seed = speckSeeds[i];
        _vec3.set(
          seed.x + Math.sin(elapsed * seed.speed + i) * 0.1,
          seed.y + Math.cos(elapsed * seed.speed * 0.9 + i) * 0.12,
          seed.z
        );
        _euler.set(elapsed * 0.45 + i, elapsed * 0.35 + i, 0);
        _quat.setFromEuler(_euler);
        _scaleVec.setScalar(seed.scale);
        _mat4.compose(_vec3, _quat, _scaleVec);
        specks.setMatrixAt(i, _mat4);
      }
      specks.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('click', onPointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      speckGeo.dispose();
      shadowTex.dispose();
      frontBlueMat.dispose();
      bevelBlueMat.dispose();
      speckMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div className="relative w-full h-[260px] sm:h-[360px] flex flex-col items-center justify-center select-none">
        <div className="pointer-events-none absolute -top-3 inset-x-0 flex justify-center z-10">
          <AnimatedSantaSleighTeam />
        </div>
        <p className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#1E38B8] dark:text-[#60A5FA] mt-10 sm:mt-12">
          YANN
        </p>
        <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#2548E8] dark:text-[#93C5FD] mt-1">
          MBATCHOU
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[270px] sm:h-[370px] lg:h-[430px]">
      <div className="pointer-events-none absolute -top-4 inset-x-0 sm:-top-2 flex justify-center z-10">
        <AnimatedSantaSleighTeam />
      </div>
      <div
        ref={mountRef}
        className="w-full h-full"
        aria-label={ariaLabel}
      />
    </div>
  );
};
