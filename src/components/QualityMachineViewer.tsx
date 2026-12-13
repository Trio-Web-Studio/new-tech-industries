import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { animate, createTimeline, type JSAnimation, type Timeline } from 'animejs';
import { Layers, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

type VmcChapter = 'modular' | 'blueprint' | 'reveal';

interface ExplodePart {
  group: THREE.Group;
  basePos: THREE.Vector3;
  offset: THREE.Vector3;
  startAt: number;
  endAt: number;
}

interface MaterialSnapshot {
  origColor: THREE.Color;
  origEmissive: THREE.Color;
  origRoughness: number;
  origMetalness: number;
  origClearcoat: number;
  origEnvMapIntensity: number;
}

interface PieceMeta {
  lx: number;
  lz: number;
  topY: number;
}

const CHAPTER_PROGRESS: Record<VmcChapter, number> = {
  modular: 0.05,
  blueprint: 0.5,
  reveal: 0.94,
};

const CHAPTER_META: Array<{ id: VmcChapter; code: string; label: string }> = [
  { id: 'modular', code: '01', label: 'MODULAR' },
  { id: 'blueprint', code: '02', label: 'BLUEPRINT' },
  { id: 'reveal', code: '03', label: 'REVEAL' },
];

const MODULAR_MODULES = [
  { name: 'Twin Z-Axis Spindles', spec: '330 mm' },
  { name: 'X-Y Worktable', spec: '700×450 mm' },
  { name: 'Dual ATC Magazine', spec: '1.3s' },
  { name: 'Cast-Iron Bed', spec: '300 kg' },
  { name: 'CNC Console & MPG', spec: 'Z1/Z2' },
  { name: 'Safety Enclosure', spec: 'Compact' },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function createBrandBadgeTexture(label: string, bgColor: string, fgColor: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 256, 96);
    ctx.fillStyle = fgColor;
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 48);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCNCScreenTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, 256, 192);
    ctx.fillStyle = '#E14822';
    ctx.fillRect(0, 0, 256, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('BFW OMEGA DUO // CNC', 10, 17);
    ctx.fillStyle = '#F3F4F6';
    ctx.font = '14px monospace';
    ['X:  700.000', 'Y:  450.000', 'Z1: 330.000', 'Z2: 330.000', 'S1: 12000 RPM'].forEach((line, i) => {
      ctx.fillText(line, 14, 54 + i * 24);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildVMCAssembly() {
  const root = new THREE.Group();
  root.name = 'vmcRoot';

  const studioMaterials = new Map<THREE.MeshPhysicalMaterial, MaterialSnapshot>();
  const blueprintEdges: THREE.LineSegments[] = [];
  const studioMeshes: THREE.Mesh[] = [];
  const explodeParts: ExplodePart[] = [];

  const matEnclosureWhite = new THREE.MeshPhysicalMaterial({
    color: 0xd8dce4,
    metalness: 0.2,
    roughness: 0.24,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.35,
  });
  const matEnclosureTrim = new THREE.MeshPhysicalMaterial({
    color: 0x353942,
    metalness: 0.5,
    roughness: 0.28,
    clearcoat: 0.8,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.35,
  });
  const matCastBase = new THREE.MeshPhysicalMaterial({
    color: 0x1e2026,
    metalness: 0.58,
    roughness: 0.28,
    clearcoat: 0.82,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.4,
  });
  const matDoorBlack = new THREE.MeshPhysicalMaterial({
    color: 0x16181e,
    metalness: 0.62,
    roughness: 0.22,
    clearcoat: 0.88,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.45,
  });
  const matStainless = new THREE.MeshPhysicalMaterial({
    color: 0xcbd2db,
    metalness: 0.9,
    roughness: 0.16,
    clearcoat: 0.65,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.75,
  });
  const matChrome = new THREE.MeshPhysicalMaterial({
    color: 0xeef2f7,
    metalness: 0.95,
    roughness: 0.08,
    clearcoat: 0.8,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.95,
  });
  const matHandleWarm = new THREE.MeshPhysicalMaterial({
    color: 0xd6bfb0,
    metalness: 0.85,
    roughness: 0.16,
    clearcoat: 0.75,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.7,
  });
  const matEStopRed = new THREE.MeshPhysicalMaterial({
    color: 0xe14822,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    emissive: 0x5c1408,
  });
  const matTowerAmber = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    roughness: 0.18,
    clearcoat: 0.9,
    emissive: 0x78350f,
  });
  const matTowerGreen = new THREE.MeshPhysicalMaterial({
    color: 0x22c55e,
    roughness: 0.18,
    clearcoat: 0.9,
    emissive: 0x14532d,
  });
  const matSafetyGlass = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    transparent: true,
    opacity: 0.22,
    roughness: 0.06,
    metalness: 0.12,
    clearcoat: 0.95,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.65,
  });

  // Dark CAD engineering blueprint mode tailored seamlessly to #06070A
  const matBlueprintFill = new THREE.MeshBasicMaterial({
    color: 0x0c111a,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  const matBlueprintEdge = new THREE.LineBasicMaterial({
    color: 0xe14822,
    transparent: true,
    opacity: 0.2,
  });

  function makeModule(name: string, offset: [number, number, number], startAt: number, endAt: number) {
    const grp = new THREE.Group();
    grp.name = name;
    root.add(grp);
    explodeParts.push({
      group: grp,
      basePos: grp.position.clone(),
      offset: new THREE.Vector3(...offset),
      startAt,
      endAt,
    });
    return grp;
  }

  function addPart(
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    pos: [number, number, number] = [0, 0, 0],
    rot: [number, number, number] = [0, 0, 0],
    edgeThreshold = 22,
  ): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.studioMaterial = material;
    studioMeshes.push(mesh);

    if (material instanceof THREE.MeshPhysicalMaterial && !studioMaterials.has(material)) {
      studioMaterials.set(material, {
        origColor: material.color.clone(),
        origEmissive: material.emissive.clone(),
        origRoughness: material.roughness,
        origMetalness: material.metalness,
        origClearcoat: material.clearcoat,
        origEnvMapIntensity: material.envMapIntensity,
      });
    }

    const edgesGeo = new THREE.EdgesGeometry(geometry, edgeThreshold);
    const edges = new THREE.LineSegments(edgesGeo, matBlueprintEdge);
    edges.visible = true;
    mesh.add(edges);
    blueprintEdges.push(edges);

    parent.add(mesh);
    return mesh;
  }

  // STAGE 1: CAST BED & COLUMN
  const castBed = makeModule('castBed', [0, -0.85, 0], 0.0, 0.3);
  addPart(castBed, new THREE.BoxGeometry(2.35, 0.34, 1.95), matCastBase, [0, 0.22, 0]);
  [
    [-1.02, -0.82],
    [1.02, -0.82],
    [-1.02, 0.82],
    [1.02, 0.82],
  ].forEach(([px, pz]) => {
    addPart(castBed, new THREE.CylinderGeometry(0.08, 0.095, 0.08, 16), matCastBase, [px, 0.04, pz]);
  });

  const rearColumn = makeModule('rearColumn', [0, 1.15, -0.95], 0.08, 0.4);
  addPart(rearColumn, new THREE.BoxGeometry(1.42, 1.78, 0.58), matEnclosureTrim, [-0.08, 1.25, -0.52]);

  // STAGE 2: X-Y TABLE, TWIN Z-SPINDLES & ATC MAGAZINE
  const xyTable = makeModule('xyTable', [0, 0.35, 1.25], 0.16, 0.48);
  addPart(xyTable, new THREE.BoxGeometry(1.56, 0.11, 1.02), matCastBase, [-0.15, 0.45, 0.08]);
  const xTableTop = new THREE.Group();
  xyTable.add(xTableTop);
  addPart(xTableTop, new THREE.BoxGeometry(1.48, 0.1, 0.72), matStainless, [-0.15, 0.56, 0.08]);

  const workpiecePieces: [THREE.Mesh[], THREE.Mesh[]] = [[], []];
  const pieceMeta: PieceMeta[] = [];
  const ringSpecs = [
    { count: 12, r: 0.086, w: 0.044, h: 0.024, d: 0.046, y: 0.707 },
    { count: 12, r: 0.06, w: 0.036, h: 0.024, d: 0.038, y: 0.731 },
    { count: 12, r: 0.034, w: 0.028, h: 0.024, d: 0.03, y: 0.755 },
  ];
  ringSpecs.forEach((ring) => {
    for (let k = 0; k < ring.count; k++) {
      const angle = (k / ring.count) * Math.PI * 2;
      pieceMeta.push({
        lx: Math.cos(angle) * ring.r,
        lz: Math.sin(angle) * ring.r,
        topY: ring.y + ring.h * 0.5,
      });
    }
  });

  [-0.42, 0.12].forEach((wx, idx) => {
    addPart(xTableTop, new THREE.BoxGeometry(0.28, 0.09, 0.28), matEnclosureTrim, [wx, 0.65, 0.08]);
    let pIdx = 0;
    ringSpecs.forEach((ring) => {
      const geo = new THREE.BoxGeometry(ring.w, ring.h, ring.d);
      for (let k = 0; k < ring.count; k++) {
        const angle = (k / ring.count) * Math.PI * 2;
        const meta = pieceMeta[pIdx++];
        const seg = addPart(
          xTableTop,
          geo,
          matChrome,
          [wx + meta.lx, ring.y, 0.08 + meta.lz],
          [0, -angle, 0],
        );
        workpiecePieces[idx].push(seg);
      }
    });
  });

  const spindleLeftGroup = makeModule('spindleLeft', [-0.65, 1.35, 0.45], 0.24, 0.56);
  const spindleLeft = new THREE.Group();
  spindleLeftGroup.add(spindleLeft);
  addPart(spindleLeft, new THREE.BoxGeometry(0.32, 0.72, 0.42), matEnclosureTrim, [-0.42, 1.56, -0.02]);
  addPart(spindleLeft, new THREE.CylinderGeometry(0.095, 0.085, 0.24, 24), matStainless, [-0.42, 1.1, 0.04]);
  addPart(spindleLeft, new THREE.CylinderGeometry(0.055, 0.042, 0.12, 20), matChrome, [-0.42, 0.92, 0.04]);
  const toolLeft = addPart(spindleLeft, new THREE.CylinderGeometry(0.016, 0.016, 0.14, 12), matChrome, [-0.42, 0.8, 0.04]);

  const spindleRightGroup = makeModule('spindleRight', [0.65, 1.45, 0.45], 0.3, 0.62);
  const spindleRight = new THREE.Group();
  spindleRightGroup.add(spindleRight);
  addPart(spindleRight, new THREE.BoxGeometry(0.32, 0.72, 0.42), matEnclosureTrim, [0.12, 1.56, -0.02]);
  addPart(spindleRight, new THREE.CylinderGeometry(0.095, 0.085, 0.24, 24), matStainless, [0.12, 1.1, 0.04]);
  addPart(spindleRight, new THREE.CylinderGeometry(0.055, 0.042, 0.12, 20), matChrome, [0.12, 0.92, 0.04]);
  const toolRight = addPart(spindleRight, new THREE.CylinderGeometry(0.016, 0.016, 0.14, 12), matChrome, [0.12, 0.8, 0.04]);

  const atcMagazine = makeModule('atcMagazine', [0, 1.45, -0.75], 0.36, 0.68);
  addPart(atcMagazine, new THREE.BoxGeometry(1.56, 0.34, 1.12), matEnclosureWhite, [-0.1, 2.34, -0.18]);
  [-0.42, 0.12].forEach((tx) => {
    addPart(atcMagazine, new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24), matCastBase, [tx, 2.1, -0.32]);
  });

  // STAGE 3: ENCLOSURE WALLS, DOORS & KICKPLATE
  const wallRear = makeModule('wallRear', [0, 0.45, -1.45], 0.42, 0.72);
  addPart(wallRear, new THREE.BoxGeometry(2.44, 1.84, 0.12), matEnclosureWhite, [0, 1.28, -0.96]);

  const wallLeft = makeModule('wallLeft', [-1.55, 0.35, 0], 0.48, 0.78);
  addPart(wallLeft, new THREE.BoxGeometry(0.12, 1.84, 1.98), matEnclosureWhite, [-1.18, 1.28, 0]);

  const wallRight = makeModule('wallRight', [1.55, 0.35, -0.15], 0.52, 0.82);
  addPart(wallRight, new THREE.BoxGeometry(0.12, 1.84, 0.62), matEnclosureWhite, [1.18, 1.28, -0.68]);
  addPart(wallRight, new THREE.BoxGeometry(0.12, 1.84, 0.36), matEnclosureWhite, [1.18, 1.28, 0.8]);
  addPart(wallRight, new THREE.BoxGeometry(0.12, 0.38, 0.96), matEnclosureWhite, [1.18, 2.01, 0.14]);
  addPart(wallRight, new THREE.BoxGeometry(0.12, 0.38, 0.96), matEnclosureWhite, [1.18, 0.55, 0.14]);
  addPart(wallRight, new THREE.BoxGeometry(0.06, 1.08, 0.82), matDoorBlack, [1.16, 1.28, 0.14]);
  addPart(wallRight, new THREE.BoxGeometry(0.03, 0.88, 0.62), matSafetyGlass, [1.18, 1.28, 0.14], [0, 0, 0], 89);

  const frontFascia = makeModule('frontFascia', [-0.45, 0.85, 1.15], 0.58, 0.86);
  addPart(frontFascia, new THREE.BoxGeometry(0.56, 1.84, 0.12), matEnclosureWhite, [-0.94, 1.28, 0.96]);
  addPart(frontFascia, new THREE.BoxGeometry(1.88, 0.36, 0.12), matEnclosureWhite, [0.28, 2.02, 0.96]);
  const badgeTexBFW = createBrandBadgeTexture('BFW', '#e14822', '#ffffff');
  addPart(frontFascia, new THREE.PlaneGeometry(0.32, 0.14), new THREE.MeshBasicMaterial({ map: badgeTexBFW }), [0.76, 2.05, 1.025], [0, 0, 0], 89);
  const badgeTexOmega = createBrandBadgeTexture('OMEGA DUO 30', '#18181b', '#f8fafc');
  addPart(frontFascia, new THREE.PlaneGeometry(0.46, 0.1), new THREE.MeshBasicMaterial({ map: badgeTexOmega }), [-0.88, 2.02, 1.025], [0, 0, 0], 89);

  const kickplate = makeModule('kickplate', [0, -0.55, 1.15], 0.62, 0.88);
  addPart(kickplate, new THREE.BoxGeometry(1.06, 0.32, 0.12), matStainless, [-0.14, 0.52, 0.96]);

  const frontDoor = makeModule('frontDoor', [-0.65, 0.15, 1.55], 0.66, 0.92);
  addPart(frontDoor, new THREE.BoxGeometry(1.04, 1.18, 0.08), matDoorBlack, [-0.14, 1.27, 0.95]);
  addPart(frontDoor, new THREE.BoxGeometry(0.68, 0.92, 0.03), matSafetyGlass, [-0.16, 1.27, 0.98], [0, 0, 0], 89);
  addPart(frontDoor, new THREE.CylinderGeometry(0.022, 0.022, 0.68, 16), matHandleWarm, [0.33, 1.32, 1.04]);

  // STAGE 4: CNC CONSOLE & TOWER LIGHT
  const cncConsole = makeModule('cncConsole', [1.25, 0.15, 1.15], 0.72, 0.96);
  addPart(cncConsole, new THREE.BoxGeometry(0.74, 1.5, 0.14), matEnclosureWhite, [0.85, 1.12, 0.94]);
  addPart(cncConsole, new THREE.BoxGeometry(0.56, 1.16, 0.06), matDoorBlack, [0.78, 1.24, 1.02]);
  const cncScreenTex = createCNCScreenTexture();
  addPart(cncConsole, new THREE.PlaneGeometry(0.42, 0.3), new THREE.MeshBasicMaterial({ map: cncScreenTex }), [0.78, 1.6, 1.055], [0, 0, 0], 89);
  addPart(cncConsole, new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16), matEStopRed, [0.6, 0.82, 1.06], [Math.PI / 2, 0, 0]);
  addPart(cncConsole, new THREE.CylinderGeometry(0.022, 0.022, 0.04, 14), matChrome, [0.74, 0.82, 1.06], [Math.PI / 2, 0, 0]);
  addPart(cncConsole, new THREE.CylinderGeometry(0.022, 0.022, 0.04, 14), matChrome, [0.88, 0.82, 1.06], [Math.PI / 2, 0, 0]);
  addPart(cncConsole, new THREE.BoxGeometry(0.11, 0.24, 0.08), matDoorBlack, [1.22, 1.18, 0.82]);

  const towerLight = makeModule('towerLight', [0.35, 1.25, 0.35], 0.78, 1.0);
  addPart(towerLight, new THREE.CylinderGeometry(0.022, 0.022, 0.18, 16), matStainless, [1.02, 2.28, 0.88]);
  addPart(towerLight, new THREE.CylinderGeometry(0.042, 0.042, 0.065, 18), matTowerGreen, [1.02, 2.4, 0.88]);
  addPart(towerLight, new THREE.CylinderGeometry(0.042, 0.042, 0.065, 18), matTowerAmber, [1.02, 2.47, 0.88]);
  addPart(towerLight, new THREE.CylinderGeometry(0.042, 0.042, 0.065, 18), matEStopRed, [1.02, 2.54, 0.88]);

  root.position.set(0, -1.25, 0);

  const bpSlateColor = new THREE.Color(0x0d121c);
  const bpSlateEmissive = new THREE.Color(0x070a10);

  return {
    root,
    explodeParts,
    subParts: {
      xTableTop,
      spindleLeft,
      spindleRight,
      toolLeft,
      toolRight,
      workpiecePieces,
      pieceMeta,
    },
    extraDisposables: {
      matBlueprintFill,
      matBlueprintEdge,
      textures: [badgeTexBFW, badgeTexOmega, cncScreenTex],
    },
    setBlueprintBlend(t: number) {
      const clamped = Math.max(0, Math.min(1, t));
      matBlueprintEdge.opacity = 0.16 + clamped * 0.68;

      studioMaterials.forEach((orig, mat) => {
        mat.color.copy(orig.origColor).lerp(bpSlateColor, clamped);
        mat.emissive.copy(orig.origEmissive).lerp(bpSlateEmissive, clamped);
        mat.roughness = orig.origRoughness + (1.0 - orig.origRoughness) * clamped;
        mat.metalness = orig.origMetalness * (1 - clamped);
        mat.clearcoat = orig.origClearcoat * (1 - clamped);
        mat.envMapIntensity = orig.origEnvMapIntensity * (1 - clamped);
      });

      const fullBp = clamped >= 0.995;
      studioMeshes.forEach((mesh) => {
        mesh.material = fullBp ? matBlueprintFill : (mesh.userData.studioMaterial as THREE.Material);
      });
    },
  };
}

