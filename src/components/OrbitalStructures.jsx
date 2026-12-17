import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BoxGeometry, Color, CylinderGeometry, Float32BufferAttribute,
  Matrix4, Object3D, SphereGeometry,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Batch the modules, trusses and solar cells into one static mesh.
function buildStation() {
  const parts = [];
  function part(shape, hex, x, y, z) {
    const geometry = shape.toNonIndexed();
    geometry.translate(x, y, z);
    const color = new Color(hex);
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    parts.push(geometry);
  }
  const box = (w, h, d, color, x, y, z) =>
    part(new BoxGeometry(w, h, d), color, x, y, z);
  const silver = "#d2dff4";
  const steel = "#536c92";
  box(7.3, .12, .14, silver, 0, 0, 0);
  part(new CylinderGeometry(.34, .34, 2.2, 12), silver, 0, 0, 0);
  for (const side of [-1, 1]) {
    for (const offset of [.44, .94]) {
      part(new CylinderGeometry(.37, .37, .13, 12), steel, 0, side * offset, 0);
    }
    box(.56, .48, .52, "#df9551", side * .56, 0, 0);
    box(.14, 3.45, .12, silver, side * 2.5, 0, 0);
    for (const row of [-1, 1]) {
      const x = side * 2.5;
      const y = row * 1.02;
      box(2.6, 1.57, .08, "#92baf6", x, y, 0);
      for (let col = 0; col < 6; col++) {
        for (let cell = 0; cell < 3; cell++) {
          box(.389, .46, .105, col % 2 ? "#21458e" : "#295fbd",
            x + (col - 2.5) * .425, y + (cell - 1) * .505, 0);
        }
      }
    }
  }
  box(.06, 1, .06, silver, 0, 1.5, 0);
  part(new SphereGeometry(.48, 14, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)
    .rotateZ(-.45), silver, .12, 1.78, 0);
  part(new CylinderGeometry(.26, .2, .43, 10), "#ffa84e", 0, -1.32, 0);
  return mergeGeometries(parts);
}

const station = buildStation();
const count = 780;

function AsteroidBelt() {
  const belt = useRef();
  useLayoutEffect(() => {
    let seed = 3727;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const rock = new Object3D();
    const tone = new Color();
    const tilt = new Matrix4().makeRotationZ(-.055);
    const instances = belt.current;
    for (let i = 0; i < count; i++) {
      const a = random() * Math.PI * 2;
      const radius = 21.1 + (random() + random() - 1) * 1.75;
      rock.position.set(Math.cos(a) * radius, (random() - .5) * .65, Math.sin(a) * radius);
      rock.rotation.set(random() * 6, random() * 6, random() * 6);
      const size = .025 + random() ** 4 * .125;
      rock.scale.set(size * 1.4, size, size * .78);
      rock.updateMatrix();
      instances.setMatrixAt(i, rock.matrix.premultiply(tilt));
      instances.setColorAt(i, tone.setHSL(random() < .8 ? .6 : .08, .2, .28 + random() * .35));
    }
    instances.instanceMatrix.needsUpdate = true;
    instances.instanceColor.needsUpdate = true;
  }, []);
  useFrame((_, delta) => { belt.current.rotation.y += Math.min(delta, .05) * .009; });
  return (
    <instancedMesh ref={belt} args={[null, null, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshLambertMaterial flatShading />
    </instancedMesh>
  );
}

export default function OrbitalStructures({ portrait }) {
  const satellite = useRef();
  const narrow = window.innerWidth / window.innerHeight < 1.45;
  useFrame(({ clock }) => {
    satellite.current.rotation.z = -.38 + Math.sin(clock.elapsedTime * .23) * .09;
    satellite.current.position.y = (portrait ? 16 : narrow ? 7 : 9) + Math.sin(clock.elapsedTime * .38) * .42;
  });
  return (
    <>
      <AsteroidBelt />
      <mesh ref={satellite} geometry={station} scale={portrait ? 1.35 : narrow ? .68 : .88}
        position={portrait ? [-11, 16, -13] : [narrow ? 12 : 17, 9, -10]} rotation={[.06, -.42, -.38]}>
        <meshStandardMaterial vertexColors roughness={.56} metalness={.17} />
      </mesh>
    </>
  );
}
