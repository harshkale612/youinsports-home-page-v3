import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Euler,
  FrontSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  NormalBlending,
  PerspectiveCamera,
  PMREMGenerator,
  Points,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
  type Side,
  type Texture,
} from "three";

import { drawFaceMaps, drawRibbon, type FaceSide } from "@/scenes/medal/medal-art";
import { getTheme, type Theme } from "@/theme/theme";

/** Where the medal hangs, from the page's layout: its centre and radius, in CSS pixels within the canvas. */
export type MedalSlot = { x: number; y: number; radius: number };

const FOV = 26;
const DISTANCE = 12;
const HALF_FOV_TAN = Math.tan((FOV * Math.PI) / 360);
/** The most device pixels drawn a frame: a 1440 × 900 hero at 2×, about. */
const PIXEL_BUDGET = 5.4e6;

/* Proportions, in medal radii. */
const THICKNESS = 0.15;
/** The centre of the loop on top that the ribbon runs through. */
const LOOP_Y = 1.12;
const RIBBON_HALF_WIDTH = 0.2;
/** How far either side of the medal the ribbon's two ends are anchored, high above the screen. */
const RIBBON_SPREAD = 1.15;
/** How far above the top of the screen the ribbon is anchored, so the medal can be lowered from out of sight. */
const ANCHOR_ABOVE = 3.4;
const RIBBON_SEGMENTS = 48;

/** The angle the medal rests at: turned a little, so its rim catches the light. */
const REST_TWIST = -0.34;
/** The furthest it can be wound up, either way, in turns of the ribbon. */
const MAX_WIND = 3 * Math.PI;
const MAX_SPIN = 10;
/** The widest it swings, and how fast it's ever pushed into a swing (radians, and per second). */
const MAX_SWING = 0.1;
const MAX_SWING_PUSH = 0.1;

const GOLD = new Color("#f0bf63");

type Spring = { k: number; c: number };
type State = { x: number; v: number };

/** A damped spring with this period (seconds) and damping ratio. */
function spring(period: number, damping: number): Spring {
  const omega = (2 * Math.PI) / period;
  return { k: omega * omega, c: 2 * damping * omega };
}

/* How the medal moves: sideways on its ribbon, towards and away from the
   viewer, twisting about the ribbon, and up and down as it's lowered. */
const SWING = spring(2.9, 0.12);
const PITCH = spring(2.3, 0.3);
const TWIST = spring(3.4, 0.2);
const LOWER = spring(1.9, 0.66);

function integrate(state: State, goal: number, { k, c }: Spring, dt: number) {
  state.v += (-k * (state.x - goal) - c * state.v) * dt;
  state.x += state.v * dt;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

type RibbonStrip = {
  mesh: Mesh<BufferGeometry, MeshPhysicalMaterial>;
  positions: Float32Array;
  uvs: Float32Array;
  /** -1 runs to the left and passes in front of the loop; 1 runs to the right, behind it. */
  side: -1 | 1;
};

const DUST_VERTEX = /* glsl */ `
  attribute vec4 seed;
  attribute float size;
  uniform float uTime;
  uniform vec2 uOrigin;
  uniform vec2 uSpan;
  uniform float uPixel;
  varying float vAlpha;

  void main() {
    // Each mote rises up the column at its own pace, swaying as it goes.
    float rise = fract(seed.y + uTime * seed.w);
    vec3 p = vec3(
      uOrigin.x + seed.x * uSpan.x + sin(uTime * 0.5 + seed.y * 37.0) * 0.06 * uSpan.x,
      uOrigin.y + rise * uSpan.y,
      seed.z
    );
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = size * uPixel / -view.z;
    float fade = smoothstep(0.0, 0.14, rise) * (1.0 - smoothstep(0.6, 0.94, rise));
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.1 + seed.w * 40.0) + seed.x * 23.0);
    vAlpha = fade * twinkle;
  }
`;

const DUST_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, d);
    gl_FragColor = vec4(uColor, a * a * vAlpha * uOpacity);
    #include <colorspace_fragment>
  }
