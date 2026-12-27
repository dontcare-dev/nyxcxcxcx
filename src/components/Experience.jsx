import { Canvas, useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import PortfolioOS from './PortfolioOS.jsx';

function KeyField() {
  const ref = useRef();
  const keys = useMemo(() => {
    const result = [];
    const rows = [14, 14, 13, 12, 9];
    rows.forEach((count, row) => {
      for (let column = 0; column < count; column++) {
        result.push({ x: (column - (count - 1) / 2) * 0.17, z: -0.66 + row * 0.205, width: row === 4 && column === 4 ? 0.39 : 0.145 });
      }
    });
    return result;
  }, []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#24252a', roughness: 0.58, metalness: 0.08 }), []);
  useEffect(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    keys.forEach((key, index) => {
      dummy.position.set(key.x, 0.226, key.z);
      dummy.scale.set(key.width, 0.028, 0.16);
      dummy.updateMatrix();
      ref.current.setMatrixAt(index, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return <instancedMesh ref={ref} args={[geometry, material, keys.length]} />;
}

function Laptop({ lidOpen, pcOn, onPower, discord, browserState }) {
  const lid = useRef();
  const screenGlow = useRef();
  useEffect(() => {
    if (lid.current) lid.current.rotation.x = Math.PI / 2;
  }, []);
  useFrame((_, delta) => {
    if (lid.current) lid.current.rotation.x = THREE.MathUtils.damp(lid.current.rotation.x, lidOpen ? 0 : Math.PI / 2, 3.6, delta);
    if (screenGlow.current) screenGlow.current.intensity = THREE.MathUtils.damp(screenGlow.current.intensity, pcOn && lidOpen ? 0.42 : 0, 2.6, delta);
  });

  return (
    <group>
      <RoundedBox args={[4.02, 0.18, 2.58]} radius={0.095} smoothness={8} position={[0, 0.12, 0]}>
        <meshStandardMaterial color="#a9abb0" metalness={0.82} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[3.91, 0.026, 2.48]} radius={0.075} smoothness={7} position={[0, 0.222, 0]}>
        <meshStandardMaterial color="#656970" metalness={0.72} roughness={0.36} />
      </RoundedBox>
      <RoundedBox args={[3.78, 0.014, 2.32]} radius={0.055} smoothness={6} position={[0, 0.239, 0]}>
        <meshStandardMaterial color="#202228" roughness={0.7} metalness={0.12} />
      </RoundedBox>
      <KeyField />
      <RoundedBox args={[0.82, 0.012, 0.48]} radius={0.045} smoothness={6} position={[0, 0.247, 0.82]}>
        <meshStandardMaterial color="#777b82" metalness={0.55} roughness={0.38} />
      </RoundedBox>
      <RoundedBox args={[0.76, 0.006, 0.42]} radius={0.035} smoothness={5} position={[0, 0.256, 0.82]}>
        <meshStandardMaterial color="#292b31" roughness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0.261, 1.055]}>
        <boxGeometry args={[0.44, 0.003, 0.012]} />
        <meshBasicMaterial color="#8a8c92" />
      </mesh>
      <mesh position={[1.73, 0.253, 0.91]} onClick={event => { event.stopPropagation(); onPower(); }}>
        <cylinderGeometry args={[0.052, 0.052, 0.024, 32]} />
        <meshStandardMaterial color="#b5b6bc" metalness={0.8} roughness={0.24} emissive="#9b7bca" emissiveIntensity={pcOn ? 0.7 : 0.02} />
      </mesh>
      <mesh position={[1.73, 0.267, 0.91]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.058, 0.066, 32]} />
        <meshBasicMaterial color={pcOn ? '#b99af2' : '#55515c'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.035, -1.24]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 3.65, 32]} />
        <meshStandardMaterial color="#555961" metalness={0.86} roughness={0.24} />
      </mesh>
      <group ref={lid} position={[0, 0.19, -1.22]}>
        <RoundedBox args={[4.02, 2.56, 0.12]} radius={0.09} smoothness={8} position={[0, 1.28, 0]}>
          <meshStandardMaterial color="#a9abb1" metalness={0.84} roughness={0.28} />
        </RoundedBox>
        <RoundedBox args={[3.86, 2.4, 0.028]} radius={0.055} smoothness={7} position={[0, 1.28, 0.071]}>
          <meshStandardMaterial color="#111318" metalness={0.35} roughness={0.2} />
        </RoundedBox>
        <mesh position={[0, 1.28, 0.088]}>
          <planeGeometry args={[3.76, 2.3]} />
          <meshBasicMaterial color={pcOn ? '#08090d' : '#020203'} />
        </mesh>
        <Html transform center position={[0, 1.28, 0.094]} scale={0.00366} zIndexRange={[20, 0]} style={{ width: '1024px', height: '628px', pointerEvents: 'auto' }}>
          <div className="screen-html laptop-screen-ui">
            {pcOn ? <PortfolioOS discord={discord} browserState={browserState} quality="auto" onPower={onPower} reducedMotion={false} /> : <div className="screen-off"><button className="screen-wake" onClick={onPower}>Power on</button></div>}
          </div>
        </Html>
        <mesh position={[0, 2.52, 0.075]}>
          <sphereGeometry args={[0.018, 16, 12]} />
          <meshStandardMaterial color="#4b4e55" metalness={0.6} roughness={0.35} />
        </mesh>
        <pointLight ref={screenGlow} position={[0, 1.25, 0.48]} color="#a58acb" intensity={0} distance={3.2} decay={2} />
      </group>
    </group>
  );
}

function Studio() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, 0]}>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#111116" roughness={0.86} />
    </mesh>
  );
}

export default function Experience({ lidOpen, pcOn, onPower, discord, browserState }) {
  return (
    <Canvas
      className="desk-canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 3.65, 9.1], fov: 34, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }}
      onCreated={({ gl, camera }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        camera.lookAt(0, 1.05, 0);
      }}
    >
      <color attach="background" args={['#0c0c10']} />
      <ambientLight intensity={0.7} color="#d8d1e4" />
      <hemisphereLight args={['#e9e4ef', '#17151b', 0.8]} />
      <directionalLight position={[-4, 7, 5]} intensity={2.2} color="#fff5ec" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[3.5, 3.2, -1]} intensity={0.8} color="#9275bd" distance={8} />
      <Studio />
      <Laptop lidOpen={lidOpen} pcOn={pcOn} onPower={onPower} discord={discord} browserState={browserState} />
    </Canvas>
  );
}
