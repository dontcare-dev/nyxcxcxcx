import { RoundedBox } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

const cableA = [[1.12, 0.66, -1.23], [1.2, 0.22, -1.1], [1.12, -0.02, -0.92], [1.32, -0.07, -0.55]];
const cableB = [[1.56, 0.63, -1.24], [1.75, 0.08, -1.18], [1.54, -0.02, -0.92], [1.7, -0.08, -0.4]];
const cableC = [[-0.96, 0.62, -1.22], [-1.18, 0.04, -1.18], [-1.04, -0.02, -0.92], [-0.85, -0.06, -0.4]];

function Cable({ points, radius = 0.018 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point))), [points]);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 48, radius, 7, false), [curve, radius]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#1b1b20" roughness={0.82} metalness={0.12} />
    </mesh>
  );
}

function WallPanels() {
  return (
    <group position={[0, 2.1, -1.4]}>
      <RoundedBox args={[1.9, 2.2, 0.055]} radius={0.025} smoothness={2} position={[-1.72, 0.5, 0]}>
        <meshStandardMaterial color="#686770" roughness={0.96} />
      </RoundedBox>
      <RoundedBox args={[1.85, 2.2, 0.055]} radius={0.025} smoothness={2} position={[0.15, 0.5, 0]}>
        <meshStandardMaterial color="#85838a" roughness={0.96} />
      </RoundedBox>
      <RoundedBox args={[0.065, 3.9, 0.08]} radius={0.018} smoothness={2} position={[2.6, 0.25, 0.02]}>
        <meshStandardMaterial color="#56515a" roughness={0.8} />
      </RoundedBox>
      <mesh position={[0, -0.66, 0.015]}>
        <boxGeometry args={[6.8, 0.018, 0.04]} />
        <meshStandardMaterial color="#4b484e" roughness={0.85} />
      </mesh>
    </group>
  );
}

function LaptopStand() {
  return (
    <group>
      {[-0.82, 0.82].map(x => (
        <group key={x}>
          <RoundedBox args={[0.15, 0.055, 1.48]} radius={0.025} smoothness={3} position={[x, 0.85, 0.02]}>
            <meshStandardMaterial color="#b5b4bb" metalness={0.84} roughness={0.27} />
          </RoundedBox>
          <RoundedBox args={[0.13, 0.045, 0.22]} radius={0.02} smoothness={3} position={[x, 0.825, 0.62]}>
            <meshStandardMaterial color="#8f9099" metalness={0.72} roughness={0.3} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

function Chair() {
  return (
    <group position={[-2.55, 0, 2.1]} rotation={[0, 0.16, 0]}>
      <RoundedBox args={[1.05, 0.16, 0.82]} radius={0.13} smoothness={5} position={[0, 0.66, 0]}>
        <meshStandardMaterial color="#25252c" roughness={0.88} />
      </RoundedBox>
      <RoundedBox args={[1.1, 1.24, 0.16]} radius={0.18} smoothness={6} position={[0, 1.36, -0.34]}>
        <meshStandardMaterial color="#f0eef1" roughness={0.58} />
      </RoundedBox>
      <RoundedBox args={[0.82, 0.84, 0.11]} radius={0.14} smoothness={5} position={[0, 1.38, -0.23]}>
        <meshStandardMaterial color="#30323a" roughness={0.9} />
      </RoundedBox>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.52, 24]} />
        <meshStandardMaterial color="#c7c7cc" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.08, 32]} />
        <meshStandardMaterial color="#d8d6db" metalness={0.62} roughness={0.4} />
      </mesh>
      {[0, 1, 2, 3, 4].map(index => (
        <group key={index} rotation={[0, index * Math.PI * 0.4, 0]}>
          <mesh position={[0.34, 0.065, 0]}>
            <boxGeometry args={[0.72, 0.065, 0.09]} />
            <meshStandardMaterial color="#e2e0e4" metalness={0.5} roughness={0.38} />
          </mesh>
          <mesh position={[0.72, 0.035, 0]}>
            <sphereGeometry args={[0.09, 16, 12]} />
            <meshStandardMaterial color="#27272d" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function DeskScene() {
  return (
    <group>
      <WallPanels />
      <mesh position={[0, -0.18, -0.2]}>
        <boxGeometry args={[40, 0.22, 40]} />
        <meshStandardMaterial color="#17171d" roughness={0.92} />
      </mesh>
      <RoundedBox args={[5.85, 0.2, 2.86]} radius={0.15} smoothness={5} position={[0, 0.72, 0]}>
        <meshStandardMaterial color="#5b5558" roughness={0.38} metalness={0.08} />
      </RoundedBox>
      <RoundedBox args={[5.84, 0.33, 0.16]} radius={0.055} smoothness={4} position={[0, 0.48, 1.39]}>
        <meshStandardMaterial color="#d2cdd0" roughness={0.35} metalness={0.06} />
      </RoundedBox>
      <mesh position={[0, 0.33, 1.33]}>
        <boxGeometry args={[5.45, 0.025, 0.025]} />
        <meshStandardMaterial color="#f0eaeb" roughness={0.28} />
      </mesh>
      <LaptopStand />
      <mesh position={[0, 0.72, -1.27]}>
        <boxGeometry args={[5.4, 0.05, 0.06]} />
        <meshStandardMaterial color="#28262b" roughness={0.45} />
      </mesh>
      <Cable points={cableA} radius={0.016} />
      <Cable points={cableB} radius={0.012} />
      <Cable points={cableC} radius={0.014} />
      <group position={[-1.82, 0.86, -0.86]}>
        <RoundedBox args={[0.92, 0.13, 0.72]} radius={0.045} smoothness={3}>
          <meshStandardMaterial color="#2a2a30" roughness={0.42} metalness={0.38} />
        </RoundedBox>
        <RoundedBox args={[0.88, 0.018, 0.68]} radius={0.025} smoothness={3} position={[0, 0.078, 0]}>
          <meshStandardMaterial color="#494850" roughness={0.52} />
        </RoundedBox>
      </group>
      <Chair />
    </group>
  );
}