`;

/**
 * A studio for the gold to reflect. Gold is all reflection, so this is what
 * gives it its colour and contrast: a deep, dark room; a wide softbox in
 * front whose lower edge sits on the horizon, so a face turned to the viewer
 * is bright above and dark below, like a product shot, and the line between
 * moves as it tilts; a big softbox overhead for the rim; warm strips either
 * side and behind; and the brand's orange and blue as narrow strips that
 * glint across it as it turns, rather than tinting it. Rendered once into an
 * environment map.
 */
function createStudio() {
  const scene = new Scene();
  const box = new BoxGeometry(1, 1, 1);
  const materials: Material[] = [];

  const panel = (
    color: number,
    intensity: number,
    position: [number, number, number],
    scale: [number, number, number],
    side: Side = FrontSide,
  ) => {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(intensity), side });
    materials.push(material);
    const mesh = new Mesh(box, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    scene.add(mesh);
  };

  // A warm black: gold multiplies whatever it reflects, and a cool dark
  // turns olive in it.
  panel(0x0e0b08, 1, [0, 0, 0], [26, 18, 26], BackSide);
  // In front, from the horizon up.
  panel(0xfff1df, 3.4, [0, 4.4, 12.6], [22, 8.8, 0.1]);
  // A faint floor bounce, so the lower half of the face keeps its relief.
  panel(0xffe2bf, 0.32, [0, -6, 12.6], [22, 6, 0.1]);
  // Overhead.
  panel(0xfff4e6, 8, [0, 8.6, 1.5], [11, 0.1, 6]);
  // Warm panels on both sides, front and back, for a face that's turned.
  panel(0xffe8cf, 3, [-12.6, 2, 3], [0.1, 7, 4]);
  panel(0xffe4c6, 2.3, [-12.6, 2.5, -6.5], [0.1, 7, 5]);
  panel(0xffe1c2, 2.5, [12.6, 2.5, -6.5], [0.1, 7, 5]);
  panel(0xffe1c2, 1.5, [1, 2, -12.6], [6, 5, 0.1]);
  // The brand's colours, as narrow glints.
  panel(0xf06b28, 4.2, [12.6, 0.5, 1.5], [0.1, 9, 1.2]);
  panel(0x2c8fe3, 1.8, [-8, 2, -12.6], [2.6, 5, 0.1]);

  return {
    scene,
    dispose() {
      box.dispose();
      materials.forEach((material) => material.dispose());
    },
  };
}

/**
 * The Foundation hero's medal: a struck gold medal on a ribbon in the
 * brand's stripes, hanging in its own light.
 *
 * It's lowered into view from above the page, turning as it comes, and
 * settles into a slow sway. It can be spun by dragging (or swiping) across
 * it, brushing past it with the pointer sets it turning, and scrolling gives
 * it a little bounce. Every movement is a damped spring, so it always comes
 * back to rest facing the viewer, and the ribbon twists and untwists with it.
 *
 * The page decides where it hangs (`setSlot`): the scene fits the medal to
 * that circle, whatever the canvas's size. With reduced motion it's drawn
 * once, at rest, and redrawn only when the layout or theme changes.
 */
export class MedalScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(FOV, 1, 0.1, 80);
  private environment: Texture;
  private textures: Texture[] = [];

  private medal = new Group();
  /** The medal's surfaces, for telling whether a pointer is over it. */
  private parts: Mesh[] = [];
  private ribbons: RibbonStrip[] = [];
  private dust: Points<BufferGeometry, ShaderMaterial>;
  private raycaster = new Raycaster();
  private pointerNdc = new Vector2();

  /* Layout, in world units at the medal's depth. */
  private width = 1;
  private height = 1;
  private unitsPerPixel = 0.01;
  private slot: MedalSlot | null = null;
  private rest = new Vector3();
  private size = 1;
  private anchorY = 4;

  /* Motion. Swing and pitch are angles about the anchor; twist is about the
     ribbon; lowered is how far below its resting height the medal hangs. */
  private swing: State = { x: 0, v: 0 };
  private pitch: State = { x: 0, v: 0 };
  private twist: State = { x: REST_TWIST, v: 0 };
  private lowered: State = { x: 0, v: 0 };
  private entrancePending: boolean;
  private grabbed: { lastX: number; lastTime: number; velocity: number } | null = null;
  private lastHover: { x: number; y: number } | null = null;
  private parallax = { x: 0, y: 0, goalX: 0, goalY: 0 };

  private time = 0;
  private frame = 0;
  private last = 0;
  private ready = false;
  private theme: Theme | null = null;

  /* Scratch, so a frame allocates nothing. */
  private euler = new Euler();
  private quaternion = new Quaternion();
  private v1 = new Vector3();
  private v2 = new Vector3();
  private anchor = new Vector3();
  private end = new Vector3();
  private c1 = new Vector3();
  private c2 = new Vector3();
  private d0 = new Vector3();
  private d1 = new Vector3();
  private d2 = new Vector3();
  private point = new Vector3();
  private previous = new Vector3();
  private tangent = new Vector3();
  private across = new Vector3();
  private normal = new Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    private options: {
      reducedMotion: boolean;
      /** The display face's CSS `font-family`, for the lettering on the medal. */
      fontFamily: string;
      /** "low" on small screens: smaller textures, less dust. */
      detail: "high" | "low";
      onReady?: () => void;
    },
  ) {
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = NeutralToneMapping;

    const pmrem = new PMREMGenerator(this.renderer);
    const studio = createStudio();
    this.environment = pmrem.fromScene(studio.scene, 0.03).texture;
    studio.dispose();
    pmrem.dispose();
    this.scene.environment = this.environment;

    this.addLights();
    this.createMedal();
    this.createRibbons();
    this.dust = this.createDust();
    this.scene.add(this.medal, this.dust);

    this.entrancePending = !options.reducedMotion;
  }

  // -- Driving it from the page -------------------------------------------

  resize(width: number, height: number) {
    if (width === 0 || height === 0) return;
    this.width = width;
    this.height = height;
    // The canvas spans the whole hero, so cap the pixels drawn each frame:
    // full sharpness on a laptop, a little less on a big high-density screen.
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2, Math.sqrt(PIXEL_BUDGET / (width * height))));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.layout();
  }

  /** Where the medal hangs, from the page's layout. */
  setSlot(slot: MedalSlot) {
    this.slot = slot;
    this.layout();
  }

  setRunning(running: boolean) {
    const run = running && !this.options.reducedMotion;
    if (run && !this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.loop);
    } else if (!run && this.frame) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
    }
  }

  /** Redraws a still frame, e.g. after the theme changes while nothing is animating. */
  redraw() {
    if (!this.frame) this.render();
  }

  /** Whether the pointer, in CSS pixels within the canvas, is over the medal. */
  hits(x: number, y: number) {
    if (!this.slot) return false;
    this.pointerNdc.set((x / this.width) * 2 - 1, 1 - (y / this.height) * 2);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    return this.raycaster.intersectObjects(this.parts, false).length > 0;
  }

  /**
   * A pointer moving over the hero: the view leans towards it a little, and
   * brushing across the medal sets it turning, the way a hand passing a
   * hanging medal would.
   */
  hover(x: number, y: number) {
    this.parallax.goalX = (x / this.width) * 2 - 1;
    this.parallax.goalY = (y / this.height) * 2 - 1;

    const previous = this.lastHover;
    this.lastHover = { x, y };
    if (!previous || this.grabbed || this.options.reducedMotion) return;

    const dx = x - previous.x;
    // A jump (the pointer leaving and re-entering) isn't a brush.
    if (Math.abs(dx) > 140 || !this.slot) return;
    const center = this.screenCenter();
    const radius = this.size / this.unitsPerPixel;
    if (Math.hypot(x - center.x, y - center.y) > radius * 1.05) return;

    this.twist.v = clamp(this.twist.v + (dx / radius) * 1.3, -MAX_SPIN, MAX_SPIN);
    this.push(dx * this.unitsPerPixel * 0.03);
  }

  /** The pointer leaving the hero. */
  leave() {
    this.lastHover = null;
    this.parallax.goalX = 0;
    this.parallax.goalY = 0;
  }

  /** Starts a drag if the pointer is over the medal. Returns whether it was. */
  grab(x: number, y: number) {
    if (this.options.reducedMotion || !this.hits(x, y)) return false;
    this.grabbed = { lastX: x, lastTime: performance.now(), velocity: 0 };
    this.twist.v = 0;
    return true;
  }

  /** Turns the medal with the drag: across its radius turns it about three-quarters of a right angle. */
  drag(x: number) {
    const grab = this.grabbed;
    if (!grab) return;
    const now = performance.now();
    const dx = x - grab.lastX;
    const radius = this.size / this.unitsPerPixel;
    const turn = (dx / radius) * 1.3;
    this.twist.x = clamp(this.twist.x + turn, REST_TWIST - MAX_WIND, REST_TWIST + MAX_WIND);
    const dt = Math.max((now - grab.lastTime) / 1000, 1 / 240);
    grab.velocity = grab.velocity * 0.55 + (turn / dt) * 0.45;
    grab.lastX = x;
    grab.lastTime = now;
  }

  /**
   * Lets go. A flick carries on spinning, and sets it swaying a little the
   * way it was thrown; a drag that had stopped doesn't.
   */
  release() {
    const grab = this.grabbed;
    if (!grab) return;
    const held = performance.now() - grab.lastTime > 90;
    const spin = held ? 0 : clamp(grab.velocity, -MAX_SPIN, MAX_SPIN);
    this.twist.v = spin;
    this.push(spin * 0.012);
    this.grabbed = null;
  }

  /** Pushes it into a swing, never harder than `MAX_SWING_PUSH`. */
  private push(velocity: number) {
    this.swing.v = clamp(this.swing.v + velocity, -MAX_SWING_PUSH, MAX_SWING_PUSH);
  }

  /** The page scrolled by this many pixels: the medal bobs on its ribbon. */
  nudge(pixels: number) {
    if (this.options.reducedMotion || !this.frame) return;
    const step = clamp(pixels, -90, 90);
    this.lowered.v += step * this.unitsPerPixel * 1.4;
    this.pitch.v += step * 0.0022;
  }

  dispose() {
    this.setRunning(false);
    this.scene.traverse((object) => {
      if (object instanceof Mesh || object instanceof Points) {
        object.geometry.dispose();
        const materials: Material[] = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      }
    });
    this.textures.forEach((texture) => texture.dispose());
    this.environment.dispose();
    this.renderer.dispose();
  }

  // -- Construction -------------------------------------------------------

  private addLights() {
    // Sharp highlights to go with the studio's broad reflections, and rim
    // light on the ribbon: a warm key from the upper left, the brand's
    // orange and blue from behind.
    const key = new DirectionalLight(0xfff2e2, 2.2);
    key.position.set(-3.5, 6, 7);
    const orange = new DirectionalLight(0xf06b28, 2.4);
    orange.position.set(6.5, 1, -4);
    const blue = new DirectionalLight(0x2c8fe3, 2.6);
    blue.position.set(-6.5, 2.5, -3.5);
    this.scene.add(key, orange, blue);
  }

  private createMedal() {
    const anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    const size = this.options.detail === "high" ? 1024 : 640;

    const gold = new MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.2 });
    const struck = (side: FaceSide) => {
      const maps = drawFaceMaps(side, this.options.fontFamily, size);
      const normalMap = new CanvasTexture(maps.normal);
      const roughnessMap = new CanvasTexture(maps.roughness);
      for (const texture of [normalMap, roughnessMap]) {
        texture.anisotropy = anisotropy;
        this.textures.push(texture);
      }
      // `roughness` scales the map, so 1 takes the map's values as they are.
      return new MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 1, roughnessMap, normalMap });
    };

    const faceGeometry = new CircleGeometry(0.985, 128);
    const front = new Mesh(faceGeometry, struck("front"));
    front.position.z = THICKNESS / 2;
    const back = new Mesh(faceGeometry, struck("back"));
    back.rotation.y = Math.PI;
    back.position.z = -THICKNESS / 2;

    const edge = new Mesh(new CylinderGeometry(1, 1, THICKNESS, 160, 1, true), gold);
    edge.rotation.x = Math.PI / 2;

    // A raised, rounded rim on each face.
    const rimGeometry = new TorusGeometry(0.945, 0.055, 20, 160);
    const rimFront = new Mesh(rimGeometry, gold);
    rimFront.position.z = THICKNESS / 2;
    const rimBack = new Mesh(rimGeometry, gold);
    rimBack.position.z = -THICKNESS / 2;

    const loop = new Mesh(new TorusGeometry(0.13, 0.038, 16, 48), gold);
    loop.position.y = LOOP_Y;

    this.medal.add(front, back, edge, rimFront, rimBack, loop);
    this.parts.push(front, back, edge, rimFront, rimBack);
  }

  private createRibbons() {
    const weave = new CanvasTexture(drawRibbon());
    weave.colorSpace = SRGBColorSpace;
    weave.wrapT = RepeatWrapping;
    weave.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.textures.push(weave);

    const material = new MeshPhysicalMaterial({
      map: weave,
      roughness: 0.6,
      sheen: 1,
      sheenRoughness: 0.42,
      sheenColor: new Color(0xffe0c8),
      side: DoubleSide,
    });

    const index: number[] = [];
    for (let i = 0; i < RIBBON_SEGMENTS; i++) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }

    for (const side of [-1, 1] as const) {
      const vertices = (RIBBON_SEGMENTS + 1) * 2;
      const positions = new Float32Array(vertices * 3);
      const uvs = new Float32Array(vertices * 2);
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(positions, 3));
      geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
      geometry.setIndex(index);
      const mesh = new Mesh(geometry, material);
      // Rebuilt every frame, so its bounds are never stale enough to cull.
      mesh.frustumCulled = false;
      this.scene.add(mesh);
      this.ribbons.push({ mesh, positions, uvs, side });
    }
  }

  /** Motes of gold dust rising through the light around the medal. */
  private createDust() {
    const count = this.options.detail === "high" ? 150 : 70;
    const seeds = new Float32Array(count * 4);
    const sizes = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Gathered about the medal's column, thinning out to either side.
      const spread = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
      seeds[i * 4] = spread * 1.25;
      seeds[i * 4 + 1] = Math.random();
      seeds[i * 4 + 2] = -2.6 + Math.random() * 3.8;
      seeds[i * 4 + 3] = 0.014 + Math.random() * 0.03;
      sizes[i] = 0.016 + Math.random() ** 2 * 0.05;
    }
    const geometry = new BufferGeometry();
    // Unused by the shader, but it's what three.js counts the points by.
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("seed", new BufferAttribute(seeds, 4));
    geometry.setAttribute("size", new BufferAttribute(sizes, 1));

    const material = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uOrigin: { value: new Vector2() },
        uSpan: { value: new Vector2(1, 1) },
        uPixel: { value: 1 },
        uColor: { value: new Color() },
        uOpacity: { value: 1 },
      },
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    const points = new Points(geometry, material);
    points.frustumCulled = false;
    return points;
  }

  private applyTheme(theme: Theme) {
    if (theme === this.theme) return;
    this.theme = theme;
    const dark = theme === "dark";

    // By night the dust glows; by day it's warm specks on paper, where
    // glowing would vanish.
    const dust = this.dust.material;
    dust.blending = dark ? AdditiveBlending : NormalBlending;
    dust.uniforms.uColor.value.set(dark ? 0xffd08a : 0xb8661f);
    dust.uniforms.uOpacity.value = dark ? 0.95 : 0.5;
    dust.needsUpdate = true;

    this.scene.environmentIntensity = dark ? 1 : 1.12;
    this.renderer.toneMappingExposure = dark ? 1 : 1.04;
  }

  // -- Layout -------------------------------------------------------------

  /** Fits the medal to its slot: world units per pixel at its depth, its centre, its radius. */
  private layout() {
    const slot = this.slot;
    if (!slot) return;
    this.camera.updateProjectionMatrix();

    const visible = 2 * DISTANCE * HALF_FOV_TAN;
    const upp = visible / this.height;
    this.unitsPerPixel = upp;
    this.rest.set((slot.x - this.width / 2) * upp, (this.height / 2 - slot.y) * upp, 0);
    this.size = slot.radius * upp;
    this.anchorY = visible / 2 + ANCHOR_ABOVE * this.size;

    const dust = this.dust.material.uniforms;
    dust.uOrigin.value.set(this.rest.x, -visible / 2);
    dust.uSpan.value.set(this.size * 2.3, visible);
    dust.uPixel.value = (this.height * this.renderer.getPixelRatio()) / (2 * HALF_FOV_TAN);

    // The entrance starts from just above the top of the screen, turned to
    // show its edge, and swinging a little.
    if (this.entrancePending) {
      this.entrancePending = false;
      const clear = visible / 2 + 0.15 * this.size;
      this.lowered.x = -(clear - (this.rest.y - this.size));
      this.twist.x = REST_TWIST + 1.9;
      this.swing.x = -0.05;
    }

    if (!this.frame) this.render();
    if (this.options.reducedMotion && !this.ready) {
      this.ready = true;
      this.options.onReady?.();
    }
  }

  /** The medal's centre on screen, in CSS pixels. */
  private screenCenter() {
    const p = this.v1.copy(this.medal.position).project(this.camera);
    return { x: ((p.x + 1) / 2) * this.width, y: ((1 - p.y) / 2) * this.height };
  }

  // -- Frame --------------------------------------------------------------

  private loop = (now: number) => {
    this.frame = requestAnimationFrame(this.loop);
    const dt = Math.min((now - this.last) / 1000, 1 / 20);
    this.last = now;
    this.time += dt;
    this.update(dt);
    this.render();
    if (!this.ready) {
      this.ready = true;
      this.options.onReady?.();
    }
  };

  private update(dt: number) {
    const t = this.time;
    // At rest it isn't quite still: it drifts as if in moving air.
    const twistGoal = REST_TWIST + 0.28 * Math.sin(t * 0.21) + 0.07 * Math.sin(t * 0.63 + 1.1);
    const swingGoal = 0.016 * Math.sin(t * 0.33 + 0.4) + 0.006 * Math.sin(t * 0.91);
    const pitchGoal = 0.05 * Math.sin(t * 0.27 + 2);

    const steps = Math.ceil(dt * 240);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      integrate(this.swing, swingGoal, SWING, h);
      this.swing.x = clamp(this.swing.x, -MAX_SWING, MAX_SWING);
      integrate(this.pitch, pitchGoal, PITCH, h);
      integrate(this.lowered, 0, LOWER, h);
      if (!this.grabbed) {
        integrate(this.twist, twistGoal, TWIST, h);
        this.twist.x = clamp(this.twist.x, REST_TWIST - MAX_WIND, REST_TWIST + MAX_WIND);
      }
    }

    const ease = 1 - Math.exp(-dt * 2.4);
    this.parallax.x += (this.parallax.goalX - this.parallax.x) * ease;
    this.parallax.y += (this.parallax.goalY - this.parallax.y) * ease;
    this.dust.material.uniforms.uTime.value = t;
  }

  private render() {
    if (!this.slot) return;
    this.applyTheme(getTheme());
    this.poseMedal();
    this.updateRibbons();

    // The view leans with the pointer. The image is shifted back by the same
    // amount at the medal's depth, so the medal holds its place on the page
    // while the dust in front of and behind it moves past.
    const lean = this.options.reducedMotion ? 0 : 1;
    const cx = this.parallax.x * 0.2 * lean;
    const cy = -this.parallax.y * 0.13 * lean;
    this.camera.position.set(cx, cy, DISTANCE);
    this.camera.lookAt(cx, cy, 0);
    this.camera.setViewOffset(
      this.width,
      this.height,
      -cx / this.unitsPerPixel,
      cy / this.unitsPerPixel,
      this.width,
      this.height,
    );

    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Hangs the medal from its anchor: the swing and pitch tilt the line down
   * to the loop, the medal turns about that line, and `lowered` lengthens it.
   */
  private poseMedal() {
    const length = this.anchorY - (this.rest.y + LOOP_Y * this.size);
    this.quaternion.setFromEuler(this.euler.set(this.pitch.x, 0, this.swing.x, "ZXY"));
    const down = this.v1.set(0, -1, 0).applyQuaternion(this.quaternion);
    const loop = this.v2.set(this.rest.x, this.anchorY, 0).addScaledVector(down, length + this.lowered.x);

    this.medal.quaternion.setFromEuler(this.euler.set(this.pitch.x, this.twist.x, this.swing.x, "ZXY"));
    this.medal.scale.setScalar(this.size);
    // The loop sits LOOP_Y radii up the medal's own axis; the twist doesn't move it.
    this.medal.position.copy(loop).addScaledVector(down, LOOP_Y * this.size);
    this.medal.updateMatrixWorld();
  }

  /**
   * Rebuilds the ribbon's two strips: each runs from its anchor, high above
   * the screen, down into the loop. It starts out flat to the viewer and
   * twists along its length to meet the medal's turn at the bottom, and
   * gathers narrower where it goes through the loop.
   */
  private updateRibbons() {
    const up = this.v1.set(0, 1, 0).applyQuaternion(this.medal.quaternion);
    const halfWidth = RIBBON_HALF_WIDTH * this.size;
    // A twist about the ribbon (pointing down) is the opposite turn to the medal's about +y.
    const totalTwist = -this.twist.x;

    for (const strip of this.ribbons) {
      const { side, positions, uvs } = strip;
      this.anchor.set(this.rest.x + side * RIBBON_SPREAD * this.size, this.anchorY, side * 0.02);
      // The left strip passes in front of the loop, the right one behind.
      this.medal.localToWorld(this.end.set(side * 0.04, LOOP_Y - 0.02, -side * 0.05));
      const span = this.anchor.distanceTo(this.end);
      this.c1.copy(this.anchor).add(this.v2.set(0, -0.36 * span, 0));
      this.c2.copy(this.end).addScaledVector(up, 0.3 * span);
      this.d0.subVectors(this.c1, this.anchor);
      this.d1.subVectors(this.c2, this.c1);
      this.d2.subVectors(this.end, this.c2);

      let along = 0;
      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const s = i / RIBBON_SEGMENTS;
        const u = 1 - s;
        this.point
          .copy(this.anchor)
          .multiplyScalar(u * u * u)
          .addScaledVector(this.c1, 3 * u * u * s)
          .addScaledVector(this.c2, 3 * u * s * s)
          .addScaledVector(this.end, s * s * s);
        this.tangent
          .copy(this.d0)
          .multiplyScalar(3 * u * u)
          .addScaledVector(this.d1, 6 * u * s)
          .addScaledVector(this.d2, 3 * s * s)
          .normalize();

        // Flat to the viewer, then turned about the ribbon by its share of the twist.
        this.across.set(1, 0, 0).addScaledVector(this.tangent, -this.tangent.x).normalize();
        this.normal.crossVectors(this.tangent, this.across);
        const angle = totalTwist * s;
        this.across.multiplyScalar(Math.cos(angle)).addScaledVector(this.normal, Math.sin(angle));

        const gather = s > 0.86 ? 1 - ((s - 0.86) / 0.14) * 0.45 : 1;
        const w = halfWidth * gather;
        const o = i * 6;
        positions[o] = this.point.x - this.across.x * w;
        positions[o + 1] = this.point.y - this.across.y * w;
        positions[o + 2] = this.point.z - this.across.z * w;
        positions[o + 3] = this.point.x + this.across.x * w;
        positions[o + 4] = this.point.y + this.across.y * w;
        positions[o + 5] = this.point.z + this.across.z * w;

        if (i > 0) along += this.point.distanceTo(this.previous);
        this.previous.copy(this.point);
        // The weave repeats along the ribbon at a fixed pitch, however long it hangs.
        const v = along / (halfWidth * 0.5);
        const t = i * 4;
        uvs[t] = 0;
        uvs[t + 1] = v;
        uvs[t + 2] = 1;
        uvs[t + 3] = v;
      }

      const geometry = strip.mesh.geometry;
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.uv.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  }
}
