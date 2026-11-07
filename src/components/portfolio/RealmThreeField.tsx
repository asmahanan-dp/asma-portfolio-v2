import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "../../lib/gsap";

type RealmTheme = "palace" | "universe";

interface Props {
  theme: RealmTheme;
}

interface Drawable extends THREE.Object3D {
  geometry?: THREE.BufferGeometry;
  material?: THREE.Material | THREE.Material[];
  userData: { baseOpacity?: number };
}

const GOLD = 0xe4c689;
const IVORY = 0xfff6df;
const SILVER = 0xdcd7ea;
const CYAN = 0x8fd4e8;

/** A straight-line gradient texture. No radial gradients, no round shapes. */
function linearTexture(stops: [number, string][], horizontal = false) {
  const canvas = document.createElement("canvas");
  canvas.width = horizontal ? 256 : 4;
  canvas.height = horizontal ? 4 : 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = horizontal
    ? ctx.createLinearGradient(0, 0, canvas.width, 0)
    : ctx.createLinearGradient(0, 0, 0, canvas.height);
  stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function markOpacity(group: THREE.Group) {
  group.traverse((object) => {
    const drawable = object as Drawable;
    if (!drawable.material) return;
    const materials = Array.isArray(drawable.material)
      ? drawable.material
      : [drawable.material];
    materials.forEach((material) => {
      drawable.userData.baseOpacity = material.opacity;
    });
  });
}

function setGroupOpacity(group: THREE.Group, factor: number) {
  group.traverse((object) => {
    const drawable = object as Drawable;
    if (!drawable.material) return;
    const materials = Array.isArray(drawable.material)
      ? drawable.material
      : [drawable.material];
    materials.forEach((material) => {
      const base = drawable.userData.baseOpacity ?? material.opacity;
      material.opacity = base * factor;
      material.transparent = true;
    });
  });
}

function archGeometry() {
  const points = [
    [-5, -5.6],
    [-5, 3.1],
    [-4.7, 3.6],
    [-2.7, 5.2],
    [0, 6.6],
    [2.7, 5.2],
    [4.7, 3.6],
    [5, 3.1],
    [5, -5.6],
  ];
  const geometry = new THREE.BufferGeometry();
  geometry.setFromPoints(points.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  return geometry;
}

function makePalace(textures: THREE.Texture[]) {
  const group = new THREE.Group();

  const archMaterial = new THREE.LineBasicMaterial({
    color: GOLD,
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  for (let i = 0; i < 5; i += 1) {
    const arch = new THREE.Line(archGeometry(), archMaterial);
    arch.position.set(0, -1.4, -7 - i * 8);
    arch.scale.setScalar(1 + i * 0.14);
    group.add(arch);
  }

  // Columns: straight vertical lines only.
  const columnPositions: number[] = [];
  for (let i = 0; i < 5; i += 1) {
    const z = -7 - i * 8;
    [-5, 5].forEach((x) => {
      columnPositions.push(x, -6, z, x, 3.4, z);
    });
  }
  const columnGeometry = new THREE.BufferGeometry();
  columnGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(columnPositions, 3)
  );
  group.add(
    new THREE.LineSegments(
      columnGeometry,
      new THREE.LineBasicMaterial({
        color: IVORY,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  // A receding marble grid drawn in perspective.
  const floorPositions: number[] = [];
  for (let x = -14; x <= 14; x += 2) {
    floorPositions.push(x, -5.7, -44, x, -5.7, 6);
  }
  for (let z = -44; z <= 6; z += 4) {
    floorPositions.push(-14, -5.7, z, 14, -5.7, z);
  }
  const floorGeometry = new THREE.BufferGeometry();
  floorGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(floorPositions, 3)
  );
  group.add(
    new THREE.LineSegments(
      floorGeometry,
      new THREE.LineBasicMaterial({
        color: GOLD,
        transparent: true,
        opacity: 0.11,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  // Tall shafts of palace light, built as soft rectangular planes.
  const shaftTexture = linearTexture([
    [0, "rgba(255, 246, 223, 0)"],
    [0.16, "rgba(255, 246, 223, 0.5)"],
    [0.62, "rgba(228, 198, 137, 0.2)"],
    [1, "rgba(228, 198, 137, 0)"],
  ]);
  if (shaftTexture) {
    textures.push(shaftTexture);
    const shaftGeometry = new THREE.PlaneGeometry(2.6, 38);
    [-11, -6, 0, 6, 11].forEach((x, index) => {
      const shaft = new THREE.Mesh(
        shaftGeometry,
        new THREE.MeshBasicMaterial({
          map: shaftTexture,
          transparent: true,
          opacity: 0.34 - index * 0.03,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      shaft.position.set(x, 5.5, -3 - index * 3);
      shaft.rotation.z = (index - 2) * 0.035;
      group.add(shaft);
    });
  }

  // Dust is square points, never round sprites.
  const dustCount = 220;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 28;
    dustPositions[i * 3 + 1] = Math.random() * 16 - 6;
    dustPositions[i * 3 + 2] = Math.random() * -40 + 6;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(dustPositions, 3)
  );
  const dust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({
      color: IVORY,
      size: 0.09,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
  );
  dust.name = "palace-dust";
  group.add(dust);

  markOpacity(group);
  return group;
}

function makeUniverse(textures: THREE.Texture[]) {
  const group = new THREE.Group();

  const starCount = 900;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    starPositions[i * 3] = (Math.random() - 0.5) * 70;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 42;
    starPositions[i * 3 + 2] = Math.random() * -70 + 8;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(starPositions, 3)
  );
  group.add(
    new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: SILVER,
        size: 0.08,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    )
  );

  // Straight constellation lines, never round constellations.
  const linePositions: number[] = [];
  for (let i = 0; i < 70; i += 1) {
    const a = Math.floor(Math.random() * starCount) * 3;
    const b = Math.floor(Math.random() * starCount) * 3;
    linePositions.push(
      starPositions[a],
      starPositions[a + 1],
      starPositions[a + 2],
      starPositions[b],
      starPositions[b + 1],
      starPositions[b + 2]
    );
  }
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3)
  );
  group.add(
    new THREE.LineSegments(
      lineGeometry,
      new THREE.LineBasicMaterial({
        color: CYAN,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  // Warp streaks: long straight lines on the z axis.
  const warpPositions: number[] = [];
  for (let i = 0; i < 44; i += 1) {
    const x = (Math.random() - 0.5) * 44;
    const y = (Math.random() - 0.5) * 26;
    const z = Math.random() * -46;
    warpPositions.push(x, y, z, x, y, z - (4 + Math.random() * 14));
  }
  const warpGeometry = new THREE.BufferGeometry();
  warpGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(warpPositions, 3)
  );
  group.add(
    new THREE.LineSegments(
      warpGeometry,
      new THREE.LineBasicMaterial({
        color: CYAN,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    )
  );

  // Nebula planes use a straight horizontal gradient, never a radial glow.
  const nebulaTexture = linearTexture(
    [
      [0, "rgba(60, 110, 190, 0)"],
      [0.42, "rgba(70, 125, 210, 0.42)"],
      [0.58, "rgba(143, 212, 232, 0.28)"],
      [1, "rgba(60, 110, 190, 0)"],
    ],
    true
  );
  if (nebulaTexture) {
    textures.push(nebulaTexture);
    const nebulaGeometry = new THREE.PlaneGeometry(48, 26);
    [
      [-6, 2, -32, 0.12],
      [8, -4, -44, 0.16],
      [0, 6, -56, 0.1],
    ].forEach(([x, y, z, opacity]) => {
      const nebula = new THREE.Mesh(
        nebulaGeometry,
        new THREE.MeshBasicMaterial({
          map: nebulaTexture,
          transparent: true,
          opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
          toneMapped: false,
        })
      );
      nebula.position.set(x, y, z);
      group.add(nebula);
    });
  }

  // Rectangular monoliths drifting through the field.
  const monolithGeometry = new THREE.BoxGeometry(0.07, 0.9, 0.07);
  const monolithMaterial = new THREE.MeshBasicMaterial({
    color: SILVER,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const monolithCount = 30;
  const monoliths = new THREE.InstancedMesh(
    monolithGeometry,
    monolithMaterial,
    monolithCount
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < monolithCount; i += 1) {
    dummy.position.set(
      (Math.random() - 0.5) * 46,
      (Math.random() - 0.5) * 28,
      Math.random() * -50
    );
    dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    dummy.scale.setScalar(0.6 + Math.random() * 1.6);
    dummy.updateMatrix();
    monoliths.setMatrixAt(i, dummy.matrix);
  }
  monoliths.instanceMatrix.needsUpdate = true;
  monoliths.name = "universe-monoliths";
  group.add(monoliths);

  markOpacity(group);
  return group;
}

/**
 * The Three.js depth field that ties the background to the portfolio theme.
 * Palace: golden arches, light shafts and square dust. Universe: square stars,
 * straight constellation lines, warp streaks and rectangular monoliths.
 * GSAP drives the theme crossfade and the render ticker; Lenis feeds the scroll
 * progress through ScrollTrigger.
 */
export default function RealmThreeField({ theme }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<RealmTheme>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      canvas.style.display = "none";
      return;
    }

    const small = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      canvas.style.display = "none";
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, small ? 1.2 : 1.5)
    );
    renderer.setClearColor(0x05050a, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 140);
    camera.position.set(0, 0, 26);

    const textures: THREE.Texture[] = [];
    const palace = makePalace(textures);
    const universe = makeUniverse(textures);
    scene.add(palace, universe);

    const state = { mix: themeRef.current === "palace" ? 0 : 1 };
    let calm = document.documentElement.dataset.calm === "1";
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let visible = !document.hidden;

    const applyMix = () => {
      palace.visible = state.mix < 0.995;
      universe.visible = state.mix > 0.005;
      setGroupOpacity(palace, 1 - state.mix);
      setGroupOpacity(universe, state.mix);
    };
    applyMix();

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    };
    resize();

    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onCalm = (event: Event) => {
      calm = (event as CustomEvent<boolean>).detail === true;
    };
    const onVisibility = () => {
      visible = !document.hidden;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("realm-calm", onCalm);
    document.addEventListener("visibilitychange", onVisibility);

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        scrollProgress = self.progress;
      },
    });

    let elapsed = 0;
    const render = (_time: number, deltaMs: number) => {
      if (!visible || calm) return;
      const dt = Math.min(deltaMs / 1000, 0.05);
      elapsed += dt;

      smoothX += (pointerX - smoothX) * 0.045;
      smoothY += (pointerY - smoothY) * 0.045;

      // GSAP ticker drives this crossfade so the world change stays in sync
      // with the scroll-scrubbed CSS transition.
      const targetMix = themeRef.current === "palace" ? 0 : 1;
      if (Math.abs(state.mix - targetMix) > 0.001) {
        state.mix += (targetMix - state.mix) * Math.min(1, dt * 2.6);
        applyMix();
      }

      camera.position.x = smoothX * 1.6;
      camera.position.y = -smoothY * 0.9 + scrollProgress * 2.2;
      camera.position.z = 26 - scrollProgress * 7;
      camera.lookAt(0, 0, -10);

      palace.rotation.y = smoothX * 0.05 + Math.sin(elapsed * 0.16) * 0.01;
      universe.rotation.y = smoothX * 0.035;
      palace.rotation.x = -smoothY * 0.02;

      const dust = palace.getObjectByName("palace-dust");
      if (dust) {
        dust.rotation.y += dt * 0.02;
        dust.position.y = Math.sin(elapsed * 0.35) * 0.18;
      }
      const monoliths = universe.getObjectByName("universe-monoliths");
      if (monoliths) {
        monoliths.rotation.y += dt * 0.012;
        monoliths.rotation.x = Math.sin(elapsed * 0.08) * 0.04;
      }

      renderer.render(scene, camera);
    };

    gsap.ticker.add(render);
    renderer.render(scene, camera);

    return () => {
      gsap.ticker.remove(render);
      trigger.kill();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("realm-calm", onCalm);
      document.removeEventListener("visibilitychange", onVisibility);

      scene.traverse((object) => {
        const drawable = object as Drawable;
        drawable.geometry?.dispose();
        if (!drawable.material) return;
        const materials = Array.isArray(drawable.material)
          ? drawable.material
          : [drawable.material];
        materials.forEach((material) => material.dispose());
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return <canvas ref={canvasRef} className="realm-three" aria-hidden="true" />;
}
