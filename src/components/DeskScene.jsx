import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const makeRacketWirePositions = radius => {
  const result = [];
  const divisions = 9;
  for (let i = -divisions; i <= divisions; i++) {
    const offset = (i / divisions) * radius * 0.92;
    const half = Math.sqrt(Math.max(0, radius * radius * 0.92 * 0.92 - offset * offset));
    result.push(-half, -offset, 0.018, half, -offset, 0.018);
    result.push(offset, -half, 0.02, offset, half, 0.02);
  }
  return new Float32Array(result);
};

function RacketWires() {
  const positions = useMemo(() => makeRacketWirePositions(0.47), []);
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#a9a2b4" transparent opacity={0.74} />
    </lineSegments>
  );
}

function RacketLamp({ on, hue, onToggle }) {
  const lensColor = useMemo(() => new THREE.Color().setHSL(hue / 360, 0.9, 0.62), [hue]);
  return (
    <group position={[2.23, 1.91, -0.17]} onClick={event => { event.stopPropagation(); onToggle(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 0.085, 48]} />
        <meshStandardMaterial color="#dedde1" metalness={0.63} roughness={0.27} />
      </mesh>
      <mesh position={[0, 0.095, 0]}>
        <cylinderGeometry args={[0.17, 0.18, 0.025, 48]} />
        <meshStandardMaterial color="#8d8992" metalness={0.5} roughness={0.34} />
      </mesh>
      <RoundedBox args={[0.18, 1.22, 0.15]} radius={0.075} smoothness={6} position={[0, 0.76, 0]}>
        <meshStandardMaterial color="#e3e1e5" metalness={0.45} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.11, 0.55, 0.17]} radius={0.045} smoothness={4} position={[0, 0.68, 0.018]}>
        <meshStandardMaterial color="#c5c1ca" metalness={0.34} roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0.96, 0.095]}>
        <sphereGeometry args={[0.045, 24, 18]} />
        <meshStandardMaterial color="#d94d42" roughness={0.42} />
      </mesh>
      <mesh position={[0.045, 1.08, 0.095]}>
        <sphereGeometry args={[0.022, 16, 12]} />
        <meshBasicMaterial color={on ? '#64e3a0' : '#655e6d'} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <cylinderGeometry args={[0.06, 0.07, 0.18, 24]} />
        <meshStandardMaterial color="#d9d7dc" metalness={0.54} roughness={0.32} />
      </mesh>
      <group position={[0, 1.94, 0]}>
        <mesh>
          <torusGeometry args={[0.49, 0.035, 12, 64]} />
          <meshStandardMaterial color="#a5a1aa" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.444, 0.012, 8, 64]} />
          <meshStandardMaterial color="#77727e" metalness={0.8} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, -0.018]}>
          <circleGeometry args={[0.46, 64]} />
          <meshBasicMaterial color="#b9b3c2" transparent opacity={0.055} side={THREE.DoubleSide} />
        </mesh>
        <RacketWires />
        <mesh position={[0, -0.29, 0.03]}>
          <sphereGeometry args={[0.042, 20, 16]} />
          <meshStandardMaterial color={on ? lensColor : '#494550'} emissive={on ? lensColor : '#000000'} emissiveIntensity={on ? 2.8 : 0.05} />
        </mesh>
        <pointLight position={[0, -0.25, 0.12]} color={lensColor} intensity={on ? 2.5 : 0} distance={2.8} decay={2} />
      </group>
    </group>
  );
}

function Shelf({ position, size }) {
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.075} smoothness={5}>
        <meshStandardMaterial color="#d2cdd0" metalness={0.06} roughness={0.34} />
      </RoundedBox>
      <mesh position={[0, size[1] * 0.51, 0]}>
        <boxGeometry args={[size[0] - 0.12, 0.018, size[2] - 0.12]} />
        <meshStandardMaterial color="#aaa4a9" metalness={0.08} roughness={0.42} />
      </mesh>
      <mesh position={[0, -size[1] * 0.51 + 0.028, size[2] * 0.5 - 0.06]}>
        <boxGeometry args={[size[0] - 0.14, 0.012, 0.012]} />
        <meshStandardMaterial color="#ece8ea" roughness={0.24} />
      </mesh>
    </group>
  );
}

function AcousticPanel({ position, width, height, color }) {
  return (
    <group position={position}>
      <RoundedBox args={[width, height, 0.065]} radius={0.025} smoothness={3}>
        <meshStandardMaterial color={color} roughness={0.96} />
      </RoundedBox>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  );
}

function Cable({ points, radius = 0.012 }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point))), [points]);
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 42, radius, 6, false), [curve, radius]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#17171c" roughness={0.84} metalness={0.08} />
    </mesh>
  );
}

