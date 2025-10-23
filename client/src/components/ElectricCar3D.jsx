import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';

function CarModel() {
  const { scene } = useGLTF('/models/porshe_taycan.glb');
  return <primitive object={scene} scale={1.5} />;
}

export default function ElectricCar3D() {
  return (
    <div className="w-full h-[600px]">
      <Canvas
        shadows
        camera={{ position: [0, 2, 8], fov: 45 }} // lùi camera xa hơn (5 -> 8)
        gl={{ preserveDrawingBuffer: true }}
        style={{ background: '#F3F4F6' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          castShadow
          position={[10, 10, 10]}
          intensity={1.5}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />

        <Suspense fallback={null}>
          <CarModel />
          <Environment preset="sunset" background={false} />
        </Suspense>

        {/* OrbitControls cho xoay tự động */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={2} // tốc độ xoay
          enableZoom={true}
          minDistance={6} // không zoom sát hơn 6
          maxDistance={12} // không zoom xa hơn 12
        />

        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial opacity={0.4} />
        </mesh>
      </Canvas>
    </div>
  );
}
