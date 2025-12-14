import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls, useGLTF } from '@react-three/drei';
import { PointLight } from 'three';

const SciFiDesk = () => {
  const gltf = useGLTF('/low_poly_computer_desk/scene.gltf');
  return (
      <Center>
        <primitive object={gltf.scene} scale={0.013}/>
      </Center>
  );
};

const ModelViewer = () => {
  return (
      <Canvas camera={{ position: [1,1,2] }}>
        <ambientLight intensity={1} />
        <pointLight intensity={1}/>

        <Suspense fallback={null}>
          <SciFiDesk />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false}/>
      </Canvas>
  );
};

export default ModelViewer;
