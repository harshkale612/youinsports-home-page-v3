import { HEART_HANDSHAKE } from "@/scenes/medal/emblem";

/**
 * The medal's artwork, drawn on canvases when the hero's scene starts.
 *
 * Each face is drawn as a relief, a height map in greys, then turned into the
 * normal and roughness maps the gold is rendered with: the design stands
 * proud and polished, the band its lettering sits in is sunk and satin, as
 * on a struck medal. Drawing it, rather than loading images, keeps the hero
 * free of image files and sharp at any size.
 *
 * Front: the Foundation's mark in a laurel wreath, "YOUINSPORTS FOUNDATION"
 * over the top and five stars along the foot. Back: a sun rising over the
 * horizon, ringed by the page's headline, "BEHIND EVERY DREAM" over the top
 * and "IS A CHANCE TO RISE" along the foot.
 */

const TAU = Math.PI * 2;

/** Relief heights: the band is sunk below the field, and the design stands proud of both. */
const SUNK = 0.16;
const FIELD = 0.42;
const RAISED = 0.86;

const grey = (height: number) => {
  const v = Math.round(height * 255);
  return `rgb(${v} ${v} ${v})`;
};

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export type FaceSide = "front" | "back";

/** One face's normal and roughness maps, ready to wrap in textures (linear, not sRGB). */
export type FaceMaps = { normal: HTMLCanvasElement; roughness: HTMLCanvasElement };

/**
 * Draws one face at `size` pixels square. The face's circle fills the
 * canvas, matching the planar UVs of the disc it's mapped onto.
 */
export function drawFaceMaps(side: FaceSide, fontFamily: string, size: number): FaceMaps {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");

  const r = size / 2;
  ctx.translate(r, r);
  ctx.fillStyle = grey(FIELD);
  ctx.fillRect(-r, -r, size, size);

  // The sunken band for the lettering, and a fine raised ring inside it.
  ctx.fillStyle = grey(SUNK);
  ctx.beginPath();
  ctx.arc(0, 0, 0.935 * r, 0, TAU);
  ctx.arc(0, 0, 0.7 * r, 0, TAU, true);
  ctx.fill();
  ctx.strokeStyle = grey(RAISED);
  ctx.lineWidth = 0.014 * r;
  ctx.beginPath();
  ctx.arc(0, 0, 0.69 * r, 0, TAU);
  ctx.stroke();

  ctx.fillStyle = grey(RAISED);
  ctx.strokeStyle = grey(RAISED);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (side === "front") {
    arcText(ctx, "YOUINSPORTS FOUNDATION", 0.817 * r, "top", fontFamily, 0.112 * r, 0.2);
    // Five along the foot.
    stars(ctx, 0.817 * r, 0.052 * r, [-0.4, -0.2, 0, 0.2, 0.4].map((d) => Math.PI / 2 + d));
    laurel(ctx, r);
    mark(ctx, r);
  } else {
    arcText(ctx, "BEHIND EVERY DREAM", 0.817 * r, "top", fontFamily, 0.104 * r, 0.16);
    arcText(ctx, "IS A CHANCE TO RISE", 0.817 * r, "bottom", fontFamily, 0.104 * r, 0.16);
    // One either side, between the two lines.
    stars(ctx, 0.817 * r, 0.042 * r, [0, Math.PI]);
    sunrise(ctx, r);
  }

  return reliefToMaps(ctx, size);
}

/**
 * Capitals set around an arc of the band: clockwise over the `top`, reading
 * outward, or along the `bottom` reading left to right, upright, as on a
 * coin. `tracking` is in ems.
 */
function arcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  arc: "top" | "bottom",
  fontFamily: string,
  px: number,
  tracking: number,
) {
  ctx.font = `600 ${px}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  // Centre the capitals on the arc, not the em box.
  const cap = ctx.measureText("H").actualBoundingBoxAscent;
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const gap = tracking * px;
  const total = widths.reduce((sum, w) => sum + w, 0) + gap * (chars.length - 1);

  let along = 0;
  chars.forEach((ch, i) => {
    const offset = (along + widths[i] / 2 - total / 2) / radius;
    along += widths[i] + gap;
    ctx.save();
    if (arc === "top") {
      ctx.rotate(offset);
      ctx.translate(0, -radius);
    } else {
      ctx.rotate(-offset);
      ctx.translate(0, radius);
    }
    ctx.fillText(ch, 0, cap / 2);
    ctx.restore();
  });
}

/** Five-pointed stars in the band, at these angles (clockwise from 3 o'clock, as the canvas runs). */
function stars(ctx: CanvasRenderingContext2D, radius: number, size: number, angles: number[]) {
  for (const angle of angles) {
    ctx.save();
    ctx.translate(Math.cos(angle) * radius, Math.sin(angle) * radius);
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = -Math.PI / 2 + (p * Math.PI) / 5;
      const d = p % 2 === 0 ? size : size * 0.42;
      ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/**
 * A laurel wreath: two branches rising from the foot of the field up either
 * side, each a stem with paired leaves that shrink towards the tip.
 */
function laurel(ctx: CanvasRenderingContext2D, r: number) {
  const radius = 0.555 * r;
  const leaves = 9;
  const sweep = (122 * Math.PI) / 180;
  const start = (12 * Math.PI) / 180;

  for (const side of [-1, 1]) {
    // Angles run clockwise in the canvas, from straight down (π/2) up each side.
    const angleAt = (t: number) => Math.PI / 2 - side * (start + t * sweep);

    ctx.lineWidth = 0.017 * r;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const a = angleAt(s / 40);
      ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    }
    ctx.stroke();

    for (let k = 0; k < leaves; k++) {
      const t = (k + 0.6) / (leaves + 0.4);
      const a = angleAt(t);
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      // The way the branch grows, along the circle.
      const growth = Math.atan2(Math.cos(a), -Math.sin(a)) + (side > 0 ? Math.PI : 0);
      const length = 0.125 * r * (1 - 0.38 * t);
      const width = 0.042 * r * (1 - 0.3 * t);
      for (const lean of [-0.62, 0.62]) {
        leaf(ctx, px, py, growth + lean, length, width);
      }
    }
    // A leaf to finish each tip.
    const tip = angleAt(1.02);
    leaf(
      ctx,
      Math.cos(tip) * radius,
      Math.sin(tip) * radius,
      Math.atan2(Math.cos(tip), -Math.sin(tip)) + (side > 0 ? Math.PI : 0),
      0.08 * r,
      0.03 * r,
    );
  }
}

/** One pointed leaf from (x, y) in `direction`. */
function leaf(ctx: CanvasRenderingContext2D, x: number, y: number, direction: number, length: number, width: number) {
  const dx = Math.cos(direction);
  const dy = Math.sin(direction);
  const tipX = x + dx * length;
  const tipY = y + dy * length;
  const midX = x + dx * length * 0.48;
  const midY = y + dy * length * 0.48;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(midX - dy * width * 1.6, midY + dx * width * 1.6, tipX, tipY);
  ctx.quadraticCurveTo(midX + dy * width * 1.6, midY - dx * width * 1.6, x, y);
  ctx.fill();
}

/** The Foundation's mark, raised in the middle of the front. */
function mark(ctx: CanvasRenderingContext2D, r: number) {
  const scale = (0.6 * r) / 20;
  ctx.save();
  ctx.translate(-12 * scale, -11.6 * scale);
  ctx.scale(scale, scale);
  ctx.lineWidth = 2.25;
  ctx.stroke(new Path2D(HEART_HANDSHAKE));
  ctx.restore();
}

/** The back's centre: a sun rising over the horizon, with its rays and reflections. */
function sunrise(ctx: CanvasRenderingContext2D, r: number) {
  const horizon = 0.13 * r;

  ctx.beginPath();
  ctx.arc(0, horizon, 0.2 * r, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  ctx.lineWidth = 0.034 * r;
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + ((i + 0.5) * Math.PI) / 9;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 0.285 * r, horizon + Math.sin(a) * 0.285 * r);
    ctx.lineTo(Math.cos(a) * 0.44 * r, horizon + Math.sin(a) * 0.44 * r);
    ctx.stroke();
  }

  ctx.lineWidth = 0.03 * r;
  const lines: [half: number, drop: number][] = [
    [0.5, 0.035],
    [0.34, 0.11],
    [0.21, 0.185],
    [0.1, 0.26],
  ];
  for (const [half, drop] of lines) {
    ctx.beginPath();
    ctx.moveTo(-half * r, horizon + drop * r);
    ctx.lineTo(half * r, horizon + drop * r);
    ctx.stroke();
  }
}

/**
 * Turns the relief into maps. The heights are softened first, so raised
 * work has rounded shoulders rather than cliffs, then their slopes become
 * the normals. The field is mirror-polished with faint lathe rings, and the
 * raised work and sunk band are frosted, as on a proof medal: the polish
 * carries the studio's reflections and the frosting makes the design stand
 * out against them, which is what makes the gold read as struck metal
 * rather than paint.
 */
function reliefToMaps(ctx: CanvasRenderingContext2D, size: number): FaceMaps {
  const pixels = ctx.getImageData(0, 0, size, size).data;
  const height = new Float32Array(size * size);
  for (let i = 0; i < height.length; i++) height[i] = pixels[i * 4] / 255;

  const soften = Math.max(1, Math.round(size / 400));
  blur(height, size, soften);
  blur(height, size, soften);

  const normalCanvas = document.createElement("canvas");
  const roughCanvas = document.createElement("canvas");
  normalCanvas.width = normalCanvas.height = roughCanvas.width = roughCanvas.height = size;
  const normalCtx = normalCanvas.getContext("2d");
  const roughCtx = roughCanvas.getContext("2d");
  if (!normalCtx || !roughCtx) throw new Error("2D canvas unavailable");
  const normal = normalCtx.createImageData(size, size);
  const rough = roughCtx.createImageData(size, size);

  const strength = size / 125;
  const half = size / 2;
  for (let y = 0; y < size; y++) {
    const up = Math.max(y - 1, 0) * size;
    const down = Math.min(y + 1, size - 1) * size;
    const row = y * size;
    for (let x = 0; x < size; x++) {
      const left = Math.max(x - 1, 0);
      const right = Math.min(x + 1, size - 1);
      const i = row + x;
      const dx = (height[row + right] - height[row + left]) * strength;
      const dy = (height[down + x] - height[up + x]) * strength;
      // The texture is flipped onto the disc (flipY), so its +v runs up the
      // canvas: a slope down the canvas tilts the normal up.
      const nx = -dx;
      const ny = dy;
      const length = Math.hypot(nx, ny, 1);
      const o = i * 4;
      normal.data[o] = (nx / length) * 127.5 + 127.5;
      normal.data[o + 1] = (ny / length) * 127.5 + 127.5;
      normal.data[o + 2] = (1 / length) * 127.5 + 127.5;
      normal.data[o + 3] = 255;

      // A proof finish: a mirror field with frosted work standing out of it.
      const h = height[i];
      const raised = smoothstep(0.56, 0.78, h);
      const sunk = 1 - smoothstep(0.2, 0.34, h);
      const rings = Math.sin(Math.hypot(x - half, y - half) * 1.9) * 0.02 * (1 - raised) * (1 - sunk);
      const roughness = Math.min(Math.max(0.14 + rings + raised * 0.18 + sunk * 0.22, 0.06), 0.7);
      rough.data[o] = rough.data[o + 1] = rough.data[o + 2] = roughness * 255;
      rough.data[o + 3] = 255;
    }
  }

  normalCtx.putImageData(normal, 0, 0);
  roughCtx.putImageData(rough, 0, 0);
  return { normal: normalCanvas, roughness: roughCanvas };
}

/** A box blur in place, one pass each way. Two calls approximate a Gaussian. */
function blur(values: Float32Array, size: number, radius: number) {
  const scratch = new Float32Array(values.length);
  const span = radius * 2 + 1;
  const clamp = (v: number) => Math.min(Math.max(v, 0), size - 1);

  for (let y = 0; y < size; y++) {
    const row = y * size;
    let sum = 0;
    for (let x = -radius; x <= radius; x++) sum += values[row + clamp(x)];
    for (let x = 0; x < size; x++) {
      scratch[row + x] = sum / span;
      sum += values[row + clamp(x + radius + 1)] - values[row + clamp(x - radius)];
    }
  }
  for (let x = 0; x < size; x++) {
    let sum = 0;
    for (let y = -radius; y <= radius; y++) sum += scratch[clamp(y) * size + x];
    for (let y = 0; y < size; y++) {
      values[y * size + x] = sum / span;
      sum += scratch[clamp(y + radius + 1) * size + x] - scratch[clamp(y - radius) * size + x];
    }
  }
}

/**
 * The ribbon's weave, across its width (u) and one repeat of its length (v):
 * the brand's orange with a blue centre stripe between white pinstripes,
 * darker selvedges, and the fine ribs of grosgrain. sRGB.
 */
export function drawRibbon(): HTMLCanvasElement {
  const width = 256;
  const height = 32;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");

  const stripes: [from: number, to: number, color: string][] = [
    [0, 0.045, "#b4441a"],
    [0.045, 0.335, "#f06b28"],
    [0.335, 0.37, "#f5f0e6"],
    [0.37, 0.63, "#2c8fe3"],
    [0.63, 0.665, "#f5f0e6"],
    [0.665, 0.955, "#f06b28"],
    [0.955, 1, "#b4441a"],
  ];
  for (const [from, to, color] of stripes) {
    ctx.fillStyle = color;
    ctx.fillRect(from * width, 0, (to - from) * width + 1, height);
  }
  ctx.fillStyle = "rgb(0 0 0 / 0.14)";
  for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1.5);
  return canvas;
}
