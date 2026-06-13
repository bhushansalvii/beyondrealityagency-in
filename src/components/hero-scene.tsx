import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Torus, Wireframe } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Blob() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <mesh ref={ref} scale={1.6}>
      <icosahedronGeometry args={[1, 32]} />
      <MeshDistortMaterial
        color="#9333ea"
        emissive="#4f8cff"
        emissiveIntensity={0.4}
        distort={0.45}
        speed={1.6}
        roughness={0.15}
        metalness={0.7}
      />
    </mesh>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh position={[-2.8, 1.2, -1]}>
          <Torus args={[0.5, 0.12, 16, 64]}>
            <torusGeometry args={[0.5, 0.12, 16, 64]} />
          </Torus>
          <meshStandardMaterial color="#3df5c5" emissive="#3df5c5" emissiveIntensity={0.6} wireframe />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2.6, -0.8, -0.5]}>
          <Icosahedron args={[0.55, 0]}>
            <icosahedronGeometry args={[0.55, 0]} />
          </Icosahedron>
          <Wireframe stroke="#ff49db" strokeOpacity={0.9} thickness={0.02} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1} floatIntensity={2.2}>
        <mesh position={[2.2, 1.8, -1.5]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#4f8cff" emissive="#4f8cff" emissiveIntensity={0.7} wireframe />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.8}>
        <mesh position={[-2.4, -1.6, -1]}>
          <tetrahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#ff49db" emissive="#ff49db" emissiveIntensity={0.5} wireframe />
        </mesh>
      </Float>
    </>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#ff49db" />
        <pointLight position={[-5, -3, 3]} intensity={1} color="#3df5c5" />
        <pointLight position={[0, 0, 4]} intensity={0.8} color="#4f8cff" />
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
          <Blob />
        </Float>
        <FloatingShapes />
      </Suspense>
    </Canvas>
  );
}
