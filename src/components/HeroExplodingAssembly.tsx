import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  animate,
  createScope,
  createTimeline,
  onScroll,
  stagger,
  text,
} from 'animejs';
import 'animejs/adapters/three';
import { ArrowDown, ArrowUpRight, Crosshair, RotateCcw, ShieldCheck } from 'lucide-react';

export interface HeroPartSpec {
  id: string;
  partName: string;
  calloutBadge: string;
  sector: string;
  material: string;
  machine: string;
  inspection: string;
  imageSrc: string;
  description: string;
  slotBand: 'top' | 'bottom';
  slotXRatio: number;
}

const HERO_PARTS: HeroPartSpec[] = [
  {
    id: 'spline-shaft',
    partName: 'Spline Shaft',
    calloutBadge: '4th-Axis VMC • Alloy Steel',
    sector: 'EV & Automotive Gears',
    material: 'Alloy Steel (EN24 / 20MnCr5)',
    machine: 'CNC Turning + 4th-Axis VMC',
    inspection: 'Bench Centre & 5-Axis CMM Indexing',
    imageSrc: '/parts/spline-shaft.jpg',
    description:
      'Coaxial stepped drive shaft with 4th-axis milled spline teeth and ground coupling flange mating into the actuator spindle.',
    slotBand: 'top',
    slotXRatio: 0.12,
  },
  {
    id: 'cylinder-piston',
    partName: 'Cylinder Piston',
    calloutBadge: 'CNC Turned • Plunger Rod',
    sector: 'Automotive & Hydraulics',
    material: 'Alloy Steel / Stainless Steel',
    machine: 'Parisudh Ø200 / Gedee Weiler',
    inspection: 'External Micrometer & Surface Tester',
    imageSrc: '/parts/cylinder-piston.jpg',
    description:
      'Multi-land CNC-turned plunger rod with precision pilot spigot that drives the twin-groove seal piston inside the cylinder bore.',
    slotBand: 'bottom',
    slotXRatio: 0.27,
  },
  {
    id: 'piston',
    partName: 'Seal Piston',
    calloutBadge: 'CNC Turned • Twin-Land',
    sector: 'Automotive & Hydraulics',
    material: 'Alloy Steel / Stainless Steel',
    machine: 'Galaxy Ø135 & Parisudh Ø200',
    inspection: 'Digital Air Gauge & Surface Tester',
    imageSrc: '/parts/piston.jpg',
    description:
      'Triple-land hydraulic piston head machined with twin O-ring retention channels and axial spanner locating holes.',
    slotBand: 'top',
    slotXRatio: 0.43,
  },
  {
    id: 'cylinder-head',
    partName: 'Cylinder Head',
    calloutBadge: '4th-Axis VMC • Cross-Port',
    sector: 'Automotive & Hydraulics',
    material: 'Aluminium 6061-T6 / Alloy Steel',
    machine: 'Cosmos CVM1160 / STM VL850',
    inspection: '5-Axis Probe CMM (800×1000×600mm)',
    imageSrc: '/parts/cylinder-head.jpg',
    description:
      'Honed deep-bore actuator barrel with stepped mounting flange and precision radial cross-threaded hydraulic fluid port.',
    slotBand: 'bottom',
    slotXRatio: 0.58,
  },
  {
    id: 'insert-ring',
    partName: 'Insert Ring',
    calloutBadge: 'CNC Turned • Bore Fit',
    sector: 'Automotive Engine & Hydraulics',
    material: 'Cast Iron / Alloy Steel',
    machine: 'Parisudh Ø250 & Jyoti DX60',
    inspection: 'Digital Air Gauge & Bore Gauge',
    imageSrc: '/parts/insert-ring.jpg',
    description:
      'Precision-bored wear collar pairing a textured raw-cast locating OD with a honed chamfered bore that seats over the barrel shoulder.',
    slotBand: 'top',
    slotXRatio: 0.74,
  },
  {
    id: 'head-cap',
    partName: 'Head Cap (Ported)',
    calloutBadge: 'CNC + VMC • End Gland',
    sector: 'Automotive & Hydraulics',
    material: 'Alloy Steel / Aluminium',
    machine: 'CNC Turning + 4th-Axis VMC',
    inspection: '3D-CNC VMM & Thread Go/No-Go',
    imageSrc: '/parts/head-cap.jpg',
    description:
      'Stepped closure head cap featuring twin axial spanner pin-holes, concentric barrel pilot plug, and radial fluid port.',
    slotBand: 'bottom',
    slotXRatio: 0.88,
  },
];

interface HeroExplodingAssemblyProps {
  onViewComponents?: () => void;
  onExploreMachinery?: () => void;
  onScrollToY?: (y: number) => void;
}

