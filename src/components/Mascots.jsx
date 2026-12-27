import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Pikachu({ onMascot }) {
  const body = useRef();
  useFrame(state => {
    if (!body.current) return;
    body.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.15) * 0.018;
  });
  const interact = event => {
    event.stopPropagation();
    onMascot('Pikachu', ['pika pika!', 'hi hi!', 'pikachu says hello'][Math.floor(Math.random() * 3)], 0);
  };
  return (
    <group ref={body} position={[2.13, 0.82, -0.78]} onClick={interact} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.26, 28, 24]} />
        <meshStandardMaterial color="#f4d34a" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.57, 0.015]} scale={[0.92, 0.84, 0.82]}>
        <sphereGeometry args={[0.2, 28, 24]} />
        <meshStandardMaterial color="#f5d958" roughness={0.95} />
      </mesh>
      <mesh position={[-0.15, 0.85, -0.025]} rotation={[0, 0, 0.18]}>
        <coneGeometry args={[0.075, 0.42, 20]} />
        <meshStandardMaterial color="#f3d147" roughness={0.96} />
      </mesh>
      <mesh position={[0.16, 0.86, -0.025]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.075, 0.42, 20]} />
        <meshStandardMaterial color="#f3d147" roughness={0.96} />
      </mesh>
      <mesh position={[-0.15, 1.02, -0.025]} rotation={[0, 0, 0.18]}>
        <coneGeometry args={[0.045, 0.14, 16]} />
        <meshStandardMaterial color="#2c2526" roughness={0.92} />
      </mesh>
      <mesh position={[0.16, 1.03, -0.025]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.045, 0.14, 16]} />
        <meshStandardMaterial color="#2c2526" roughness={0.92} />
      </mesh>
      {[-0.19, 0.19].map(x => <mesh key={x} position={[x, 0.49, 0.17]}><sphereGeometry args={[0.064, 20, 16]} /><meshStandardMaterial color="#e65c57" roughness={0.68} /></mesh>)}
      {[-0.075, 0.075].map(x => <mesh key={x} position={[x, 0.63, 0.176]}><sphereGeometry args={[0.022, 16, 12]} /><meshBasicMaterial color="#242226" /></mesh>)}
      <mesh position={[0, 0.53, 0.19]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.045, 0.009, 8, 16, Math.PI]} />
        <meshBasicMaterial color="#8c5037" />
      </mesh>
      <mesh position={[0.28, 0.08, -0.01]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.32, 0.11, 0.09]} />
        <meshStandardMaterial color="#f4d34a" roughness={0.95} />
      </mesh>
    </group>
  );
}

function Penguin({ onMascot }) {
  const body = useRef();
  useFrame(state => {
    if (!body.current) return;
    body.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.035;
  });
  const interact = event => {
    event.stopPropagation();
    onMascot('Penguin', ['meep!', 'waddle waddle', 'hello there'][Math.floor(Math.random() * 3)], 1);
  };
  return (
    <group ref={body} position={[2.72, 0.82, -0.83]} onClick={interact} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.31, 0]}>
        <sphereGeometry args={[0.245, 28, 24]} />
        <meshStandardMaterial color="#22232a" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.28, 0.155]} scale={[0.75, 0.88, 0.32]}>
        <sphereGeometry args={[0.19, 24, 20]} />
        <meshStandardMaterial color="#efedf0" roughness={0.98} />
      </mesh>
      <mesh position={[0, 0.61, 0.01]}>
        <sphereGeometry args={[0.17, 24, 20]} />
        <meshStandardMaterial color="#25262c" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.53, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.055, 0.14, 16]} />
        <meshStandardMaterial color="#e9a347" roughness={0.7} />
      </mesh>
      {[-0.065, 0.065].map(x => <mesh key={x} position={[x, 0.64, 0.155]}><sphereGeometry args={[0.019, 14, 12]} /><meshBasicMaterial color="#f8f6f4" /></mesh>)}
      {[-0.13, 0.13].map(x => <mesh key={x} position={[x, 0.08, 0.05]} rotation={[0, 0, x < 0 ? -0.16 : 0.16]}><sphereGeometry args={[0.1, 20, 16]} /><meshStandardMaterial color="#e9a347" roughness={0.8} /></mesh>)}
      <mesh position={[-0.22, 0.28, -0.015]} rotation={[0, 0, -0.55]}>
        <capsuleGeometry args={[0.06, 0.2, 4, 10]} />
        <meshStandardMaterial color="#202127" roughness={0.94} />
      </mesh>
      <mesh position={[0.22, 0.28, -0.015]} rotation={[0, 0, 0.55]}>
        <capsuleGeometry args={[0.06, 0.2, 4, 10]} />
        <meshStandardMaterial color="#202127" roughness={0.94} />
      </mesh>
    </group>
  );
}

export function Mascots({ onMascot }) {
  return (
    <group>
      <Pikachu onMascot={onMascot} />
      <Penguin onMascot={onMascot} />
    </group>
  );
}