import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function PlushEyes({ separation = 0.075, y = 0.06, z = 0.19 }) {
  return (
    <>
      {[-1, 1].map(side => (
        <group key={side} position={[side * separation, y, z]}>
          <mesh>
            <sphereGeometry args={[0.025, 18, 14]} />
            <meshStandardMaterial color="#242329" roughness={0.7} />
          </mesh>
          <mesh position={[0.007, 0.009, 0.016]}>
            <sphereGeometry args={[0.007, 10, 8]} />
            <meshBasicMaterial color="#fff" />
          </mesh>
        </group>
      ))}
    </>
  );
}

function YellowPlush({ onMascot }) {
  const root = useRef();
  const smile = useMemo(() => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.055, -0.01, 0), new THREE.Vector3(0, -0.065, 0.018), new THREE.Vector3(0.055, -0.01, 0)), 14, 0.007, 6, false), []);
  useFrame(state => {
    if (!root.current) return;
    root.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.05) * 0.022;
    root.current.position.y = 1.99 + Math.sin(state.clock.elapsedTime * 1.55) * 0.012;
  });
  const interact = event => {
    event.stopPropagation();
    onMascot('Yellow plush', ['hello!', 'boop!', 'you found me', 'tiny wave!'][Math.floor(Math.random() * 4)], 0);
  };
  return (
    <group ref={root} position={[2.98, 1.99, -0.2]} onClick={interact} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.32, 0]} scale={[0.31, 0.34, 0.25]}>
        <sphereGeometry args={[1, 32, 28]} />
        <meshStandardMaterial color="#e7c84f" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.68, 0.035]} scale={[0.28, 0.27, 0.25]}>
        <sphereGeometry args={[1, 32, 28]} />
        <meshStandardMaterial color="#efd45f" roughness={0.98} />
      </mesh>
      <mesh position={[-0.17, 0.91, -0.015]} rotation={[0, 0, 0.18]} scale={[0.09, 0.27, 0.075]}>
        <capsuleGeometry args={[0.42, 0.6, 5, 12]} />
        <meshStandardMaterial color="#e7c84f" roughness={0.98} />
      </mesh>
      <mesh position={[0.17, 0.91, -0.015]} rotation={[0, 0, -0.18]} scale={[0.09, 0.27, 0.075]}>
        <capsuleGeometry args={[0.42, 0.6, 5, 12]} />
        <meshStandardMaterial color="#e7c84f" roughness={0.98} />
      </mesh>
      <mesh position={[-0.28, 0.33, 0.02]} rotation={[0, 0, -0.54]}>
        <capsuleGeometry args={[0.065, 0.17, 5, 12]} />
        <meshStandardMaterial color="#e3c34a" roughness={1} />
      </mesh>
      <mesh position={[0.28, 0.33, 0.02]} rotation={[0, 0, 0.54]}>
        <capsuleGeometry args={[0.065, 0.17, 5, 12]} />
        <meshStandardMaterial color="#e3c34a" roughness={1} />
      </mesh>
      {[-0.13, 0.13].map(x => <mesh key={x} position={[x, 0.12, 0.07]} scale={[0.13, 0.09, 0.13]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#e0c04a" roughness={0.99} /></mesh>)}
      <PlushEyes separation={0.09} y={0.73} z={0.253} />
      <mesh position={[0, 0.64, 0.284]}>
        <sphereGeometry args={[0.017, 14, 12]} />
        <meshStandardMaterial color="#8e7054" roughness={0.8} />
      </mesh>
      <mesh geometry={smile} position={[0, 0.605, 0.29]}>
        <meshStandardMaterial color="#8b694c" roughness={0.9} />
      </mesh>
      <mesh position={[-0.2, 0.65, 0.21]}>
        <sphereGeometry args={[0.055, 18, 14]} />
        <meshStandardMaterial color="#d98a70" roughness={0.98} />
      </mesh>
      <mesh position={[0.2, 0.65, 0.21]}>
        <sphereGeometry args={[0.055, 18, 14]} />
        <meshStandardMaterial color="#d98a70" roughness={0.98} />
      </mesh>
    </group>
  );
}

function Penguin({ onMascot }) {
  const root = useRef();
  useFrame(state => {
    if (!root.current) return;
    root.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.78) * 0.035;
    root.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.2) * 0.012;
    root.current.position.y = 1.99 + Math.sin(state.clock.elapsedTime * 1.3 + 0.8) * 0.01;
  });
  const interact = event => {
    event.stopPropagation();
    onMascot('Penguin', ['meep!', 'waddle waddle', 'hello there', 'tiny flipper wave'][Math.floor(Math.random() * 4)], 1);
  };
  return (
    <group ref={root} position={[3.56, 1.99, -0.23]} onClick={interact} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.36, 0]} scale={[0.28, 0.38, 0.24]}>
        <sphereGeometry args={[1, 32, 28]} />
        <meshStandardMaterial color="#24242a" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.35, 0.16]} scale={[0.205, 0.3, 0.12]}>
        <sphereGeometry args={[1, 28, 24]} />
        <meshStandardMaterial color="#eeeaf0" roughness={0.99} />
      </mesh>
      <mesh position={[0, 0.76, 0.03]} scale={[0.215, 0.205, 0.2]}>
        <sphereGeometry args={[1, 30, 24]} />
        <meshStandardMaterial color="#25252b" roughness={0.98} />
      </mesh>
      <PlushEyes separation={0.075} y={0.78} z={0.205} />
      <mesh position={[0, 0.65, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.058, 0.15, 16]} />
        <meshStandardMaterial color="#d99a49" roughness={0.72} />
      </mesh>
      {[-1, 1].map(side => (
        <group key={side}>
          <mesh position={[side * 0.29, 0.37, -0.015]} rotation={[0, 0, side * 0.45]}>
            <capsuleGeometry args={[0.065, 0.2, 5, 12]} />
            <meshStandardMaterial color="#22232a" roughness={0.99} />
          </mesh>
          <mesh position={[side * 0.14, 0.09, 0.06]} scale={[0.14, 0.055, 0.18]}>
            <sphereGeometry args={[1, 20, 16]} />
            <meshStandardMaterial color="#d99a49" roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Mascots({ onMascot }) {
  return (
    <group>
      <YellowPlush onMascot={onMascot} />
      <Penguin onMascot={onMascot} />
    </group>
  );
}
