import { AdditiveBlending, Color } from "three";
import { Billboard } from "@react-three/drei";

export default function Atmosphere({ radius, color, active = false }) {
  return <>
    <mesh>
      <sphereGeometry args={[radius * 1.012, 48, 32]} />
      <shaderMaterial transparent depthWrite={false} blending={AdditiveBlending}
        uniforms={{ tint: { value: new Color(color) } }}
        vertexShader={`
          varying float edge;
          void main() {
            vec4 p = modelViewMatrix * vec4(position, 1.);
            vec3 n = normalize(normalMatrix * normal);
            edge = pow(1. - max(0., dot(n, normalize(-p.xyz))), 3.);
            gl_Position = projectionMatrix * p;
          }`}
        fragmentShader={`
          varying float edge;
          uniform vec3 tint;
          void main() {
            gl_FragColor = vec4(tint, edge * .86);
            #include <colorspace_fragment>
          }`}
      />
    </mesh>
    {active && <Billboard>
      {[0, 1, 2, 3].map(i =>
        <mesh key={i} rotation-z={i * Math.PI / 2}>
          <ringGeometry args={[radius * 1.32, radius * 1.35, 32, 1, .42, .73]} />
          <meshBasicMaterial color={color} transparent opacity={.93} depthWrite={false} />
        </mesh>
      )}
    </Billboard>}
  </>;
}
