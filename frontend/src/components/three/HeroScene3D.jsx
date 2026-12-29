import { useEffect, useRef } from "react";
import * as THREE from "three";

const createGlowTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.75)");
  gradient.addColorStop(0.6, "rgba(255,255,255,0.18)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

const HeroScene3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight(0xff6b2c, 18, 24);
    orangeLight.position.set(4.5, 3, 5);
    scene.add(orangeLight);

    const purpleLight = new THREE.PointLight(0x7c4dff, 16, 24);
    purpleLight.position.set(-4.5, -2.5, 4);
    scene.add(purpleLight);

    const goldLight = new THREE.PointLight(0xffd15c, 7, 16);
    goldLight.position.set(0, 4.2, -2);
    scene.add(goldLight);

    // Central 3D group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);

    // 1. Outer wireframe geodesic shell
    const outerGeo = new THREE.IcosahedronGeometry(2.55, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xff6b2c,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerShell);

    // 2. Inner sculpted faceted core
    const innerGeo = new THREE.IcosahedronGeometry(1.75, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x1c1630,
      emissive: 0x7c4dff,
      emissiveIntensity: 0.28,
      metalness: 0.72,
      roughness: 0.22,
      wireframe: false,
      transparent: true,
      opacity: 0.35,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 3. Outer glowing node points on icosahedron vertices
    const glowTexture = createGlowTexture();
    const vertexPositions = outerGeo.attributes.position.array;
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(vertexPositions), 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0xffa066,
      size: 0.16,
      map: glowTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const vertexNodes = new THREE.Points(nodeGeo, nodeMat);
    coreGroup.add(vertexNodes);

    // 4. Orbital torus rings
    const ring1Geo = new THREE.TorusGeometry(3.15, 0.02, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xff6b2c,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 2.6, Math.PI / 8, 0);
    worldGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.6, 0.016, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7c4dff,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 3.2, -Math.PI / 6, Math.PI / 4);
    worldGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.85, 0.012, 12, 96);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xffd15c,
      transparent: true,
      opacity: 0.25,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI / 1.9, Math.PI / 3, 0);
    worldGroup.add(ring3);

    // 5. Orbiting satellite spheres
    const satGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const satOrangeMat = new THREE.MeshBasicMaterial({ color: 0xff8c5a });
    const satPurpleMat = new THREE.MeshBasicMaterial({ color: 0xc8b6ff });
    const satGoldMat = new THREE.MeshBasicMaterial({ color: 0xffd15c });

    const sat1 = new THREE.Mesh(satGeo, satOrangeMat);
    sat1.position.set(3.15, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, satPurpleMat);
    sat2.position.set(-3.6, 0, 0);
    ring2.add(sat2);

    const sat3 = new THREE.Mesh(satGeo, satGoldMat);
    sat3.position.set(0, 2.85, 0);
    ring3.add(sat3);

    // 6. Floating 3D particle halo
    const particleCount = 140;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xff6b2c),
      new THREE.Color(0x7c4dff),
      new THREE.Color(0xffd15c),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = (r * Math.cos(phi)) * 0.7;

      const c = palette[Math.floor(Math.random() * palette.length)];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interaction state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Render loop
    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

      // Smooth pointer damping
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      if (!prefersReducedMotion) {
        coreGroup.rotation.y = elapsed * 0.22;
        coreGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.22;
        innerCore.rotation.y = -elapsed * 0.35;
        innerCore.rotation.z = elapsed * 0.18;

        ring1.rotation.z = elapsed * 0.32;
        ring2.rotation.z = -elapsed * 0.24;
        ring3.rotation.z = elapsed * 0.42;

        particles.rotation.y = elapsed * 0.05;
        particles.rotation.x = Math.sin(elapsed * 0.08) * 0.08;

        worldGroup.position.y = Math.sin(elapsed * 0.9) * 0.14 - scrollRatio * 0.45;
        const pulse = 1 + Math.sin(elapsed * 1.4) * 0.025;
        innerCore.scale.setScalar(pulse);
      }

      // Interactive tilt + scroll depth
      worldGroup.rotation.y += (pointer.x * 0.45 - worldGroup.rotation.y) * 0.06;
      worldGroup.rotation.x += (-pointer.y * 0.35 - worldGroup.rotation.x) * 0.06;
      camera.position.z = 8.2 + scrollRatio * 1.6;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      [outerGeo, innerGeo, nodeGeo, ring1Geo, ring2Geo, ring3Geo, satGeo, pGeo].forEach((g) => g.dispose());
      [outerMat, innerMat, nodeMat, ring1Mat, ring2Mat, ring3Mat, satOrangeMat, satPurpleMat, satGoldMat, pMat].forEach((m) => m.dispose());
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-scene-3d" aria-hidden="true" />;
};

export default HeroScene3D;