/** Generate procedural CNC turning striations & sand-cast iron surface bump textures. */
function createProceduralMetalMaps() {
  const latheCanvas = document.createElement('canvas');
  latheCanvas.width = 512;
  latheCanvas.height = 512;
  const lctx = latheCanvas.getContext('2d');
  if (lctx) {
    lctx.fillStyle = '#808080';
    lctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y++) {
      const shade = 114 + Math.floor(Math.sin(y * 1.5) * 14 + (Math.random() - 0.5) * 26);
      lctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      lctx.fillRect(0, y, 512, 1);
    }
  }
  const latheMap = new THREE.CanvasTexture(latheCanvas);
  latheMap.wrapS = THREE.RepeatWrapping;
  latheMap.wrapT = THREE.RepeatWrapping;
  latheMap.repeat.set(2, 3);

  const castCanvas = document.createElement('canvas');
  castCanvas.width = 256;
  castCanvas.height = 256;
  const cctx = castCanvas.getContext('2d');
  if (cctx) {
    const img = cctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const grain = 92 + Math.floor(Math.random() * 82);
      img.data[i] = grain;
      img.data[i + 1] = grain;
      img.data[i + 2] = grain;
      img.data[i + 3] = 255;
    }
    cctx.putImageData(img, 0, 0);
  }
  const castMap = new THREE.CanvasTexture(castCanvas);
  castMap.wrapS = THREE.RepeatWrapping;
  castMap.wrapT = THREE.RepeatWrapping;
  castMap.repeat.set(4, 4);

  return { latheMap, castMap };
}

/**
 * Coaxial CNC/VMC Hydraulic Actuator & Spline Drive Sub-Assembly built exclusively
 * from 6 matching NTI catalog parts that mechanically mate end-to-end along X.
 */
