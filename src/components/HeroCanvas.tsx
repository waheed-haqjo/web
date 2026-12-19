import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  ContactShadows,
  Environment,
} from "@react-three/drei";
import { Mesh } from "three";

function Sculpture() {
  const faceRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (faceRef.current) {
      faceRef.current.rotation.y = Math.sin(t * 0.25) * 0.35;
      faceRef.current.rotation.z = Math.sin(t * 0.15) * 0.05;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.15;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.2) * 0.08;
    }
  });

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.1}>
        <mesh ref={faceRef} position={[0, 0.2, 0]}>
          <sphereGeometry args={[1.35, 64, 64]} />
          <MeshDistortMaterial
            color="#681C35"
            metalness={0.85}
            roughness={0.22}
            distort={0.32}
            speed={1.6}
          />
        </mesh>
      </Float>
      <mesh ref={ringRef} position={[0, 0.2, -0.4]}>
        <torusGeometry args={[2.05, 0.045, 32, 128]} />
        <meshStandardMaterial
          color="#B89B68"
          metalness={1}
          roughness={0.18}
        />
      </mesh>
      <Float speed={2.2} floatIntensity={2}>
        <mesh position={[2.3, 1.5, -1]}>
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshStandardMaterial color="#D8BFA0" metalness={0.9} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={1.8} floatIntensity={2.4}>
        <mesh position={[-2.4, -1.2, -0.6]}>
          <sphereGeometry args={[0.09, 32, 32]} />
          <meshStandardMaterial color="#B89B68" metalness={0.9} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return (
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-burgundy-700/25 blur-3xl" />
        <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full bg-gold-500/20 blur-2xl" />
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFE9D6" />
      <directionalLight position={[-5, -3, -4]} intensity={0.7} color="#B89B68" />
      <spotLight position={[0, 8, 2]} angle={0.5} intensity={0.9} color="#ffffff" />
      <Sculpture />
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.35}
        scale={12}
        blur={2.8}
        color="#3A0E1D"
      />
      <Environment preset="studio" />
    </Canvas>
  );
}
