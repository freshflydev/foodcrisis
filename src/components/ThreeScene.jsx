import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, MeshDistortMaterial } from '@react-three/drei';

export const FoodModel = () => (
  <Canvas shadows camera={{ position: [0, 0, 4], fov: 50 }}>
    <Stage environment="city" intensity={0.5}>
      <mesh>
        <sphereGeometry args={[1, 100, 100]} />
        <MeshDistortMaterial color="#ccff00" speed={2} distort={0.4} />
      </mesh>
    </Stage>
    <OrbitControls enableZoom={false} />
  </Canvas>
);