export const QualityMachineViewer: React.FC = () => {
  const stageWrapperRef = useRef<HTMLDivElement>(null);
  const bpOverlayRef = useRef<SVGSVGElement>(null);

  const targetProgressRef = useRef<number>(CHAPTER_PROGRESS.reveal);
  const manualBlueprintRef = useRef<boolean>(false);
  const zoomEnabledRef = useRef<boolean>(false);
  const autoCycleRef = useRef<boolean>(false);
  const userInteractingRef = useRef<boolean>(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const resetCamFnRef = useRef<(() => void) | null>(null);

  const xReadoutRef = useRef<HTMLElement>(null);
  const yReadoutRef = useRef<HTMLElement>(null);
  const zReadoutRef = useRef<HTMLElement>(null);
  const scrubberRef = useRef<HTMLInputElement>(null);
  const pctReadoutRef = useRef<HTMLSpanElement>(null);

  const [activeChapter, setActiveChapter] = useState<VmcChapter>('reveal');
  const [manualBlueprint, setManualBlueprint] = useState(false);
  const [zoomEnabled, setZoomEnabled] = useState(false);
  const [autoCycle, setAutoCycle] = useState(false);
  const [webglReady] = useState(() => {
    if (typeof document === 'undefined') return true;
    try {
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    manualBlueprintRef.current = manualBlueprint;
  }, [manualBlueprint]);

  useEffect(() => {
    zoomEnabledRef.current = zoomEnabled;
    if (controlsRef.current) {
      controlsRef.current.enableZoom = zoomEnabled;
    }
  }, [zoomEnabled]);

  useEffect(() => {
    autoCycleRef.current = autoCycle;
  }, [autoCycle]);

  const handleSelectChapter = (chapter: VmcChapter) => {
    setAutoCycle(false);
    autoCycleRef.current = false;
    setActiveChapter(chapter);
    targetProgressRef.current = CHAPTER_PROGRESS[chapter];
    if (scrubberRef.current) {
      scrubberRef.current.value = String(Math.round(CHAPTER_PROGRESS[chapter] * 1000));
    }
  };

  useEffect(() => {
    const host = stageWrapperRef.current;
    if (!host || !webglReady) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let controls: OrbitControls | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let cncAnim: JSAnimation | null = null;
    let masterTimeline: Timeline | null = null;
    let vmc: ReturnType<typeof buildVMCAssembly>;
    let rafId = 0;
    let isVisible = true;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const handleControlsStart = () => {
      userInteractingRef.current = true;
    };
    const handleControlsEnd = () => {
      userInteractingRef.current = false;
    };

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      host.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;

      const initW = host.clientWidth || 460;
      const initH = host.clientHeight || 360;
      camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 100);
      camera.position.set(5.4, 2.0, 7.6);
      renderer.setSize(initW, initH, false);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.enableZoom = zoomEnabledRef.current;
      controls.target.set(0, 0, 0);
      controls.addEventListener('start', handleControlsStart);
      controls.addEventListener('end', handleControlsEnd);
      controlsRef.current = controls;

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.52);
      const keyLight = new THREE.DirectionalLight(0xfffaf5, 2.25);
      keyLight.position.set(4.5, 6.5, 5.0);
      keyLight.castShadow = true;
      const rimLight = new THREE.DirectionalLight(0xffb894, 2.15);
      rimLight.position.set(-4.8, 3.2, 1.5);
      const coolBackLight = new THREE.DirectionalLight(0xe2e8f0, 0.85);
      coolBackLight.position.set(3.8, 2.5, -4.2);
      const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.7);
      fillLight.position.set(-1.5, -2.5, 4.0);
      scene.add(ambientLight, keyLight, rimLight, coolBackLight, fillLight);

      vmc = buildVMCAssembly();
      vmc.root.rotation.y = -0.82;
      scene.add(vmc.root);

      const cncState = {
        x: 350.0,
        y: 225.0,
        z1: 165.0,
        z2: 140.0,
        explode: 0,
        spinY: 0,
        camX: 0,
        camY: 0.45,
        camZ: 6.45,
        targetX: 0,
        targetY: 0,
        targetZ: 0,
      };

      const TOTAL_DURATION = 16500;
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)');

      if (!mql.matches) {
        cncAnim = animate(cncState, {
          x: [120, 580, 350],
          y: [80, 370, 225],
          z1: [40, 290, 165],
          z2: [280, 60, 140],
          duration: 6500,
          ease: 'inOutSine',
          loop: true,
          alternate: true,
        });
      }

      masterTimeline = createTimeline({
        autoplay: false,
        loop: false,
      });

      masterTimeline
        .add(
          cncState,
          {
            spinY: [-0.82, -0.4],
            camX: [5.4, 3.25],
            camY: [2.0, 1.1],
            camZ: [7.6, 5.55],
            explode: [1, 0],
            duration: 5500,
            ease: 'linear',
          },
          0,
        )
        .add(
          cncState,
          {
            spinY: -0.4,
            camX: 3.25,
            camY: 1.1,
            camZ: 5.55,
            explode: 0,
            duration: 5500,
            ease: 'linear',
          },
          5500,
        )
        .add(
          cncState,
          {
            spinY: [-0.4, 0],
            camX: [3.25, 0],
            camY: [1.1, 0.45],
            camZ: [5.55, 6.45],
            targetX: 0,
            targetY: 0,
            targetZ: 0,
            explode: 0,
            duration: 5500,
            ease: 'linear',
          },
          11000,
        );

      let smoothProgress = targetProgressRef.current;
      let lastChapter: VmcChapter = 'reveal';
      let lastTimeMs = performance.now();

      resetCamFnRef.current = () => {
        userInteractingRef.current = false;
        if (controls) {
          camera.position.set(cncState.camX, cncState.camY, cncState.camZ);
          controls.target.set(cncState.targetX, cncState.targetY, cncState.targetZ);
          controls.update();
        }
      };

      const renderFrame = (nowMs: number) => {
        if (!isVisible) {
          rafId = 0;
          return;
        }
        rafId = requestAnimationFrame(renderFrame);

        const dtSec = Math.min(0.1, (nowMs - lastTimeMs) / 1000);
        lastTimeMs = nowMs;

        if (autoCycleRef.current && !mql.matches) {
          targetProgressRef.current = (targetProgressRef.current + dtSec * 0.055) % 1;
          if (scrubberRef.current) {
            scrubberRef.current.value = String(Math.round(targetProgressRef.current * 1000));
          }
        }

        smoothProgress += (targetProgressRef.current - smoothProgress) * 0.16;
        if (Math.abs(targetProgressRef.current - smoothProgress) < 0.0002) {
          smoothProgress = targetProgressRef.current;
        }

        masterTimeline?.seek(smoothProgress * TOTAL_DURATION);

        if (pctReadoutRef.current) {
          pctReadoutRef.current.textContent = `${Math.round(smoothProgress * 100)}%`;
        }

        const nextChapter: VmcChapter =
          smoothProgress < 0.333
            ? 'modular'
            : smoothProgress < 0.667
              ? 'blueprint'
              : 'reveal';
        if (nextChapter !== lastChapter) {
          lastChapter = nextChapter;
          setActiveChapter(nextChapter);
        }

        // Dark engineering Blueprint morph (0x0D121C slate + #E14822 wireframe ink)
        const bpBlend = manualBlueprintRef.current ? 1 : 1 - smoothstep(0.67, 0.85, smoothProgress);
        vmc.setBlueprintBlend(bpBlend);
        ambientLight.intensity = 0.52 + bpBlend * 0.9;
        scene.environmentIntensity = 1 - bpBlend;
        rimLight.intensity = 2.15 * (1 - bpBlend);
        coolBackLight.intensity = 0.85 * (1 - bpBlend);
        fillLight.intensity = 0.7 * (1 - bpBlend);

        // Blueprint SVG callouts fade
        if (bpOverlayRef.current) {
          const vis = manualBlueprintRef.current
            ? 1
            : smoothstep(0.32, 0.42, smoothProgress) * (1 - smoothstep(0.62, 0.72, smoothProgress));
          bpOverlayRef.current.style.opacity = vis.toFixed(3);
        }

        // Drive dual Z-spindles & X-Y worktable live motion (exterior reveal, no internal zoom)
        const pieces0 = vmc.subParts.workpiecePieces[0];
        const pieces1 = vmc.subParts.workpiecePieces[1];
        const totalPieces = vmc.subParts.pieceMeta.length;

        const normX = ((cncState.x - 350) / 350) * 0.12;
        const normY = ((cncState.y - 225) / 225) * 0.09;
        const normZ1 = ((cncState.z1 - 165) / 165) * 0.14;
        const normZ2 = ((cncState.z2 - 165) / 165) * 0.14;

        vmc.subParts.xTableTop.position.x = normX;
        vmc.subParts.xTableTop.position.z = normY;
        vmc.subParts.spindleLeft.position.set(0, normZ1, 0);
        vmc.subParts.spindleRight.position.set(0, normZ2, 0);
        vmc.subParts.toolLeft.rotation.y += 0.16;
        vmc.subParts.toolRight.rotation.y += 0.16;

        for (let i = 0; i < totalPieces; i++) {
          pieces0[i].visible = true;
          pieces1[i].visible = true;
          pieces0[i].scale.set(1, 1, 1);
          pieces1[i].scale.set(1, 1, 1);
        }

        if (xReadoutRef.current) xReadoutRef.current.textContent = `${cncState.x.toFixed(2)} mm`;
        if (yReadoutRef.current) yReadoutRef.current.textContent = `${cncState.y.toFixed(2)} mm`;
        if (zReadoutRef.current) zReadoutRef.current.textContent = `${cncState.z1.toFixed(1)} / ${cncState.z2.toFixed(1)} mm`;

        // Sequential 14-module assembly / explode
        const assemblyProgress = 1 - cncState.explode;
        vmc.explodeParts.forEach((item) => {
          const localBuilt = smoothstep(item.startAt, item.endAt, assemblyProgress);
          const factor = 1 - localBuilt;
          item.group.position.x = item.basePos.x + item.offset.x * factor;
          item.group.position.y = item.basePos.y + item.offset.y * factor;
          item.group.position.z = item.basePos.z + item.offset.z * factor;
        });

        if (!userInteractingRef.current) {
          vmc.root.rotation.y = cncState.spinY;
          camera.position.set(cncState.camX, cncState.camY, cncState.camZ);
          controls?.target.set(cncState.targetX, cncState.targetY, cncState.targetZ);
        }

        controls?.update();
        renderer?.render(scene, camera);
      };

      const startLoop = () => {
        if (!rafId && isVisible) {
          lastTimeMs = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const handleResize = () => {
        if (!renderer || !host) return;
        const w = host.clientWidth || 460;
        const h = host.clientHeight || 360;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(host);

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startLoop();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 },
      );
      intersectionObserver.observe(host);

      startLoop();
    } catch {
      return;
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      cncAnim?.pause();
      masterTimeline?.pause();

      if (controls) {
        controls.removeEventListener('start', handleControlsStart);
        controls.removeEventListener('end', handleControlsEnd);
        controls.dispose();
        controlsRef.current = null;
      }

      if (scene) {
        scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh | THREE.LineSegments;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              const maybeMap = (m as THREE.MeshBasicMaterial).map;
              if (maybeMap) maybeMap.dispose();
              m.dispose();
            });
          }
        });
      }

      vmc?.extraDisposables.matBlueprintFill.dispose();
      vmc?.extraDisposables.matBlueprintEdge.dispose();
      vmc?.extraDisposables.textures.forEach((t) => t.dispose());
      envRT?.dispose();
      pmrem?.dispose();

      if (renderer) {
        const domEl = renderer.domElement;
        renderer.dispose();
        renderer.forceContextLoss();
        if (domEl.parentNode) domEl.parentNode.removeChild(domEl);
      }
    };
  }, [webglReady]);

  return (
    <div className="space-y-3">
      {/* Chapter Selector + Blueprint / Autoplay / Zoom Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label="VMC animation chapters">
          {CHAPTER_META.map((chap) => {
            const isActive = activeChapter === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleSelectChapter(chap.id)}
                className={`rounded-full px-2.5 py-1 font-[var(--font-mono)] text-[10px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#E14822] text-white font-semibold'
                    : 'border border-white/10 bg-[#06070A] text-[#9CA3AF] hover:border-white/25 hover:text-white'
                }`}
              >
                {chap.code} {chap.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setManualBlueprint((prev) => !prev)}
            title="Toggle CAD blueprint wireframe"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-[var(--font-mono)] text-[10px] transition-colors cursor-pointer ${
              manualBlueprint
                ? 'border border-[#E14822] bg-[#E14822]/20 text-white'
                : 'border border-white/10 bg-[#06070A] text-[#9CA3AF] hover:border-white/25 hover:text-white'
            }`}
          >
            <Layers className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            CAD
          </button>

          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            title={autoCycle ? 'Pause sequence' : 'Auto-play assembly sequence'}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-[var(--font-mono)] text-[10px] transition-colors cursor-pointer ${
              autoCycle
                ? 'border border-[#E14822] bg-[#E14822]/20 text-white'
                : 'border border-white/10 bg-[#06070A] text-[#9CA3AF] hover:border-white/25 hover:text-white'
            }`}
          >
            {autoCycle ? (
              <Pause className="h-3 w-3 text-[#E14822]" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Play className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            )}
            AUTO
          </button>

          <button
            type="button"
            onClick={() => setZoomEnabled((prev) => !prev)}
            title={zoomEnabled ? 'Lock wheel zoom (smooth page scroll)' : 'Unlock wheel zoom'}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-[var(--font-mono)] text-[10px] transition-colors cursor-pointer ${
              zoomEnabled
                ? 'border border-[#E14822] bg-[#E14822]/20 text-white'
                : 'border border-white/10 bg-[#06070A] text-[#9CA3AF] hover:border-white/25 hover:text-white'
            }`}
            aria-label={zoomEnabled ? 'Disable 3D mouse wheel zoom' : 'Enable 3D mouse wheel zoom'}
          >
            {zoomEnabled ? (
              <ZoomOut className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <ZoomIn className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => resetCamFnRef.current?.()}
            title="Reset camera angle"
            aria-label="Reset 3D camera"
            className="inline-flex items-center rounded-full border border-white/10 bg-[#06070A] px-2 py-1 text-[#9CA3AF] transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Contained Dark-Grid 3D WebGL Stage matching CMM Chamber dimensions */}
      <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#06070A] bg-precision-grid sm:h-[360px]">
        {webglReady ? (
          <div
            ref={stageWrapperRef}
            className="h-full w-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D BFW Omega Duo Twin Spindle VMC model"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center text-xs text-[#9CA3AF]">
            3D WebGL viewport unavailable on this device.
          </div>
        )}

        {/* Blueprint Technical Callouts SVG Overlay (Chapter 02 / CAD Mode) */}
        <svg
          ref={bpOverlayRef}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 h-full w-full select-none transition-opacity duration-300"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          <g stroke="rgba(225,72,34,0.45)" strokeWidth="2" fill="none">
            <path d="M 48 96 L 48 48 L 96 48" />
            <path d="M 1344 48 L 1392 48 L 1392 96" />
            <path d="M 48 804 L 48 852 L 96 852" />
            <path d="M 1344 852 L 1392 852 L 1392 804" />
          </g>
          <g stroke="#E14822" strokeWidth="2.4" fill="none">
            <polyline points="685,185 550,140 310,140" />
            <polyline points="655,340 500,295 250,295" />
            <polyline points="660,485 505,465 240,465" />
            <polyline points="855,175 975,150 1200,150" />
            <polyline points="860,405 975,380 1200,380" />
            <polyline points="765,610 960,605 1190,605" />
          </g>
          <g fill="#E14822">
            <circle cx="685" cy="185" r="5" />
            <circle cx="655" cy="340" r="5" />
            <circle cx="660" cy="485" r="5" />
            <circle cx="855" cy="175" r="5" />
            <circle cx="860" cy="405" r="5" />
            <circle cx="765" cy="610" r="5" />
          </g>
          <g fontFamily="IBM Plex Mono, monospace" fontSize="22" fontWeight="600" fill="#F3F4F6">
            <text x="64" y="132">DUAL ATC MAGAZINE</text>
            <text x="64" y="287">TWIN Z-SPINDLES</text>
            <text x="64" y="457">700×450 WORKTABLE</text>
            <text x="985" y="142">BFW OMEGA DUO</text>
            <text x="985" y="372">CNC CONSOLE</text>
            <text x="985" y="597">CAST-IRON BED</text>
          </g>
        </svg>

        {/* Compact Modular Legend HUD inside Stage (visible on 01 MODULAR) */}
        {activeChapter === 'modular' && (
          <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[205px] rounded-xl border border-white/10 bg-[#06070A]/90 p-2.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2 font-[var(--font-mono)] text-[9.5px] text-[#9CA3AF]">
              <span>14 MODULES</span>
              <span className="text-[#E14822]">EXPLODED</span>
            </div>
            <ul className="mt-1.5 space-y-1 text-[10px]">
              {MODULAR_MODULES.map((m) => (
                <li key={m.name} className="flex items-center justify-between gap-2 text-[#D1D5DB]">
                  <span className="truncate">{m.name}</span>
                  <span className="font-[var(--font-mono)] text-[#9CA3AF]">{m.spec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Drag-to-orbit subtle badge */}
        <span className="pointer-events-none absolute bottom-2 right-2.5 rounded-full border border-white/10 bg-[#06070A]/80 px-2.5 py-0.5 font-[var(--font-mono)] text-[9.5px] text-[#9CA3AF]">
          DRAG TO ORBIT
        </span>
      </div>

      {/* Assembly Timeline Scrubber */}
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#06070A] px-3 py-2">
        <span className="font-[var(--font-mono)] text-[9.5px] tracking-wider text-[#9CA3AF]">
          STAGE
        </span>
        <input
          ref={scrubberRef}
          type="range"
          min={0}
          max={1000}
          defaultValue={Math.round(CHAPTER_PROGRESS.reveal * 1000)}
          aria-label="VMC assembly and machining sequence scrubber"
          onChange={(e) => {
            setAutoCycle(false);
            autoCycleRef.current = false;
            targetProgressRef.current = Number(e.target.value) / 1000;
          }}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-[#E14822]"
        />
        <span
          ref={pctReadoutRef}
          className="w-9 text-right font-[var(--font-mono)] text-[10.5px] font-medium text-white tabular-nums"
        >
          94%
        </span>
      </div>

      {/* Live Twin-Spindle Telemetry Grid matching the Quality Lab card telemetry style */}
      <dl className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
          <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">X-AXIS TABLE</dt>
          <dd
            ref={xReadoutRef}
            className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-white tabular-nums"
          >
            350.00 mm
          </dd>
        </div>
        <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
          <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">Y-AXIS TABLE</dt>
          <dd
            ref={yReadoutRef}
            className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-white tabular-nums"
          >
            225.00 mm
          </dd>
        </div>
        <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
          <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">Z1 / Z2 STROKE</dt>
          <dd
            ref={zReadoutRef}
            className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-[#D1D5DB] tabular-nums"
          >
            165.0 / 140.0 mm
          </dd>
        </div>
        <div className="rounded-xl bg-[#06070A] px-3.5 py-2.5">
          <dt className="font-[var(--font-mono)] text-[10px] text-[#9CA3AF]">TWIN SPINDLE</dt>
          <dd className="mt-0.5 font-[var(--font-mono)] text-sm font-medium text-[#E14822] tabular-nums">
            12,000 RPM
          </dd>
        </div>
      </dl>
    </div>
  );
};
