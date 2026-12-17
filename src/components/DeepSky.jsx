import { useMemo } from "react";
import { BackSide, CanvasTexture, MirroredRepeatWrapping, SRGBColorSpace } from "three";
import { createDistantObjects } from "./distantSky";

// Paint distant clouds once, independently of the WebGL render loop.
function paintSky(canvas) {
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  let seed = 429;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const field = Float32Array.from({ length: 65536 }, random);
  const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
  function noise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const index = (ix + iy * 256) & 65535;
    return mix(
      mix(field[index], field[(index + 1) & 65535], x - ix),
      mix(field[(index + 256) & 65535], field[(index + 257) & 65535], x - ix),
      y - iy,
    );
  }

  const weights = [1, 2, 4, 8, 16, 32, 64].map(freq => freq ** -.62);
  const pixels = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width;
      const v = y / height;
      const ridge = v + u * .64 - .78 + noise(6 * u, 4 * v) * .21;
      let cloud = 0;
      for (let freq = 1, octave = 0; freq <= 64; freq *= 2, octave++) {
        cloud += (noise(u * 12 * freq, ridge * 11 * freq) - .5) * weights[octave];
      }
      const light = Math.max(0, cloud + .45) ** 2 * Math.exp(-ridge * ridge * 28);
      const i = (x + y * width) * 4;
      pixels.data[i] = 17 + 80 * u;
      pixels.data[i + 1] = 100 - 58 * u;
      pixels.data[i + 2] = 218;
      pixels.data[i + 3] = light * 98;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  for (let i = 0; i < 1300; i++) {
    const x = random() * width;
    const y = random() * height;
    const size = .16 + random() ** 10 * .95;
    ctx.fillStyle = i % 5 ? "#bbd8ff" : "#ffe2b8";
    ctx.globalAlpha = random() * .72 + .2;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fill();
    if (size > 1) {
      ctx.globalAlpha = .28;
      ctx.fillRect(x - 4, y, 8, .5);
      ctx.fillRect(x, y - 4, .5, 8);
    }
  }
}

function createClouds() {
  const sky = document.createElement("canvas");
  sky.width = 960;
  sky.height = 540;
  paintSky(sky);
  const texture = new CanvasTexture(sky);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = MirroredRepeatWrapping;
  texture.repeat.set(4, 3);
  texture.offset.x = .5;
  return texture;
}

// Share textures between visits. The sky stays in world space during orbit and zoom.
let clouds;
const fields = new Map();
function getSky(portrait) {
  clouds ??= createClouds();
  if (!fields.has(portrait)) fields.set(portrait, createDistantObjects(portrait));
  return fields.get(portrait);
}

export default function DeepSky({
  portrait,
  pitch = portrait ? Math.atan2(28, 30) : Math.atan2(16, 39),
  tint = "#ffffff",
  intensity = 1,
}) {
  const { geometry, texture } = useMemo(() => getSky(portrait), [portrait]);
  return (
    <group rotation={[-pitch, 0, 0]}>
      <mesh renderOrder={-3}>
        <sphereGeometry args={[670, 96, 64]} />
        <meshBasicMaterial map={clouds} color={tint} opacity={intensity} side={BackSide} transparent depthWrite={false}
          fog={false} toneMapped={false} />
      </mesh>
      <mesh renderOrder={-2}>
        <primitive object={geometry} attach="geometry" />
        <meshBasicMaterial map={texture} opacity={intensity} transparent depthWrite={false} fog={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
