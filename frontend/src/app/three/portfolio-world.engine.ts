import * as THREE from 'three';
import { HobbyStop, Project, QualityTier, SkillsPayload, WorldMode } from '../models/portfolio.models';
import { AvatarRig, buildSailboat, buildSaubanAvatar } from './avatar-builder';

export interface EngineCallbacks {
  onNearestIsland: (project: Project | null, distance: number) => void;
  onDockProject: (project: Project | null) => void;
  onRadarUpdate: (state: { x: number; z: number; yaw: number }) => void;
  onAutopilotDone: (targetLabel: string | null) => void;
  onFoundHobby: (hobby: HobbyStop) => void;
  onRequestWorldChange: (world: WorldMode) => void;
  onRequestContact: () => void;
  onSelectSkill?: (skillName: string, category: string) => void;
}

function makeSignTexture(title: string, badge: string, bg: string, fg = '#23252a'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#fbf9f4';
  ctx.fillRect(0, 0, 512, 192);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 56);
  ctx.strokeStyle = '#23252a';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 498, 178);

  const badgeText = badge.toUpperCase();
  ctx.fillStyle = bg.toLowerCase() === '#edb32a' ? '#23252a' : '#fbf9f4';
  ctx.textAlign = 'center';
  let badgeFont = 26;
  ctx.font = `900 ${badgeFont}px Arial Black, sans-serif`;
  while (badgeFont > 16 && ctx.measureText(badgeText).width > 460) {
    badgeFont -= 2;
    ctx.font = `900 ${badgeFont}px Arial Black, sans-serif`;
  }
  ctx.fillText(badgeText, 256, 39);

  ctx.fillStyle = fg;
  let titleFont = 40;
  ctx.font = `900 ${titleFont}px Arial Black, sans-serif`;
  while (titleFont > 20 && ctx.measureText(title).width > 456) {
    titleFont -= 2;
    ctx.font = `900 ${titleFont}px Arial Black, sans-serif`;
  }
  ctx.fillText(title, 256, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLabelSprite(text: string, bg: string, textColor = '#fbf9f4', scaleX = 3.8, scaleY = 1.12): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 148;
  const ctx = canvas.getContext('2d')!;

  // Shadow
  ctx.fillStyle = '#23252a';
  ctx.beginPath();
  ctx.roundRect(18, 20, 480, 112, 54);
  ctx.fill();

  // Pill body
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#23252a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(10, 12, 480, 112, 54);
  ctx.fill();
  ctx.stroke();

  const resolvedTextColor = bg.toLowerCase() === '#edb32a' ? '#23252a' : textColor;
  ctx.fillStyle = resolvedTextColor;
  let fontSize = 40;
  ctx.font = `900 ${fontSize}px Arial Black, Segoe UI Black, sans-serif`;
  while (fontSize > 22 && ctx.measureText(text).width > 420) {
    fontSize -= 2;
    ctx.font = `900 ${fontSize}px Arial Black, Segoe UI Black, sans-serif`;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 250, 70);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scaleX, scaleY, 1);
  return sprite;
}