function buildCoaxialActuatorAssembly() {
  const root = new THREE.Group();
  const { latheMap, castMap } = createProceduralMetalMaps();

  const chromeSteel = new THREE.MeshStandardMaterial({
    color: 0xd4dae3,
    metalness: 0.94,
    roughness: 0.19,
    roughnessMap: latheMap,
    bumpMap: latheMap,
    bumpScale: 0.005,
  });
  const turnedSteel = new THREE.MeshStandardMaterial({
    color: 0xc2c9d4,
    metalness: 0.9,
    roughness: 0.25,
    roughnessMap: latheMap,
    bumpMap: latheMap,
    bumpScale: 0.007,
  });
  const turnedAlu = new THREE.MeshStandardMaterial({
    color: 0xc8cfd8,
    metalness: 0.85,
    roughness: 0.29,
    roughnessMap: latheMap,
    bumpMap: latheMap,
    bumpScale: 0.007,
  });
  const rawCastGrey = new THREE.MeshStandardMaterial({
    color: 0x5c636e,
    metalness: 0.5,
    roughness: 0.66,
    bumpMap: castMap,
    bumpScale: 0.026,
  });
  const darkBore = new THREE.MeshStandardMaterial({
    color: 0x0b0d12,
    metalness: 0.28,
    roughness: 0.84,
  });
  const darkSeal = new THREE.MeshStandardMaterial({
    color: 0x161922,
    metalness: 0.15,
    roughness: 0.78,
  });

  // 1. SPLINE SHAFT (Left drive end, mates coaxially into Cylinder Piston flange)
  const splineShaft = new THREE.Group();
  splineShaft.name = 'spline-shaft';
  // Profile along local Y -> rotated -90° around Z so local +Y aligns with +X
  const shaftProfile = [
    new THREE.Vector2(0.05, -0.78),
    new THREE.Vector2(0.21, -0.78),
    new THREE.Vector2(0.24, -0.74),
    new THREE.Vector2(0.24, -0.18),
    new THREE.Vector2(0.32, -0.15),
    new THREE.Vector2(0.32, 0.34),
    new THREE.Vector2(0.54, 0.38),
    new THREE.Vector2(0.56, 0.42),
    new THREE.Vector2(0.56, 0.68),
    new THREE.Vector2(0.52, 0.72),
    new THREE.Vector2(0.16, 0.72),
    new THREE.Vector2(0.05, 0.72),
  ];
  const shaftBody = new THREE.Mesh(new THREE.LatheGeometry(shaftProfile, 48), chromeSteel.clone());
  shaftBody.rotation.z = -Math.PI / 2;
  splineShaft.add(shaftBody);

  // 18 Axial CNC-milled spline teeth on left journal (-0.75 .. -0.18)
  const toothGeo = new THREE.BoxGeometry(0.56, 0.036, 0.034);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const tooth = new THREE.Mesh(toothGeo, chromeSteel.clone());
    tooth.position.set(-0.46, Math.cos(a) * 0.252, Math.sin(a) * 0.252);
    tooth.rotation.x = a;
    splineShaft.add(tooth);
  }
  splineShaft.position.set(-1.68, 0, 0);

  // 2. CYLINDER PISTON (Stepped plunger rod coupling Spline Shaft -> Seal Piston)
  const cylinderPiston = new THREE.Group();
  cylinderPiston.name = 'cylinder-piston';
  const cpProfile = [
    new THREE.Vector2(0.1, -0.44),
    new THREE.Vector2(0.54, -0.44),
    new THREE.Vector2(0.56, -0.39),
    new THREE.Vector2(0.56, -0.22),
    new THREE.Vector2(0.46, -0.2),
    new THREE.Vector2(0.46, 0.02),
    new THREE.Vector2(0.52, 0.06),
    new THREE.Vector2(0.52, 0.2),
    new THREE.Vector2(0.32, 0.24),
    new THREE.Vector2(0.32, 0.56),
    new THREE.Vector2(0.28, 0.6),
    new THREE.Vector2(0.1, 0.6),
  ];
  const cpMesh = new THREE.Mesh(new THREE.LatheGeometry(cpProfile, 48), turnedSteel.clone());
  cpMesh.rotation.z = -Math.PI / 2;
  cylinderPiston.add(cpMesh);
  cylinderPiston.position.set(-0.88, 0, 0);

  // 3. SEAL PISTON (Triple-land O-ring piston head nested coaxially inside Cylinder Head bore)
  const piston = new THREE.Group();
  piston.name = 'piston';
  const piProfile = [
    new THREE.Vector2(0.14, -0.32),
    new THREE.Vector2(0.58, -0.32),
    new THREE.Vector2(0.61, -0.27),
    new THREE.Vector2(0.61, -0.14),
    new THREE.Vector2(0.52, -0.14),
    new THREE.Vector2(0.52, -0.05),
    new THREE.Vector2(0.61, -0.05),
    new THREE.Vector2(0.61, 0.08),
    new THREE.Vector2(0.52, 0.08),
    new THREE.Vector2(0.52, 0.16),
    new THREE.Vector2(0.61, 0.16),
    new THREE.Vector2(0.61, 0.28),
    new THREE.Vector2(0.56, 0.33),
    new THREE.Vector2(0.14, 0.33),
  ];
  const piMesh = new THREE.Mesh(new THREE.LatheGeometry(piProfile, 48), chromeSteel.clone());
  piMesh.rotation.z = -Math.PI / 2;
  piston.add(piMesh);

  // Subtle dark O-ring gland rings inside the two grooves for authentic contrast
  [-0.095, 0.12].forEach((gx) => {
    const oRing = new THREE.Mesh(new THREE.TorusGeometry(0.545, 0.025, 14, 48), darkSeal.clone());
    oRing.rotation.y = Math.PI / 2;
    oRing.position.set(gx, 0, 0);
    piston.add(oRing);
  });
  piston.position.set(-0.18, 0, 0);

  // 4. CYLINDER HEAD (Honed deep barrel with stepped lip & radial hydraulic cross-port)
  const cylinderHead = new THREE.Group();
  cylinderHead.name = 'cylinder-head';
  const chProfile = [
    new THREE.Vector2(0.635, -0.58),
    new THREE.Vector2(0.84, -0.58),
    new THREE.Vector2(0.84, -0.44),
    new THREE.Vector2(0.96, -0.4),
    new THREE.Vector2(0.98, -0.32),
    new THREE.Vector2(0.84, -0.28),
    new THREE.Vector2(0.84, 0.56),
    new THREE.Vector2(0.635, 0.56),
    new THREE.Vector2(0.635, -0.58),
  ];
  const chBarrel = new THREE.Mesh(new THREE.LatheGeometry(chProfile, 52), turnedAlu.clone());
  chBarrel.rotation.z = -Math.PI / 2;
  const chInnerBore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.625, 0.625, 1.12, 40),
    darkBore.clone(),
  );
  chInnerBore.rotation.z = -Math.PI / 2;
  // Cross-bored hydraulic port facing camera upward-front
  const sideBoss = new THREE.Mesh(
    new THREE.CylinderGeometry(0.27, 0.29, 0.34, 32),
    turnedSteel.clone(),
  );
  sideBoss.position.set(0.06, 0.72, 0.38);
  sideBoss.rotation.x = 0.45;
  const sidePortHole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.36, 24),
    darkBore.clone(),
  );
  sidePortHole.position.copy(sideBoss.position);
  sidePortHole.rotation.copy(sideBoss.rotation);
  cylinderHead.add(chBarrel, chInnerBore, sideBoss, sidePortHole);
  cylinderHead.position.set(0.32, 0, 0);

  // 5. INSERT RING (Sand-cast outer diameter + locating lug + bright honed bore sliding onto Cylinder Head)
  const insertRing = new THREE.Group();
  insertRing.name = 'insert-ring';
  const irOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(1.06, 1.06, 0.4, 52, 1, true),
    rawCastGrey.clone(),
  );
  irOuter.rotation.z = -Math.PI / 2;
  const irInner = new THREE.Mesh(
    new THREE.CylinderGeometry(0.845, 0.845, 0.4, 52, 1, true),
    chromeSteel.clone(),
  );
  irInner.material.side = THREE.BackSide;
  irInner.rotation.z = -Math.PI / 2;

  const irLeftFace = new THREE.Mesh(new THREE.RingGeometry(0.845, 1.06, 52), turnedSteel.clone());
  irLeftFace.rotation.y = -Math.PI / 2;
  irLeftFace.position.x = -0.2;
  const irRightFace = new THREE.Mesh(new THREE.RingGeometry(0.845, 1.06, 52), turnedSteel.clone());
  irRightFace.rotation.y = Math.PI / 2;
  irRightFace.position.x = 0.2;

  const irLug = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.14), rawCastGrey.clone());
  irLug.position.set(0, 1.05, 0);
  insertRing.add(irOuter, irInner, irLeftFace, irRightFace, irLug);
  insertRing.position.set(0.9, 0, 0);

  // 6. HEAD CAP (End closure cap with inner pilot plug, radial port & twin spanner pin-holes)
  const headCap = new THREE.Group();
  headCap.name = 'head-cap';
  const hcProfile = [
    new THREE.Vector2(0.08, -0.24),
    new THREE.Vector2(0.625, -0.24),
    new THREE.Vector2(0.625, -0.02),
    new THREE.Vector2(0.84, 0.0),
    new THREE.Vector2(0.84, 0.36),
    new THREE.Vector2(0.76, 0.41),
    new THREE.Vector2(0.08, 0.41),
  ];
  const hcBody = new THREE.Mesh(new THREE.LatheGeometry(hcProfile, 48), turnedSteel.clone());
  hcBody.rotation.z = -Math.PI / 2;

  // Twin axial pin-spanner wrench holes on end face (matching PDF img_31)
  [-0.32, 0.32].forEach((pz) => {
    const pinHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.08, 16),
      darkBore.clone(),
    );
    pinHole.rotation.z = -Math.PI / 2;
    pinHole.position.set(0.39, 0, pz);
    headCap.add(pinHole);
  });
  // Radial hydraulic port on Head Cap underside/front
  const hcPort = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 24), darkBore.clone());
  hcPort.position.set(0.18, -0.74, 0.22);
  hcPort.rotation.x = 0.3;
  headCap.add(hcBody, hcPort);
  headCap.position.set(1.16, 0, 0);

  root.add(splineShaft, cylinderPiston, piston, cylinderHead, insertRing, headCap);

  const partGroups = [
    splineShaft,
    cylinderPiston,
    piston,
    cylinderHead,
    insertRing,
    headCap,
  ];
  partGroups.forEach((group) => {
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.userData.partId = group.name;
      }
    });
  });

  return {
    root,
    parts: {
      splineShaft,
      cylinderPiston,
      piston,
      cylinderHead,
      insertRing,
      headCap,
    },
    initialX: {
      splineShaft: -1.68,
      cylinderPiston: -0.88,
      piston: -0.18,
      cylinderHead: 0.32,
      insertRing: 0.9,
      headCap: 1.16,
    },
    cleanup: () => {
      latheMap.dispose();
      castMap.dispose();
    },
  };
}