function Wall() {
  return (
    <group>
      <mesh position={[0, 3.6, -1.05]}>
        <boxGeometry args={[12, 7.3, 0.28]} />
        <meshStandardMaterial color="#aaa5a4" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.6, -0.895]}>
        <planeGeometry args={[11.8, 7.1]} />
        <meshStandardMaterial color="#c9c5c4" roughness={0.95} />
      </mesh>
      <AcousticPanel position={[-2.5, 4.72, -0.86]} width={1.75} height={2.25} color="#a7a5ad" />
      <AcousticPanel position={[-0.72, 4.74, -0.86]} width={1.68} height={2.22} color="#c0bdc3" />
      <mesh position={[-4.62, 3.28, -0.86]}>
        <boxGeometry args={[0.12, 6.55, 0.1]} />
        <meshStandardMaterial color="#827b73" roughness={0.75} />
      </mesh>
      <mesh position={[4.62, 3.28, -0.86]}>
        <boxGeometry args={[0.12, 6.55, 0.1]} />
        <meshStandardMaterial color="#8b8480" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.85, -0.83]}>
        <boxGeometry args={[8.95, 0.04, 0.055]} />
        <meshStandardMaterial color="#9d9897" roughness={0.9} />
      </mesh>
    </group>
  );
}

function MarbleFloor() {
  const veins = useMemo(() => {
    const paths = [];
    for (let i = 0; i < 8; i++) {
      const z = -2.8 + i * 0.82;
      const points = [];
      for (let j = 0; j < 8; j++) {
        const x = -5.8 + j * 1.65;
        const zz = z + Math.sin(i * 4.1 + j * 2.3) * 0.12;
        points.push(new THREE.Vector3(x, 0.006 + i * 0.0002, zz));
      }
      paths.push(new THREE.CatmullRomCurve3(points));
    }
    return paths.map(path => new THREE.TubeGeometry(path, 28, 0.008, 4, false));
  }, []);
  return (
    <group>
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[30, 0.22, 30]} />
        <meshStandardMaterial color="#a6a0a1" roughness={0.38} />
      </mesh>
      {veins.map((geometry, index) => (
        <mesh key={index} geometry={geometry}>
          <meshStandardMaterial color="#6e6a6e" roughness={0.55} />
        </mesh>
      ))}
    </group>
  );
}

function ChairWheel({ position }) {
  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.16, 20]} />
        <meshStandardMaterial color="#22232a" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.12, 16]} />
        <meshStandardMaterial color="#b5b3b8" metalness={0.68} roughness={0.32} />
      </mesh>
    </group>
  );
}

function Chair({ onSpin }) {
  const chair = useRef();
  const targetAngle = useRef(0.12);
  useFrame((_, delta) => {
    if (chair.current) chair.current.rotation.y = THREE.MathUtils.damp(chair.current.rotation.y, targetAngle.current, 3.2, delta);
  });
  return (
    <group ref={chair} position={[-3.12, 0, 1.55]} rotation={[0, 0.12, 0]} onClick={event => { event.stopPropagation(); targetAngle.current += 0.72; onSpin?.(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <RoundedBox args={[1.08, 0.17, 0.82]} radius={0.13} smoothness={6} position={[0, 0.87, 0]}>
        <meshStandardMaterial color="#136c6e" roughness={0.96} />
      </RoundedBox>
      <RoundedBox args={[1.18, 0.09, 0.88]} radius={0.16} smoothness={5} position={[0, 0.94, 0]}>
        <meshStandardMaterial color="#17252b" roughness={0.88} />
      </RoundedBox>
      <group position={[0, 1.58, -0.34]}>
        <RoundedBox args={[1.08, 1.28, 0.14]} radius={0.2} smoothness={6}>
          <meshStandardMaterial color="#eeecef" roughness={0.55} />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.97, 0.09]} radius={0.17} smoothness={5} position={[0, 0, 0.085]}>
          <meshStandardMaterial color="#252831" roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[0.1, 1.06, 0.13]} radius={0.04} smoothness={4} position={[-0.5, 0, 0.09]}>
          <meshStandardMaterial color="#e7e5e9" roughness={0.47} />
        </RoundedBox>
        <RoundedBox args={[0.1, 1.06, 0.13]} radius={0.04} smoothness={4} position={[0.5, 0, 0.09]}>
          <meshStandardMaterial color="#e7e5e9" roughness={0.47} />
        </RoundedBox>
      </group>
      <RoundedBox args={[0.13, 0.52, 0.12]} radius={0.045} smoothness={4} position={[-0.58, 1.03, 0.05]}>
        <meshStandardMaterial color="#eeeeef" roughness={0.48} />
      </RoundedBox>
      <RoundedBox args={[0.13, 0.52, 0.12]} radius={0.045} smoothness={4} position={[0.58, 1.03, 0.05]}>
        <meshStandardMaterial color="#eeeeef" roughness={0.48} />
      </RoundedBox>
      <RoundedBox args={[0.4, 0.1, 0.23]} radius={0.075} smoothness={5} position={[-0.58, 1.31, 0.06]}>
        <meshStandardMaterial color="#292a31" roughness={0.82} />
      </RoundedBox>
      <RoundedBox args={[0.4, 0.1, 0.23]} radius={0.075} smoothness={5} position={[0.58, 1.31, 0.06]}>
        <meshStandardMaterial color="#292a31" roughness={0.82} />
      </RoundedBox>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.075, 0.09, 0.58, 24]} />
        <meshStandardMaterial color="#c9c7cd" metalness={0.78} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.23, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.07, 32]} />
        <meshStandardMaterial color="#d3d1d5" metalness={0.68} roughness={0.38} />
      </mesh>
      {[0, 1, 2, 3, 4].map(index => {
        const angle = index * Math.PI * 2 / 5;
        const x = Math.cos(angle) * 0.48;
        const z = Math.sin(angle) * 0.48;
        return (
          <group key={index}>
            <mesh position={[x * 0.5, 0.16, z * 0.5]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[0.64, 0.065, 0.075]} />
              <meshStandardMaterial color="#e4e2e6" metalness={0.54} roughness={0.35} />
            </mesh>
            <ChairWheel position={[x, 0.1, z]} />
          </group>
        );
      })}
    </group>
  );
}