export class PortfolioWorldEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private rafId: number | null = null;
  private clock = new THREE.Clock();
  private disposed = false;

  private mode: WorldMode = 'works';
  private active = false;
  private quality: QualityTier = 'high';

  private keys = new Set<string>();
  private virtualInput = { x: 0, y: 0 };

  // Boat & player state (Works world)
  private boatGroup!: THREE.Group;
  private sailMesh!: THREE.Mesh;
  private boatAvatar!: AvatarRig;
  private oceanMesh!: THREE.Mesh;
  private wakeParticles: { mesh: THREE.Mesh; life: number }[] = [];
  private clouds: THREE.Group[] = [];
  private boatState = { x: 0, z: 6, yaw: Math.PI, speed: 0 };
  private autopilotTarget: { x: number; z: number; label: string; kind: 'project' | 'skills' | 'hobbies' | 'contact'; project?: Project } | null = null;
  private lastDockedSlug: string | null = null;
  private islandMeshes: { project: Project; group: THREE.Group }[] = [];

  // Skills underwater state
  private swimmerAvatar!: AvatarRig;
  private bubbles: THREE.Mesh[] = [];
  private jellyfish: { group: THREE.Group; phase: number; baseY: number; name: string; category: string }[] = [];
  private kelpStalks: THREE.Mesh[] = [];
  private swimState = { x: 0, y: 0, z: 8, yaw: Math.PI };

  // Hobbies promenade state
  private walkerAvatar!: AvatarRig;
  private walkState = { x: 0, z: 18, yaw: Math.PI };
  private hobbyMeshes: { hobby: HobbyStop; group: THREE.Group; ring: THREE.Mesh }[] = [];
  private foundIds = new Set<string>();
  private hobbyAutopilot: HobbyStop | null = null;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();

  private readonly onKeyDown = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    this.keys.add(e.key.toLowerCase());
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase()) && this.active) {
      e.preventDefault();
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.key.toLowerCase());
  };

  private readonly onResize = () => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private readonly onCanvasClick = (e: MouseEvent) => {
    if (!this.active || this.mode !== 'works') return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    for (const item of this.islandMeshes) {
      const hits = this.raycaster.intersectObject(item.group, true);
      if (hits.length > 0) {
        this.sailToProject(item.project);
        return;
      }
    }
  };

  constructor(
    private container: HTMLElement,
    private projects: Project[],
    private skills: SkillsPayload,
    private hobbies: HobbyStop[],
    private callbacks: EngineCallbacks
  ) {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(56, w / h, 0.2, 280);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('resize', this.onResize);
    this.renderer.domElement.addEventListener('click', this.onCanvasClick);

    this.buildWorld('works');
    this.animate();
  }

  setActive(active: boolean): void {
    this.active = active;
  }

  setQuality(tier: QualityTier): void {
    this.quality = tier;
    const pr = tier === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : tier === 'medium' ? 1.25 : 0.9;
    this.renderer.setPixelRatio(pr);
    this.renderer.shadowMap.enabled = tier !== 'low';
  }

  setVirtualInput(x: number, y: number): void {
    this.virtualInput.x = x;
    this.virtualInput.y = y;
  }

  switchWorld(world: WorldMode): void {
    if (this.mode === world) return;
    this.mode = world;
    this.autopilotTarget = null;
    this.hobbyAutopilot = null;
    this.lastDockedSlug = null;
    this.callbacks.onDockProject(null);
    this.buildWorld(world);
  }

  sailToProject(project: Project): void {
    this.active = true;
    this.autopilotTarget = {
      x: project.island.x,
      z: project.island.z + 5.8,
      label: project.shortName,
      kind: 'project',
      project
    };
  }

  sailToNode(kind: 'skills' | 'hobbies' | 'contact'): void {
    this.active = true;
    const coords = {
      skills: { x: -10, z: -4, label: 'Skills' },
      hobbies: { x: 10, z: -4, label: 'Hobbies' },
      contact: { x: 0, z: -28, label: 'Contact' }
    }[kind];
    this.autopilotTarget = { ...coords, kind };
  }

  goToNextHobby(): void {
    this.active = true;
    const remaining = this.hobbies.filter((h) => !this.foundIds.has(h.id));
    const target = remaining[0] || this.hobbies[0];
    if (target) {
      this.hobbyAutopilot = target;
    }
  }

  private clearScene(): void {
    while (this.scene.children.length > 0) {
      this.scene.remove(this.scene.children[0]);
    }
    this.wakeParticles = [];
    this.clouds = [];
    this.islandMeshes = [];
    this.bubbles = [];
    this.jellyfish = [];
    this.kelpStalks = [];
    this.hobbyMeshes = [];
  }

  private buildWorld(world: WorldMode): void {
    this.clearScene();
    if (world === 'works') {
      this.buildArchipelagoWorld();
    } else if (world === 'skills') {
      this.buildUnderwaterWorld();
    } else {
      this.buildHobbiesWorld();
    }
  }

  // =========================================================================
  // 1. WORKS WORLD — SUNSET ARCHIPELAGO + SAILBOAT
  // =========================================================================
  private buildArchipelagoWorld(): void {
    this.scene.background = new THREE.Color(0xb8d6e6);
    this.scene.fog = new THREE.Fog(0xd8c8be, 46, 130);

    // Warm sunset hemisphere + directional sun matching alessiobiscotto.com/en/
    const hemi = new THREE.HemisphereLight(0xffe7c2, 0x1e5ba8, 1.15);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffcf99, 1.8);
    sun.position.set(-24, 34, -40);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -45;
    sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45;
    sun.shadow.camera.bottom = -45;
    this.scene.add(sun);

    // Glowing sunset horizon dome gradient
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 4;
    skyCanvas.height = 256;
    const sctx = skyCanvas.getContext('2d')!;
    const grad = sctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#7ea8d4');
    grad.addColorStop(0.42, '#a9bedb');
    grad.addColorStop(0.68, '#f4b98c');
    grad.addColorStop(0.84, '#f9ddb0');
    grad.addColorStop(1.0, '#2fb3b4');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 4, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(120, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(skyDome);

    // Vibrant animated turquoise-blue ocean plane
    const oceanGeo = new THREE.PlaneGeometry(220, 220, 48, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x2095b8,
      emissive: 0x0c2e54,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      metalness: 0.18,
      flatShading: true
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    this.oceanMesh.receiveShadow = true;
    this.scene.add(this.oceanMesh);

    // Low-poly clouds
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfff0dd, roughness: 0.9 });
    for (let i = 0; i < 14; i++) {
      const c = new THREE.Group();
      for (let j = 0; j < 3; j++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(2.0 + Math.random() * 1.4, 0), cloudMat);
        puff.position.set((j - 1) * 2.1, Math.random() * 0.6, Math.random() * 0.9);
        puff.scale.y = 0.62;
        c.add(puff);
      }
      const angle = (i / 14) * Math.PI * 2;
      const dist = 42 + (i % 3) * 14;
      c.position.set(Math.cos(angle) * dist, 16 + (i % 4) * 3, Math.sin(angle) * dist);
      this.scene.add(c);
      this.clouds.push(c);
    }

    // Build all project islands
    for (const p of this.projects) {
      const island = this.createProjectIsland(p);
      island.position.set(p.island.x, 0, p.island.z);
      this.scene.add(island);
      this.islandMeshes.push({ project: p, group: island });
    }

    // Special buoys positioned clearly away from the hero camera foreground
    const skillsBuoy = this.createSpecialBuoy('Skills', '#c9342b', '#fbf9f4');
    skillsBuoy.position.set(-10, 0, -4);
    this.scene.add(skillsBuoy);

    const hobbiesBuoy = this.createSpecialBuoy('Hobbies', '#1e5ba8', '#edb32a');
    hobbiesBuoy.position.set(10, 0, -4);
    this.scene.add(hobbiesBuoy);

    const contactBuoy = this.createSpecialBuoy('Contact', '#edb32a', '#23252a');
    contactBuoy.position.set(0, 0, -28);
    this.scene.add(contactBuoy);

    // Build sailboat with custom Sauban avatar
    const built = buildSailboat();
    this.boatGroup = built.boat;
    this.boatAvatar = built.avatar;
    this.sailMesh = built.sail;
    this.boatState = { x: 0, z: 6, yaw: Math.PI, speed: 0 };
    this.boatGroup.position.set(this.boatState.x, 0, this.boatState.z);
    this.boatGroup.rotation.y = this.boatState.yaw;
    this.scene.add(this.boatGroup);

    this.camera.position.set(0, 5.2, 16.5);
    this.camera.lookAt(0, 1.5, -4);
  }

  private createProjectIsland(project: Project): THREE.Group {
    const g = new THREE.Group();

    // Shallow turquoise water halo
    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.8, 0.08, 18),
      new THREE.MeshBasicMaterial({ color: 0x62d9cf, transparent: true, opacity: 0.45 })
    );
    ring.position.y = 0.03;
    g.add(ring);

    // Sandy beach base
    const sand = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.9, 0.72, 12),
      new THREE.MeshStandardMaterial({ color: 0xf2d7a8, roughness: 0.9, flatShading: true })
    );
    sand.position.y = 0.25;
    sand.receiveShadow = true;
    sand.castShadow = true;
    g.add(sand);

    // Emerald grassy mound
    const hill = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 3.8, 1.05, 10),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(project.island.color), roughness: 0.85, flatShading: true })
    );
    hill.position.y = 0.9;
    hill.receiveShadow = true;
    hill.castShadow = true;
    g.add(hill);

    // Unique low-poly building per island style
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xfbf9f4, roughness: 0.75 });
    const roofMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(project.island.roofColor), roughness: 0.6 });
    if (project.island.style === 'lighthouse' || project.island.style === 'tower') {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.9, 2.7, 8), wallMat);
      body.position.set(0, 2.6, -0.3);
      body.castShadow = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.1, 8), roofMat);
      cap.position.set(0, 4.4, -0.3);
      cap.castShadow = true;
      g.add(body, cap);
    } else {
      const house = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 1.8), wallMat);
      house.position.set(0, 2.1, -0.3);
      house.castShadow = true;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.15, 4), roofMat);
      roof.position.set(0, 3.4, -0.3);
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      g.add(house, roof);
    }

    // Palm trees
    for (const [px, pz, rot] of [[-2.1, 0.4, 0.2], [2.2, -0.5, -0.3]] as const) {
      const palm = this.createPalmTree();
      palm.position.set(px, 1.1, pz);
      palm.rotation.z = rot;
      g.add(palm);
    }

    // Wooden signboard displaying project monogram + name
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 1.9, 6),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21 })
    );
    post.position.set(1.5, 1.5, 2.3);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.96, 0.14),
      new THREE.MeshStandardMaterial({
        map: makeSignTexture(project.shortName, project.primaryLanguage, project.badgeColor)
      })
    );
    board.position.set(1.5, 2.25, 2.3);
    board.castShadow = true;
    g.add(post, board);

    // Floating dock badge sprite (smaller & cleaner)
    const label = makeLabelSprite(project.shortName, project.badgeColor, '#fbf9f4', 4.1, 1.2);
    label.position.set(0, 5.7, 0);
    g.add(label);

    return g;
  }

  private createPalmTree(): THREE.Group {
    const p = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.19, 2.6, 6),
      new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.9 })
    );
    trunk.position.y = 1.3;
    trunk.castShadow = true;
    p.add(trunk);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f8c46, roughness: 0.8, flatShading: true });
    for (let i = 0; i < 5; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.6, 4), leafMat);
      leaf.position.set(0, 2.65, 0);
      leaf.rotation.x = Math.PI / 2.2;
      leaf.rotation.z = (i / 5) * Math.PI * 2;
      leaf.translateY(0.55);
      leaf.castShadow = true;
      p.add(leaf);
    }
    return p;
  }

  private createSpecialBuoy(label: string, color: string, textColor: string): THREE.Group {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.72, 0.65, 10),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.5 })
    );
    base.position.y = 0.25;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x23252a })
    );
    pole.position.y = 1.05;
    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.5, 0.75),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(color) })
    );
    flag.position.set(0, 1.55, 0.35);
    const badge = makeLabelSprite(label, color, textColor, 2.7, 0.8);
    badge.position.set(0, 2.55, 0);
    g.add(base, pole, flag, badge);
    return g;
  }

  // =========================================================================
  // 2. SKILLS WORLD — UNDERWATER REEF + GLOWING SKILL JELLYFISH
  // =========================================================================
  private buildUnderwaterWorld(): void {
    this.scene.background = new THREE.Color(0x0f4d78);
    this.scene.fog = new THREE.FogExp2(0x0f4d78, 0.028);

    const hemi = new THREE.HemisphereLight(0x69e2f2, 0x0a2540, 1.5);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xc2f6ff, 1.3);
    key.position.set(8, 22, 10);
    this.scene.add(key);

    // Sandy seabed
    const bed = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 110, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xc2b280, roughness: 0.95, flatShading: true })
    );
    bed.rotation.x = -Math.PI / 2;
    bed.position.y = -7;
    this.scene.add(bed);

    // Swaying kelp stalks
    const kelpMat = new THREE.MeshStandardMaterial({ color: 0x22744a, roughness: 0.8 });
    for (let i = 0; i < 24; i++) {
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.5 + Math.random() * 4.5, 0.14), kelpMat);
      stalk.position.set((Math.random() - 0.5) * 44, -5.0, (Math.random() - 0.5) * 44);
      this.scene.add(stalk);
      this.kelpStalks.push(stalk);
    }

    // Rising bubbles
    const bubbleMat = new THREE.MeshStandardMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.6, roughness: 0.1 });
    for (let i = 0; i < 42; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.12 + Math.random() * 0.18, 8, 8), bubbleMat);
      b.position.set((Math.random() - 0.5) * 34, -6 + Math.random() * 14, (Math.random() - 0.5) * 34);
      this.scene.add(b);
      this.bubbles.push(b);
    }

    // Glowing skill jellyfish arranged in a readable reef semicircle
    const featuredSkills = this.skills.categories.flatMap((c) =>
      c.skills.slice(0, 3).map((s) => ({ ...s, catLabel: c.label }))
    );
    featuredSkills.forEach((skill, idx) => {
      const angle = (idx / featuredSkills.length) * Math.PI * 2;
      const radius = 10 + (idx % 2) * 5.2;
      const group = new THREE.Group();
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.6),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(skill.color),
          emissive: new THREE.Color(skill.color),
          emissiveIntensity: 0.55,
          transparent: true,
          opacity: 0.88
        })
      );
      group.add(dome);
      for (let t = 0; t < 4; t++) {
        const tent = new THREE.Mesh(
          new THREE.CylinderGeometry(0.04, 0.02, 1.3, 6),
          new THREE.MeshBasicMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.7 })
        );
        tent.position.set(Math.cos((t / 4) * Math.PI * 2) * 0.35, -0.65, Math.sin((t / 4) * Math.PI * 2) * 0.35);
        group.add(tent);
      }
      const label = makeLabelSprite(skill.name, '#fbf9f4', '#23252a', 2.45, 0.72);
      label.position.y = 1.3;
      group.add(label);

      const baseY = -1.5 + (idx % 3) * 2.1;
      group.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      this.scene.add(group);
      this.jellyfish.push({ group, phase: idx * 0.7, baseY, name: skill.name, category: skill.catLabel });
    });

    // Floating Experience & Education plaques
    this.skills.plaques.slice(0, 4).forEach((p, idx) => {
      const plaque = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 1.65, 0.25),
        new THREE.MeshStandardMaterial({
          map: makeSignTexture(p.title, `${p.type} · ${p.period}`, p.accentColor)
        })
      );
      const x = (idx - 1.5) * 6.5;
      plaque.position.set(x, 3.2, -9 - (idx % 2) * 3);
      plaque.lookAt(0, 2, 10);
      this.scene.add(plaque);
    });

    // Swimming Sauban avatar with snorkel & mask
    this.swimmerAvatar = buildSaubanAvatar('swim');
    this.swimState = { x: 0, y: 0, z: 7, yaw: Math.PI };
    this.swimmerAvatar.root.position.set(this.swimState.x, this.swimState.y, this.swimState.z);
    this.swimmerAvatar.root.rotation.set(0.35, this.swimState.yaw, 0);
    this.scene.add(this.swimmerAvatar.root);

    this.camera.position.set(0, 2.2, 15.5);
    this.camera.lookAt(0, 0.4, -2);
  }

  // =========================================================================
  // 3. HOBBIES WORLD — WATERFRONT PROMENADE + "SAUBAN 13" JERSEY AVATAR
  // =========================================================================
  private buildHobbiesWorld(): void {
    this.scene.background = new THREE.Color(0xf0c197);
    this.scene.fog = new THREE.Fog(0xeac5a2, 34, 95);

    const hemi = new THREE.HemisphereLight(0xffe9cc, 0x6c655c, 1.25);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffd2a1, 1.65);
    sun.position.set(16, 26, 18);
    sun.castShadow = true;
    this.scene.add(sun);

    // Cobblestone promenade plaza
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(72, 62),
      new THREE.MeshStandardMaterial({ color: 0xded4c3, roughness: 0.92 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Central boulevard road stripe
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 58),
      new THREE.MeshStandardMaterial({ color: 0x454952, roughness: 0.88 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.02;
    this.scene.add(road);

    for (let z = -22; z <= 22; z += 5) {
      const dash = new THREE.Mesh(
        new THREE.PlaneGeometry(0.4, 2.2),
        new THREE.MeshBasicMaterial({ color: 0xe2661b })
      );
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.03, z);
      this.scene.add(dash);
    }

    // Scenic backdrop buildings (warm sandstone & vibrant tech hub accents)
    const palette = [0xd99b66, 0xcaa07b, 0x1e5ba8, 0xe2661b, 0x22744a, 0x8f7a65];
    for (let i = 0; i < 12; i++) {
      const h = 7 + (i % 4) * 3.2;
      const b = new THREE.Mesh(
        new THREE.BoxGeometry(6, h, 5.5),
        new THREE.MeshStandardMaterial({ color: palette[i % palette.length], roughness: 0.82 })
      );
      const side = i % 2 === 0 ? -24 : 24;
      b.position.set(side, h / 2, -20 + Math.floor(i / 2) * 8);
      b.castShadow = true;
      this.scene.add(b);
    }

    // Charming iconic red telephone/coffee kiosk by the dock (nodding to reference site!)
    const booth = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 3.2, 1.7),
      new THREE.MeshStandardMaterial({ color: 0xc9342b, roughness: 0.45 })
    );
    booth.position.set(-4.8, 1.6, 13.5);
    booth.castShadow = true;
    const boothRoof = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xc9342b })
    );
    boothRoof.position.set(-4.8, 3.2, 13.5);
    this.scene.add(booth, boothRoof);

    // 6 Interactive Hobby / Passion Stations
    this.hobbies.forEach((h) => {
      const g = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.6, 2.2, 24),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(h.color), side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;

      const pedestal = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 1.3, 1.6),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(h.color), roughness: 0.6 })
      );
      pedestal.position.y = 0.65;
      pedestal.castShadow = true;

      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 1.2, 0.2),
        new THREE.MeshStandardMaterial({ map: makeSignTexture(h.title, h.badge, h.color) })
      );
      sign.position.y = 2.4;
      sign.castShadow = true;

      const sprite = makeLabelSprite(h.title, h.color, '#fbf9f4', 3.0, 0.88);
      sprite.position.y = 3.7;

      g.add(ring, pedestal, sign, sprite);
      g.position.set(h.x, 0, h.z);
      this.scene.add(g);
      this.hobbyMeshes.push({ hobby: h, group: g, ring });
    });

    // Walking Sauban avatar wearing blue-and-black striped "SAUBAN 13" jersey!
    this.walkerAvatar = buildSaubanAvatar('walk');
    this.walkState = { x: 0, z: 16, yaw: Math.PI };
    this.walkerAvatar.root.position.set(this.walkState.x, 0, this.walkState.z);
    this.walkerAvatar.root.rotation.y = this.walkState.yaw;
    this.scene.add(this.walkerAvatar.root);

    this.camera.position.set(0, 4.6, 23);
    this.camera.lookAt(0, 1.5, 6);
  }

  // =========================================================================
  // ANIMATION LOOP
  // =========================================================================
  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    if (this.mode === 'works') {
      this.updateWorks(dt, t);
    } else if (this.mode === 'skills') {
      this.updateSkills(dt, t);
    } else {
      this.updateHobbies(dt, t);
    }

    this.renderer.render(this.scene, this.camera);
  };

  private readMoveInput(): { forward: number; turn: number; run: boolean } {
    let forward = -this.virtualInput.y;
    let turn = -this.virtualInput.x;
    if (this.keys.has('w') || this.keys.has('arrowup')) forward += 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) forward -= 1;
    if (this.keys.has('a') || this.keys.has('arrowleft')) turn += 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) turn -= 1;
    return {
      forward: Math.max(-1, Math.min(1, forward)),
      turn: Math.max(-1, Math.min(1, turn)),
      run: this.keys.has('shift')
    };
  }

  private updateWorks(dt: number, t: number): void {
    // Gentle animated ocean ripples
    if (this.oceanMesh && this.quality !== 'low') {
      const pos = this.oceanMesh.geometry.attributes['position'] as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        pos.setY(i, Math.sin(x * 0.14 + t * 1.35) * 0.22 + Math.cos(z * 0.12 + t * 1.1) * 0.18);
      }
      pos.needsUpdate = true;
    }

    // Drift clouds
    this.clouds.forEach((c, i) => {
      c.position.x += Math.sin(t * 0.05 + i) * 0.015;
    });

    if (this.active) {
      const input = this.readMoveInput();
      if (input.forward !== 0 || input.turn !== 0) {
        this.autopilotTarget = null;
        this.callbacks.onAutopilotDone(null);
        this.boatState.yaw += input.turn * 1.9 * dt;
        this.boatState.speed += (input.forward * 11.5 - this.boatState.speed) * Math.min(1, dt * 4.5);
      } else if (this.autopilotTarget) {
        const dx = this.autopilotTarget.x - this.boatState.x;
        const dz = this.autopilotTarget.z - this.boatState.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.3) {
          const done = this.autopilotTarget;
          this.autopilotTarget = null;
          this.boatState.speed = 0;
          this.callbacks.onAutopilotDone(null);
          if (done.kind === 'project' && done.project) {
            this.lastDockedSlug = done.project.slug;
            this.callbacks.onDockProject(done.project);
          } else if (done.kind === 'skills') {
            this.callbacks.onRequestWorldChange('skills');
          } else if (done.kind === 'hobbies') {
            this.callbacks.onRequestWorldChange('hobbies');
          } else if (done.kind === 'contact') {
            this.callbacks.onRequestContact();
          }
        } else {
          const targetYaw = Math.atan2(dx, dz);
          let diff = targetYaw - this.boatState.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.boatState.yaw += diff * Math.min(1, dt * 3.8);
          this.boatState.speed += (12.5 - this.boatState.speed) * Math.min(1, dt * 3.5);
        }
      } else {
        this.boatState.speed *= Math.max(0, 1 - dt * 2.8);
      }

      this.boatState.x = Math.max(-44, Math.min(44, this.boatState.x + Math.sin(this.boatState.yaw) * this.boatState.speed * dt));
      this.boatState.z = Math.max(-46, Math.min(40, this.boatState.z + Math.cos(this.boatState.yaw) * this.boatState.speed * dt));
    }

    // Bobbing boat & billowing sail
    this.boatGroup.position.set(this.boatState.x, Math.sin(t * 2.0) * 0.14, this.boatState.z);
    this.boatGroup.rotation.y = this.boatState.yaw;
    this.boatGroup.rotation.z = Math.sin(t * 1.4) * 0.045;
    this.sailMesh.rotation.y = 0.22 + Math.sin(t * 2.2) * 0.08;

    // Wake foam particles
    if (Math.abs(this.boatState.speed) > 1.2 && Math.random() < 0.35 && this.quality !== 'low') {
      const foam = new THREE.Mesh(
        new THREE.CircleGeometry(0.45, 8),
        new THREE.MeshBasicMaterial({ color: 0xfbf9f4, transparent: true, opacity: 0.55 })
      );
      foam.rotation.x = -Math.PI / 2;
      foam.position.set(
        this.boatState.x - Math.sin(this.boatState.yaw) * 1.6,
        0.09,
        this.boatState.z - Math.cos(this.boatState.yaw) * 1.6
      );
      this.scene.add(foam);
      this.wakeParticles.push({ mesh: foam, life: 1.0 });
    }
    this.wakeParticles = this.wakeParticles.filter((w) => {
      w.life -= dt * 0.9;
      w.mesh.scale.setScalar(1 + (1 - w.life) * 2.1);
      (w.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, w.life * 0.5);
      if (w.life <= 0) {
        this.scene.remove(w.mesh);
        return false;
      }
      return true;
    });

    // Camera follow
    const desiredCam = this.active
      ? new THREE.Vector3(
          this.boatState.x - Math.sin(this.boatState.yaw) * 11.2,
          5.8,
          this.boatState.z - Math.cos(this.boatState.yaw) * 11.2
        )
      : new THREE.Vector3(Math.sin(t * 0.12) * 2.8, 5.2, 17.5);
    this.camera.position.lerp(desiredCam, Math.min(1, dt * 3.2));
    const lookTarget = this.active
      ? new THREE.Vector3(this.boatState.x, 1.4, this.boatState.z)
      : new THREE.Vector3(0, 1.8, -6);
    this.camera.lookAt(lookTarget);

    // Nearest island & compass HUD
    let nearest: Project | null = null;
    let bestDist = Infinity;
    for (const p of this.projects) {
      const d = Math.hypot(p.island.x - this.boatState.x, p.island.z - this.boatState.z);
      if (d < bestDist) {
        bestDist = d;
        nearest = p;
      }
    }
    this.callbacks.onNearestIsland(nearest, Math.max(0, Math.round(bestDist - 5)));
    this.callbacks.onRadarUpdate({ x: this.boatState.x, z: this.boatState.z, yaw: this.boatState.yaw });

    // Auto-dock when close
    if (this.active && !this.autopilotTarget && nearest && bestDist < 7.4) {
      if (this.lastDockedSlug !== nearest.slug) {
        this.lastDockedSlug = nearest.slug;
        this.callbacks.onDockProject(nearest);
      }
    } else if (nearest && bestDist > 10.5 && this.lastDockedSlug === nearest.slug) {
      this.lastDockedSlug = null;
    }
  }

  private updateSkills(dt: number, t: number): void {
    this.kelpStalks.forEach((k, i) => {
      k.rotation.z = Math.sin(t * 1.4 + i) * 0.14;
    });
    this.bubbles.forEach((b) => {
      b.position.y += dt * 1.25;
      if (b.position.y > 7) b.position.y = -6;
    });
    this.jellyfish.forEach((j) => {
      j.group.position.y = j.baseY + Math.sin(t * 1.8 + j.phase) * 0.55;
      j.group.rotation.y = Math.sin(t * 0.5 + j.phase) * 0.25;
    });

    if (this.active) {
      const input = this.readMoveInput();
      this.swimState.yaw += input.turn * 2.1 * dt;
      this.swimState.x = Math.max(-22, Math.min(22, this.swimState.x + Math.sin(this.swimState.yaw) * input.forward * 7.5 * dt));
      this.swimState.z = Math.max(-22, Math.min(22, this.swimState.z + Math.cos(this.swimState.yaw) * input.forward * 7.5 * dt));
    }

    this.swimmerAvatar.root.position.set(this.swimState.x, Math.sin(t * 2.4) * 0.35, this.swimState.z);
    this.swimmerAvatar.root.rotation.y = this.swimState.yaw;
    this.swimmerAvatar.leftLeg.rotation.x = Math.sin(t * 5.0) * 0.4;
    this.swimmerAvatar.rightLeg.rotation.x = -Math.sin(t * 5.0) * 0.4;
    this.swimmerAvatar.leftArm.rotation.x = -0.8 + Math.sin(t * 3.0) * 0.35;
    this.swimmerAvatar.rightArm.rotation.x = -0.8 - Math.sin(t * 3.0) * 0.35;

    const camPos = this.active
      ? new THREE.Vector3(this.swimState.x - Math.sin(this.swimState.yaw) * 9.5, 2.2, this.swimState.z - Math.cos(this.swimState.yaw) * 9.5)
      : new THREE.Vector3(Math.sin(t * 0.16) * 4, 2.5, 19);
    this.camera.position.lerp(camPos, Math.min(1, dt * 3));
    this.camera.lookAt(this.swimState.x, 0.5, this.swimState.z - 2);
  }

  private updateHobbies(dt: number, t: number): void {
    let moving = false;
    if (this.active) {
      const input = this.readMoveInput();
      if (input.forward !== 0 || input.turn !== 0) {
        this.hobbyAutopilot = null;
        const speed = input.run ? 11.5 : 6.8;
        this.walkState.yaw += input.turn * 2.4 * dt;
        this.walkState.x = Math.max(-22, Math.min(22, this.walkState.x + Math.sin(this.walkState.yaw) * input.forward * speed * dt));
        this.walkState.z = Math.max(-22, Math.min(22, this.walkState.z + Math.cos(this.walkState.yaw) * input.forward * speed * dt));
        moving = Math.abs(input.forward) > 0.05;
      } else if (this.hobbyAutopilot) {
        const dx = this.hobbyAutopilot.x - this.walkState.x;
        const dz = this.hobbyAutopilot.z + 2.8 - this.walkState.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.2) {
          this.hobbyAutopilot = null;
        } else {
          const targetYaw = Math.atan2(dx, dz);
          let diff = targetYaw - this.walkState.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.walkState.yaw += diff * Math.min(1, dt * 5);
          this.walkState.x += (dx / dist) * 8.8 * dt;
          this.walkState.z += (dz / dist) * 8.8 * dt;
          moving = true;
        }
      }
    }

    // Check proximity to hobby stops
    for (const h of this.hobbyMeshes) {
      h.ring.rotation.z = t * 0.5;
      const dist = Math.hypot(h.hobby.x - this.walkState.x, h.hobby.z - this.walkState.z);
      if (this.active && dist < 4.0 && !this.foundIds.has(h.hobby.id)) {
        this.foundIds.add(h.hobby.id);
        this.callbacks.onFoundHobby(h.hobby);
      }
    }

    // Walking limb animation
    this.walkerAvatar.root.position.set(this.walkState.x, moving ? Math.abs(Math.sin(t * 10)) * 0.09 : 0, this.walkState.z);
    this.walkerAvatar.root.rotation.y = this.walkState.yaw;
    const swing = moving ? Math.sin(t * 10) * 0.55 : 0;
    this.walkerAvatar.leftLeg.rotation.x = swing;
    this.walkerAvatar.rightLeg.rotation.x = -swing;
    this.walkerAvatar.leftArm.rotation.x = -swing * 0.8;
    this.walkerAvatar.rightArm.rotation.x = swing * 0.8;

    const camPos = this.active
      ? new THREE.Vector3(this.walkState.x - Math.sin(this.walkState.yaw) * 7.8, 4.0, this.walkState.z - Math.cos(this.walkState.yaw) * 7.8)
      : new THREE.Vector3(Math.sin(t * 0.14) * 3.5, 4.8, 24);
    this.camera.position.lerp(camPos, Math.min(1, dt * 3.6));
    this.camera.lookAt(this.walkState.x, 1.8, this.walkState.z - 2);
  }

  dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('resize', this.onResize);
    this.renderer.domElement.removeEventListener('click', this.onCanvasClick);
    this.clearScene();
    this.renderer.dispose();
  }
}