export const HeroExplodingAssembly: React.FC<HeroExplodingAssemblyProps> = ({
  onViewComponents,
  onExploreMachinery,
  onScrollToY,
}) => {
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);

  const leaderRefs = useRef<Record<string, SVGPathElement | null>>({});
  const dotRefs = useRef<Record<string, SVGCircleElement | null>>({});
  const calloutRefs = useRef<Record<string, SVGGElement | null>>({});
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 720, h: 500 });

  const [svgBox, setSvgBox] = useState<{ w: number; h: number }>({ w: 720, h: 500 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activePartId, setActivePartId] = useState<string>('spline-shaft');
  const [manualLock, setManualLock] = useState(false);

  const activePartIdRef = useRef<string>('spline-shaft');
  const manualLockRef = useRef<boolean>(false);

  const [webglReady] = useState(() => {
    if (typeof document === 'undefined') return true;
    try {
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  });

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const activePart =
    HERO_PARTS.find((p) => p.id === activePartId) ?? HERO_PARTS[0];

  useEffect(() => {
    activePartIdRef.current = activePartId;
  }, [activePartId]);

  useEffect(() => {
    manualLockRef.current = manualLock;
  }, [manualLock]);

  const handleSelectPart = (id: string) => {
    setManualLock(true);
    setActivePartId(id);
  };

  const stagePhase =
    scrollProgress < 0.15
      ? { code: '01 / 04', label: 'COAXIAL ACTUATOR UNIT' }
      : scrollProgress < 0.65
        ? { code: '02 / 04', label: 'AXIAL PART DISSECTION' }
        : scrollProgress < 0.78
          ? { code: '03 / 04', label: 'DISSECTED INSPECTION' }
          : { code: '04 / 04', label: 'PRECISION RECOMBINATION' };

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener('change', onChange);

    const container = stageContainerRef.current;
    if (!container) return () => mql.removeEventListener('change', onChange);

    let splitter: ReturnType<typeof text.splitText> | null = null;
    const textScope = createScope({
      root: container,
      mediaQueries: { reduced: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      if (self?.matches?.reduced) return;

      if (headlineRef.current) {
        splitter = text.splitText(headlineRef.current, { words: true });
        animate(splitter.words, {
          y: [16, 0],
          opacity: [0, 1],
          duration: 560,
          delay: stagger(30),
          ease: 'out(4)',
        });
      }

      if (sublineRef.current) {
        animate(sublineRef.current, {
          y: [10, 0],
          opacity: [0, 1],
          duration: 580,
          delay: 120,
          ease: 'out(4)',
        });
      }
    });

    return () => {
      mql.removeEventListener('change', onChange);
      splitter?.revert();
      textScope.revert();
    };
  }, []);

  useEffect(() => {
    const container = stageContainerRef.current;
    const canvasHost = canvasHostRef.current;
    if (!container || !canvasHost || !webglReady) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;

    const pointer = new THREE.Vector2(0, 0);
    const targetParallax = { rx: 0.24, ry: -0.42 };

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let assembly: ReturnType<typeof buildCoaxialActuatorAssembly>;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.14;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      canvasHost.innerHTML = '';
      canvasHost.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;

      camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0.15, 0.25, 11.4);

      const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.2);
      keyLight.position.set(5, 8, 7);
      const rimLight = new THREE.DirectionalLight(0xdbeafe, 1.5);
      rimLight.position.set(-6, 5, -5);
      const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.95);
      fillLight.position.set(1, -5, 4);
      scene.add(keyLight, rimLight, fillLight);

      assembly = buildCoaxialActuatorAssembly();
      assembly.root.position.set(0.15, 0, 0);
      assembly.root.rotation.set(0.24, -0.42, -0.06);
      scene.add(assembly.root);

      const handleResize = () => {
        if (!renderer || !canvasHost) return;
        const w = canvasHost.clientWidth || 720;
        const h = canvasHost.clientHeight || 500;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        canvasSizeRef.current = { w, h };
        setSvgBox({ w, h });
      };
      handleResize();
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(canvasHost);
    } catch {
      return;
    }

    const raycaster = new THREE.Raycaster();
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvasHost.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetParallax.ry = -0.42 + pointer.x * 0.22;
      targetParallax.rx = 0.24 - pointer.y * 0.12;
    };
    const onCanvasClick = (e: MouseEvent) => {
      const rect = canvasHost.getBoundingClientRect();
      const clickVec = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(clickVec, camera);
      const hits = raycaster.intersectObjects(assembly.root.children, true);
      if (hits.length > 0 && hits[0].object.userData.partId) {
        setManualLock(true);
        setActivePartId(hits[0].object.userData.partId);
      }
    };

    canvasHost.addEventListener('pointermove', onPointerMove);
    canvasHost.addEventListener('click', onCanvasClick);

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const projectAnchor = new THREE.Vector3();
    let liveScrollRatio = mql.matches ? 0.65 : 0;

    const renderFrame = (timeMs: number) => {
      rafId = requestAnimationFrame(renderFrame);

      if (!mql.matches) {
        assembly.root.rotation.y +=
          (targetParallax.ry + Math.sin(timeMs * 0.0004) * 0.08 - assembly.root.rotation.y) * 0.06;
        assembly.root.rotation.x += (targetParallax.rx - assembly.root.rotation.x) * 0.06;
      }

      const selected = activePartIdRef.current;
      Object.values(assembly.parts).forEach((group) => {
        const isSelected = group.name === selected;
        group.traverse((child) => {
          const m = (child as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if (m && m.emissive) {
            m.emissive.setHex(isSelected ? 0xffffff : 0x000000);
            m.emissiveIntensity = isSelected ? 0.07 : 0;
          }
        });
      });

      assembly.root.updateMatrixWorld(true);
      renderer?.render(scene, camera);

      const lineStrength = mql.matches
        ? 1
        : liveScrollRatio < 0.14
          ? 0
          : liveScrollRatio < 0.3
            ? (liveScrollRatio - 0.14) / 0.16
            : liveScrollRatio <= 0.78
              ? 1
              : liveScrollRatio < 0.9
                ? 1 - (liveScrollRatio - 0.78) / 0.12
                : 0;

      const { w: cw, h: ch } = canvasSizeRef.current;
      const partEntries: Array<[string, THREE.Group]> = [
        ['spline-shaft', assembly.parts.splineShaft],
        ['cylinder-piston', assembly.parts.cylinderPiston],
        ['piston', assembly.parts.piston],
        ['cylinder-head', assembly.parts.cylinderHead],
        ['insert-ring', assembly.parts.insertRing],
        ['head-cap', assembly.parts.headCap],
      ];

      partEntries.forEach(([id, group]) => {
        const meta = HERO_PARTS.find((p) => p.id === id);
        const pathEl = leaderRefs.current[id];
        const dotEl = dotRefs.current[id];
        const calloutEl = calloutRefs.current[id];
        if (!meta || !pathEl || !calloutEl) return;

        group.getWorldPosition(projectAnchor);
        projectAnchor.project(camera);

        // True pixel-locked WebGL -> SVG coordinate projection (eliminates aspect-ratio drift)
        const sx = (projectAnchor.x * 0.5 + 0.5) * cw;
        const sy = (-projectAnchor.y * 0.5 + 0.5) * ch;

        const boxW = Math.min(148, Math.max(118, cw * 0.21));
        const cx = Math.min(cw - boxW * 0.5 - 8, Math.max(boxW * 0.5 + 8, sx));
        const anchorY = meta.slotBand === 'top' ? 54 : ch - 56;
        const elbowY = meta.slotBand === 'top' ? anchorY + 26 : anchorY - 26;

        pathEl.setAttribute(
          'd',
          `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${sx.toFixed(1)} ${elbowY.toFixed(1)} L ${cx.toFixed(1)} ${anchorY.toFixed(1)}`,
        );
        pathEl.style.opacity = String(lineStrength);
        pathEl.style.strokeDashoffset = String((1 - lineStrength) * 320);

        if (dotEl) {
          dotEl.setAttribute('cx', sx.toFixed(1));
          dotEl.setAttribute('cy', sy.toFixed(1));
          dotEl.style.opacity = String(lineStrength);
        }

        calloutEl.setAttribute(
          'transform',
          `translate(${(cx - boxW * 0.5).toFixed(1)}, ${(meta.slotBand === 'top' ? 10 : ch - 54).toFixed(1)})`,
        );
        calloutEl.style.opacity = String(lineStrength);
      });
    };

    rafId = requestAnimationFrame(renderFrame);

    const scope = createScope({
      root: container,
      mediaQueries: { reduced: '(prefers-reduced-motion: reduce)' },
    }).add((self) => {
      const {
        splineShaft,
        cylinderPiston,
        piston,
        cylinderHead,
        insertRing,
        headCap,
      } = assembly.parts;
      const { initialX } = assembly;

      if (self?.matches?.reduced) {
        setScrollProgress(0.65);
        animate(splineShaft, { x: -3.0, y: 0.14, duration: 0 });
        animate(cylinderPiston, { x: -1.8, y: -0.14, duration: 0 });
        animate(piston, { x: -0.64, y: 0.16, duration: 0 });
        animate(cylinderHead, { x: 0.52, y: -0.1, duration: 0 });
        animate(insertRing, { x: 1.72, y: 0.18, duration: 0 });
        animate(headCap, { x: 2.86, y: -0.12, duration: 0 });
        return;
      }

      const tl = createTimeline({
        autoplay: onScroll({
          target: container,
          enter: 'top top',
          leave: 'bottom bottom',
          sync: 0.72,
          onUpdate: (observer) => {
            liveScrollRatio = observer.progress;
            setScrollProgress(observer.progress);

            if (!manualLockRef.current && observer.progress >= 0.16 && observer.progress <= 0.78) {
              const norm = (observer.progress - 0.16) / 0.62;
              const idx = Math.min(HERO_PARTS.length - 1, Math.floor(norm * HERO_PARTS.length));
              const nextId = HERO_PARTS[idx].id;
              if (nextId !== activePartIdRef.current) {
                setActivePartId(nextId);
              }
            }
          },
        }),
        defaults: { ease: 'out(3)' },
      });

      // Coaxial axial separation along the true cylinder centerline (0% assembled -> 15%-65% dissected -> 78%-100% recombined)
      tl.add(splineShaft, { rotateX: [0, 35], duration: 150, ease: 'linear' }, 0)
        .add(splineShaft, { x: [initialX.splineShaft, -3.0], y: [0, 0.14], rotateX: [35, 165], duration: 460 }, 150)
        .add(cylinderPiston, { x: [initialX.cylinderPiston, -1.8], y: [0, -0.14], rotateX: [0, -70], duration: 460 }, 165)
        .add(piston, { x: [initialX.piston, -0.64], y: [0, 0.16], rotateX: [0, 85], duration: 460 }, 180)
        .add(cylinderHead, { x: [initialX.cylinderHead, 0.52], y: [0, -0.1], rotateY: [0, 18], duration: 460 }, 185)
        .add(insertRing, { x: [initialX.insertRing, 1.72], y: [0, 0.18], rotateX: [0, -60], duration: 460 }, 195)
        .add(headCap, { x: [initialX.headCap, 2.86], y: [0, -0.12], rotateX: [0, 55], duration: 460 }, 205)
        // Hold & subtle coaxial inspect spin
        .add(piston, { rotateX: [85, 130], duration: 120, ease: 'linear' }, 650)
        // Recombine cleanly back to coaxial actuator unit
        .add(splineShaft, { x: initialX.splineShaft, y: 0, rotateX: 0, duration: 220, ease: 'inOut(3)' }, 780)
        .add(cylinderPiston, { x: initialX.cylinderPiston, y: 0, rotateX: 0, duration: 220, ease: 'inOut(3)' }, 780)
        .add(piston, { x: initialX.piston, y: 0, rotateX: 0, duration: 220, ease: 'inOut(3)' }, 780)
        .add(cylinderHead, { x: initialX.cylinderHead, y: 0, rotateY: 0, duration: 220, ease: 'inOut(3)' }, 780)
        .add(insertRing, { x: initialX.insertRing, y: 0, rotateX: 0, duration: 220, ease: 'inOut(3)' }, 780)
        .add(headCap, { x: initialX.headCap, y: 0, rotateX: 0, duration: 220, ease: 'inOut(3)' }, 780);
    });

    return () => {
      cancelAnimationFrame(rafId);
      canvasHost.removeEventListener('pointermove', onPointerMove);
      canvasHost.removeEventListener('click', onCanvasClick);
      resizeObserver?.disconnect();
      scope.revert();
      assembly.cleanup();
      envRT?.dispose();
      pmrem?.dispose();
      renderer?.dispose();
    };
  }, [webglReady]);

  const progressPct = Math.round(scrollProgress * 100);
  const isDissected = scrollProgress >= 0.32 && scrollProgress <= 0.78;

  const handleToggleDissectScroll = () => {
    const container = stageContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
    const targetY = isDissected ? docTop : docTop + scrollable * 0.56;
    if (onScrollToY) {
      onScrollToY(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const calloutBoxW = Math.min(148, Math.max(118, svgBox.w * 0.21));

  return (
    <section
      id="hero-assembly"
      ref={stageContainerRef}
      aria-label="Interactive Coaxial 3D Hydraulic & Drivetrain Parts Showcase"
      className={
        reducedMotion
          ? 'relative overflow-x-clip bg-[#06070A] text-[#F3F4F6]'
          : 'relative overflow-x-clip lg:min-h-[340vh] bg-[#06070A] text-[#F3F4F6]'
      }
    >
      <div
        className={
          reducedMotion
            ? 'relative min-h-[100dvh] w-full overflow-x-clip bg-precision-grid pt-20 pb-8'
            : 'relative lg:sticky lg:top-0 flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip bg-precision-grid pt-20 pb-4'
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[18%] h-[460px] w-[460px] rounded-full bg-white/[0.025] blur-[130px]"
        />

        <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* LEFT COLUMN: Editorial Headline + CTAs + Compact Live Part Inspector (Fits 100% in 1440x900) */}
          <div className="relative z-10 flex min-w-0 flex-col justify-center lg:col-span-5">
            <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-[var(--font-mono)] text-[10px] font-medium tracking-[0.06em] text-[#D1D5DB]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E14822]" strokeWidth={1.5} aria-hidden="true" />
              <span className="truncate">IATF 16949:2016 • EST. 2001 • CHENNAI</span>
            </div>

            <h1
              ref={headlineRef}
              className="mt-3.5 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.025em] leading-[1.06] text-white sm:text-[2.65rem] xl:text-[3.15rem]"
            >
              Precision machined parts for global OEMs.
            </h1>

            <p
              ref={sublineRef}
              className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[#9CA3AF] sm:text-[15.5px]"
            >
              CNC turning, 4th-axis VMC machining, EV &amp; automotive components, SPM, and jigs
              &amp; fixtures.
            </p>

            {/* Button-in-Button CTAs (Hover-only Running Light) */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="beam-shell inline-flex rounded-full">
                <a
                  href="#industries-parts"
                  onClick={(e) => {
                    if (onViewComponents) {
                      e.preventDefault();
                      onViewComponents();
                    }
                  }}
                  className="beam-inner group inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#E14822] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#c83a17] active:scale-[0.98]"
                >
                  <span>View Components</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </a>
              </div>

              <div className="beam-shell inline-flex rounded-full">
                <a
                  href="#machinery"
                  onClick={(e) => {
                    if (onExploreMachinery) {
                      e.preventDefault();
                      onExploreMachinery();
                    }
                  }}
                  className="beam-inner group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#0C0F14] py-1.5 pl-4 pr-1.5 text-sm font-medium text-[#F3F4F6] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#141923]"
                >
                  <span>Explore Machinery</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0.5">
                    <ArrowDown className="h-4 w-4 text-[#9CA3AF]" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>

            {/* Streamlined Coaxial Part Dissection Inspector Card */}
            <div className="mt-5 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.025] p-1">
              <div className="rounded-[calc(1.5rem-0.25rem)] bg-[#0C0F14] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2">
                  <span className="flex items-center gap-1.5 font-[var(--font-mono)] text-[10.5px] font-medium tracking-wider text-[#9CA3AF]">
                    <Crosshair className="h-3.5 w-3.5 text-[#E14822]" strokeWidth={1.5} aria-hidden="true" />
                    DISSECTED PART INFO
                  </span>
                  {manualLock ? (
                    <button
                      type="button"
                      onClick={() => setManualLock(false)}
                      className="inline-flex items-center gap-1 font-[var(--font-mono)] text-[10px] text-[#E14822] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                      Resume Scroll Sync
                    </button>
                  ) : (
                    <span className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">
                      AUTO-SYNCED TO SCROLL
                    </span>
                  )}
                </div>

                <div
                  className="mt-2.5 flex flex-wrap gap-1.5"
                  role="group"
                  aria-label="Inspect coaxial actuator parts"
                >
                  {HERO_PARTS.map((part) => {
                    const isSelected = part.id === activePart.id;
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => handleSelectPart(part.id)}
                        className={`rounded-full px-2.5 py-0.5 font-[var(--font-mono)] text-[10px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                          isSelected
                            ? 'bg-[#E14822] text-white font-medium'
                            : 'border border-white/[0.08] bg-white/[0.03] text-[#9CA3AF] hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {part.partName}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2.5 flex items-center gap-3">
                  <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0C0F14]">
                    <img
                      src={activePart.imageSrc}
                      alt={`${activePart.partName} manufactured by NTI`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="text-[11.5px] leading-snug text-[#D1D5DB]">
                    {activePart.description}
                  </p>
                </div>

                <dl className="mt-2.5 grid grid-cols-1 gap-1.5 text-[11px] sm:grid-cols-2">
                  <div className="rounded-lg bg-[#07090D] px-2.5 py-1.5">
                    <dt className="font-[var(--font-mono)] text-[9.5px] text-[#9CA3AF]">MATERIAL</dt>
                    <dd className="truncate font-medium text-[#F3F4F6]">{activePart.material}</dd>
                  </div>
                  <div className="rounded-lg bg-[#07090D] px-2.5 py-1.5">
                    <dt className="font-[var(--font-mono)] text-[9.5px] text-[#9CA3AF]">MACHINING</dt>
                    <dd className="truncate font-medium text-[#D1D5DB]">{activePart.machine}</dd>
                  </div>
                </dl>

                <div className="mt-2 flex items-center justify-between border-t border-white/[0.06] pt-2">
                  <span className="font-[var(--font-mono)] text-[9.5px] text-[#9CA3AF]">
                    QC: {activePart.inspection}
                  </span>
                  <a
                    href="#industries-parts"
                    onClick={(e) => {
                      if (onViewComponents) {
                        e.preventDefault();
                        onViewComponents();
                      }
                    }}
                    className="inline-flex shrink-0 items-center gap-1 font-[var(--font-mono)] text-[10.5px] font-medium text-[#E14822] hover:underline"
                  >
                    All Samples
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Wide Unbounded Coaxial Actuator 3D Stage */}
          <div className="relative flex min-w-0 flex-col lg:col-span-7">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-[var(--font-mono)] text-[10.5px] text-[#9CA3AF]">
              <span>HYDRAULIC ACTUATOR &amp; SPLINE ASSEMBLY (6 COAXIAL PARTS)</span>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={handleToggleDissectScroll}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[10px] font-medium text-white transition-colors hover:border-[#E14822] hover:bg-[#E14822]/15 cursor-pointer"
                >
                  {isDissected ? 'Reassemble Unit' : 'Dissect 3D Parts'}
                </button>
              )}
            </div>

            <div className="relative h-[380px] w-full overflow-visible sm:h-[460px] lg:h-[520px]">
              {webglReady ? (
                <div
                  ref={canvasHostRef}
                  className="h-full w-full cursor-grab active:cursor-grabbing"
                  aria-label="Interactive 3D coaxial hydraulic and spline shaft sub-assembly that dissects along its centerline on scroll"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-[#9CA3AF]">
                  3D WebGL viewport unavailable on this device. Inspect each coaxial part in the
                  Part Inspector panel.
                </div>
              )}

              {/* 1:1 Pixel-Locked SVG Leader Lines & Non-Overlapping Callout Chips */}
              <svg
                viewBox={`0 0 ${svgBox.w} ${svgBox.h}`}
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {HERO_PARTS.map((part) => {
                  const isSelected = part.id === activePart.id;
                  return (
                    <g key={part.id}>
                      <path
                        ref={(el) => {
                          leaderRefs.current[part.id] = el;
                        }}
                        d={`M ${svgBox.w / 2} ${svgBox.h / 2} L ${svgBox.w / 2} ${svgBox.h / 2}`}
                        fill="none"
                        stroke={isSelected ? '#E14822' : 'rgba(243,244,246,0.42)'}
                        strokeWidth={isSelected ? '1.8' : '1.1'}
                        strokeDasharray="320"
                        style={{ opacity: 0 }}
                      />
                      <circle
                        ref={(el) => {
                          dotRefs.current[part.id] = el;
                        }}
                        cx={svgBox.w / 2}
                        cy={svgBox.h / 2}
                        r="3.2"
                        fill={isSelected ? '#E14822' : '#F3F4F6'}
                        style={{ opacity: 0 }}
                      />
                      <g
                        ref={(el) => {
                          calloutRefs.current[part.id] = el;
                        }}
                        className="pointer-events-auto cursor-pointer"
                        style={{ opacity: 0 }}
                        onClick={() => handleSelectPart(part.id)}
                      >
                        <rect
                          x={0}
                          y={0}
                          width={calloutBoxW}
                          height={44}
                          rx={11}
                          fill="#0C0F14"
                          fillOpacity="0.92"
                          stroke={isSelected ? '#E14822' : 'rgba(255,255,255,0.16)'}
                          strokeWidth={isSelected ? '1.5' : '1'}
                        />
                        <text
                          x={10}
                          y={18}
                          fill="#F3F4F6"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="Space Grotesk, sans-serif"
                        >
                          {part.partName}
                        </text>
                        <text
                          x={10}
                          y={33}
                          fill={isSelected ? '#E14822' : '#9CA3AF'}
                          fontSize="8.8"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {part.calloutBadge}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Dissection Telemetry Bar */}
        <div className="mx-auto w-full max-w-7xl px-4 pt-1 pb-1 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-2.5 font-[var(--font-mono)] text-[11px] text-[#9CA3AF]">
            <div className="flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E14822]" />
              <span>STAGE {stagePhase.code}</span>
              <span className="text-[#F3F4F6]">{stagePhase.label}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-white/10 sm:block">
                <div
                  className="h-full bg-[#E14822] transition-[width] duration-75"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="tabular-nums text-[#F3F4F6]">{progressPct}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
