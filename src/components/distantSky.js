import { BufferGeometry, CanvasTexture, Float32BufferAttribute, SRGBColorSpace, Vector3 } from "three";

// Normalized positions keep the faint objects away from navigation and headings.
const galaxies = [
  [.416, .115, 42, -.53, .56, "#97c9ff"],
  [.89, .35, 35, .34, .32, "#ffbda1"],
  [.085, .79, 48, -.63, .65, "#c69aff"],
  [.693, .796, 28, .45, .39, "#94c8ff"],
  [.245, .312, 22, -.27, .44, "#ffe0bb"],
  [.957, .69, 23, -.6, .8, "#8dd7ff"],
];
const portraitGalaxies = [
  [.85, .29, 34, -.5, .54, "#afcaff"],
  [.21, .745, 37, -.57, .64, "#d5adff"],
  [.76, .797, 24, .31, .36, "#ffcca2"],
  [.075, .37, 17, .45, .48, "#88dfff"],
];

const planets = [
  [.047, .393, 6], [.159, .694, 4], [.268, .835, 8], [.321, .092, 3],
  [.386, .251, 5], [.483, .773, 3], [.59, .191, 8], [.657, .082, 3],
  [.746, .685, 5], [.814, .881, 4], [.935, .53, 8], [.953, .242, 3],
  [.55, .872, 4], [.19, .47, 3],
];
const portraitPlanets = [
  [.074, .261, 5], [.52, .338, 3], [.933, .387, 4], [.82, .695, 6],
  [.42, .786, 4], [.12, .651, 3], [.63, .26, 3], [.925, .815, 3],
];

function galaxy(ctx, radius, tilt, flatten, tint, random) {
  ctx.save();
  ctx.rotate(tilt);
  ctx.scale(radius, radius * flatten);
  ctx.globalCompositeOperation = "lighter";
  const disk = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.1);
  disk.addColorStop(0, "#fff4daac");
  disk.addColorStop(.16, tint + "54");
  disk.addColorStop(.48, tint + "20");
  disk.addColorStop(1, tint + "00");
  ctx.fillStyle = disk;
  ctx.fillRect(-1.1, -1.1, 2.2, 2.2);

  // Two curved arms with diffuse dust and scattered bright knots.
  for (let i = 0; i < 1700; i++) {
    const r = random();
    const a = (i % 2) * Math.PI + 5.4 * r + (random() + random() - 1) * .63;
    const x = Math.cos(a) * r + (random() - .5) * .095;
    const y = Math.sin(a) * r + (random() - .5) * .095;
    const size = .022 + random() * .028;
    ctx.globalAlpha = (1 - r * r) * (i % 17 ? .085 : .36);
    ctx.fillStyle = r < .2 ? "#ffdfb3" : i % 17 ? tint : "#f6fbff";
    ctx.fillRect(x, y, size, size);
  }
  ctx.restore();
}

function planet(ctx, radius, index) {
  const tint = ["#91caff", "#ffb480", "#c5a1ff", "#86e8df"][index % 4];
  ctx.save();
  ctx.rotate(index * 2.4);
  ctx.scale(radius, radius);
  ctx.globalAlpha = .74;
  const globe = ctx.createRadialGradient(-.69, -.63, 0, -.28, -.3, 1.15);
  globe.addColorStop(0, tint);
  globe.addColorStop(.38, tint + "88");
  globe.addColorStop(.71, "#0a112b");
  globe.addColorStop(1, "#030718");
  ctx.fillStyle = globe;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, 2 * Math.PI);
  ctx.fill();
  if (index % 4 === 2) {
    ctx.strokeStyle = tint + "ab";
    ctx.lineWidth = .13;
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.86, .33, -.5, -.99, Math.PI + .99);
    ctx.stroke();
  }
  ctx.restore();
}

// Pack the sprites into one atlas so the entire field uses one draw call.
export function createDistantObjects(portrait) {
  const canvas = document.createElement("canvas");
  const tile = 128;
  canvas.width = canvas.height = tile * 4;
  const ctx = canvas.getContext("2d");
  const spirals = portrait ? portraitGalaxies : galaxies;
  const worlds = portrait ? portraitPlanets : planets;
  let seed = 7813;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function draw(index, paint) {
    ctx.save();
    ctx.translate((index % 4 + .5) * tile, (Math.floor(index / 4) + .5) * tile);
    paint();
    ctx.restore();
  }
  spirals.forEach(([, , , tilt, aspect, color], i) =>
    draw(i, () => galaxy(ctx, 54, tilt, aspect, color, random)));
  for (let i = 0; i < 8; i++) draw(i + 8, () => planet(ctx, 30, i));

  const positions = [], uvs = [], indices = [];
  const up = new Vector3(0, 1, 0);
  function place(center, halfSize, index) {
    const right = new Vector3().crossVectors(center, up).setLength(halfSize);
    const vertical = new Vector3().crossVectors(right, center).setLength(halfSize);
    const start = positions.length / 3;
    for (const [x, y] of [[-1,-1], [1,-1], [1,1], [-1,1]]) {
      const vertex = center.clone().addScaledVector(right, x).addScaledVector(vertical, y);
      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push((index % 4 + .5 + x * .49) / 4, 1 - (Math.floor(index / 4) + .5 - y * .49) / 4);
    }
    indices.push(start, start+1, start+2, start, start+2, start+3);
  }

  // Preserve the original opening composition, with closer planets for parallax.
  const eye = portrait ? 89 : 42;
  const aspect = portrait ? 390 / 844 : 16 / 9;
  const slope = Math.tan((portrait ? 31 : 22.5) * Math.PI / 180);
  function opening([x, y, r], i, isGalaxy) {
    const depth = isGalaxy ? 440 : 175 + (i % 4) * 18;
    const h = depth * slope;
    const center = new Vector3((2*x - 1) * h * aspect, (1 - 2*y) * h, eye - depth);
    const radius = r * 2 * h / (portrait ? 900 : 768);
    place(center, radius * (isGalaxy ? 1.16 : 2.1), isGalaxy ? i : 8 + i % 8);
  }
  spirals.forEach((item, i) => opening(item, i, true));
  worlds.forEach((item, i) => opening(item, i, false));

  // Continue the field around the sides, poles and rear of the solar system.
  for (let i = 0; i < 195; i++) {
    const direction = new Vector3().setFromSphericalCoords(1,
      Math.acos(1 - 2 * (i + .5) / 195), i * 2.399963);
    const spiral = i % 3 === 0;
    const center = direction.multiplyScalar(spiral ? 480 : 145 + random() * 75);
    const h = (eye - center.z) * slope;
    if (Math.abs(center.x) < h * aspect * 1.1 && Math.abs(center.y) < h * 1.1) continue;
    place(center, spiral ? 10 + random() * 14 : 1 + random() * 2,
      spiral ? Math.floor(random() * spirals.length) : 8 + i % 8);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return { geometry, texture };
}