function MousePad({ onClickMouse }) {
  return (
    <group position={[0.43, 1.945, 0.18]}>
      <RoundedBox args={[1.56, 0.045, 1.12]} radius={0.1} smoothness={6}>
        <meshStandardMaterial color="#25252c" roughness={0.96} />
      </RoundedBox>
      <mesh position={[0, 0.026, 0]}>
        <planeGeometry args={[1.47, 1.03]} />
        <meshStandardMaterial color="#1b1c22" roughness={1} />
      </mesh>
      <mesh position={[0.28, 0.105, -0.04]} rotation={[-0.08, -0.18, 0]} scale={[0.135, 0.078, 0.19]} onClick={event => { event.stopPropagation(); onClickMouse(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#e1dfe2" metalness={0.17} roughness={0.34} />
      </mesh>
      <mesh position={[0.28, 0.178, -0.12]}>
        <boxGeometry args={[0.012, 0.008, 0.12]} />
        <meshStandardMaterial color="#89858c" roughness={0.4} />
      </mesh>
    </group>
  );
}

function DecorativeOrb({ on, hue, onToggle }) {
  const color = useMemo(() => new THREE.Color().setHSL(hue / 360, 0.86, 0.6), [hue]);
  return (
    <group position={[3.42, 2.13, 0.28]} onClick={event => { event.stopPropagation(); onToggle(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh>
        <sphereGeometry args={[0.16, 40, 32]} />
        <meshPhysicalMaterial color={on ? color : '#38343d'} roughness={0.12} metalness={0.08} transmission={0.7} thickness={0.65} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.08, 24, 20]} />
        <meshBasicMaterial color={on ? color : '#25232b'} />
      </mesh>
      <pointLight color={color} intensity={on ? 1.2 : 0} distance={1.7} />
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.095, 0.11, 0.04, 28]} />
        <meshStandardMaterial color="#716c76" metalness={0.75} roughness={0.24} />
      </mesh>
    </group>
  );
}

export function DeskScene({ onLamp, lampOn, lampHue, onOrb, orbOn, onMouse, onChair }) {
  return (
    <group>
      <Wall />
      <MarbleFloor />
      <Shelf position={[-0.8, 1.88, 0.1]} size={[7.45, 0.18, 1.52]} />
      <Shelf position={[3.74, 1.94, -0.28]} size={[1.52, 0.15, 1.22]} />
      <mesh position={[0, 1.55, -0.64]}>
        <boxGeometry args={[6.7, 0.08, 0.12]} />
        <meshStandardMaterial color="#e9e5e7" roughness={0.72} />
      </mesh>
      <RacketLamp on={lampOn} hue={lampHue} onToggle={onLamp} />
      <MousePad onClickMouse={onMouse} />
      <DecorativeOrb on={orbOn} hue={(lampHue + 32) % 360} onToggle={onOrb} />
      <Cable points={[[0.02, 1.83, -0.63], [0.05, 1.28, -0.78], [-0.04, 0.74, -0.8], [0.1, 0.05, -0.4]]} radius={0.013} />
      <Cable points={[[1.1, 1.84, -0.63], [1.16, 1.22, -0.74], [1.07, 0.76, -0.74], [1.34, 0.02, -0.32]]} radius={0.01} />
      <Cable points={[[2.13, 1.82, -0.55], [2.3, 1.4, -0.68], [2.5, 0.8, -0.58], [2.34, 0.02, -0.24]]} radius={0.012} />
      <Chair onSpin={onChair} />
      <group position={[-2.3, 4.72, -0.76]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.32, 0.025, 0.38]} />
          <meshStandardMaterial color="#f1eff0" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
