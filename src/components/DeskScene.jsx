import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Shelf({ position, size }) {
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.07} smoothness={6}>
        <meshStandardMaterial color="#d5d0d1" metalness={0.035} roughness={0.32} />
      </RoundedBox>
      <mesh position={[0, -size[1] * 0.5 + 0.012, size[2] * 0.5 - 0.045]}>
        <boxGeometry args={[size[0] - 0.16, 0.018, 0.014]} />
        <meshStandardMaterial color="#f0ecee" roughness={0.28} />
      </mesh>
    </group>
  );
}

function WallPanel({ position, width, height, color }) {
  return (
    <group position={position}>
      <RoundedBox args={[width, height, 0.055]} radius={0.018} smoothness={3}>
        <meshStandardMaterial color={color} roughness={0.98} />
      </RoundedBox>
      <mesh position={[0, 0, 0.029]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  );
}

function Wall() {
  return (
    <group>
      <mesh position={[0, 3.6, -1.12]}>
        <boxGeometry args={[12, 7.4, 0.28]} />
        <meshStandardMaterial color="#aaa6a6" roughness={0.94} />
      </mesh>
      <mesh position={[0, 3.6, -0.965]}>
        <planeGeometry args={[11.8, 7.2]} />
        <meshStandardMaterial color="#c9c5c4" roughness={0.97} />
      </mesh>
      <WallPanel position={[-2.55, 4.92, -0.925]} width={1.72} height={2.25} color="#a6a5ad" />
      <WallPanel position={[-0.76, 4.92, -0.925]} width={1.7} height={2.25} color="#c2c0c6" />
      <mesh position={[-4.67, 3.25, -0.92]}>
        <boxGeometry args={[0.12, 6.5, 0.1]} />
        <meshStandardMaterial color="#817b73" roughness={0.78} />
      </mesh>
      <mesh position={[4.65, 3.25, -0.92]}>
        <boxGeometry args={[0.12, 6.5, 0.1]} />
        <meshStandardMaterial color="#8c8580" roughness={0.78} />
      </mesh>
    </group>
  );
}

function Floor() {
  const veins = useMemo(() => {
    const geometries = [];
    for (let line = 0; line < 11; line++) {
      const z = -4.2 + line * 0.78;
      const points = [];
      for (let step = 0; step < 9; step++) {
        const x = -7 + step * 1.75;
        points.push(new THREE.Vector3(x, 0.004, z + Math.sin(line * 2.8 + step * 1.7) * 0.16));
      }
      geometries.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 32, 0.007 + (line % 3) * 0.002, 4, false));
    }
    return geometries;
  }, []);
  return (
    <group>
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[32, 0.22, 32]} />
        <meshStandardMaterial color="#aca6a7" roughness={0.4} />
      </mesh>
      {veins.map((geometry, index) => (
        <mesh key={index} geometry={geometry}>
          <meshStandardMaterial color={index % 2 ? "#777278" : "#898387"} roughness={0.54} />
        </mesh>
      ))}
    </group>
  );
}

function Cable({ points, radius = 0.012 }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
    return new THREE.TubeGeometry(curve, 48, radius, 7, false);
  }, [points, radius]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#19191e" roughness={0.86} />
    </mesh>
  );
}

function PadStitching() {
  const lines = useMemo(() => {
    const geometries = [];
    for (let i = 0; i < 20; i++) {
      const x = -0.84 + i * 0.088;
      const pts = [new THREE.Vector3(x, 0.043, -0.53), new THREE.Vector3(x + 0.12, 0.043, 0.53)];
      geometries.push(new THREE.BufferGeometry().setFromPoints(pts));
    }
    return geometries;
  }, []);
  return (
    <group>
      {lines.map((geometry, index) => (
        <line key={index} geometry={geometry}>
          <lineBasicMaterial color="#777780" transparent opacity={0.11} />
        </line>
      ))}
    </group>
  );
}

function LogitechM196({ onClick }) {
  const shellMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d5d5d8", roughness: 0.38, metalness: 0.1 }), []);
  const baseMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#35363c", roughness: 0.68, metalness: 0.12 }), []);
  return (
    <group position={[0.18, 0.1, -0.06]} rotation={[0, -0.18, 0]} onClick={event => { event.stopPropagation(); onClick?.(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh position={[0, 0.035, 0.02]} scale={[0.245, 0.09, 0.385]}>
        <sphereGeometry args={[1, 48, 32]} />
        <primitive object={baseMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.085, -0.015]} scale={[0.235, 0.13, 0.355]}>
        <sphereGeometry args={[1, 48, 32]} />
        <primitive object={shellMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0.198, -0.13]} scale={[0.105, 0.026, 0.11]}>
        <sphereGeometry args={[1, 28, 20]} />
        <meshStandardMaterial color="#25262b" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.2, -0.132]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.034, 0.034, 0.075, 24]} />
        <meshStandardMaterial color="#898a91" roughness={0.62} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.19, 0.2]}>
        <boxGeometry args={[0.016, 0.008, 0.12]} />
        <meshStandardMaterial color="#777981" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.188, 0.21]}>
        <sphereGeometry args={[0.018, 16, 12]} />
        <meshStandardMaterial color="#46474e" roughness={0.45} />
      </mesh>
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * 0.118, 0.115, 0]} scale={[0.006, 0.008, 0.25]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#777980" roughness={0.56} />
        </mesh>
      ))}
    </group>
  );
}

function MousePad({ onMouse }) {
  return (
    <group position={[0.7, 1.98, 0.2]}>
      <RoundedBox args={[1.95, 0.062, 1.34]} radius={0.095} smoothness={7}>
        <meshStandardMaterial color="#111217" roughness={0.92} />
      </RoundedBox>
      <RoundedBox args={[1.88, 0.014, 1.27]} radius={0.075} smoothness={6} position={[0, 0.034, 0]}>
        <meshStandardMaterial color="#292a30" roughness={0.98} />
      </RoundedBox>
      <mesh position={[0, 0.043, 0]}>
        <planeGeometry args={[1.78, 1.17]} />
        <meshStandardMaterial color="#202127" roughness={1} />
      </mesh>
      <PadStitching />
      <mesh position={[0.62, 0.047, 0.48]}>
        <boxGeometry args={[0.22, 0.002, 0.002]} />
        <meshBasicMaterial color="#74747b" transparent opacity={0.6} />
      </mesh>
      <LogitechM196 onClick={onMouse} />
    </group>
  );
}

function RGBOrb({ on, hue, onToggle }) {
  const color = useMemo(() => new THREE.Color().setHSL(hue / 360, 0.88, 0.6), [hue]);
  const glow = useRef();
  useFrame((_, delta) => {
    if (glow.current) glow.current.intensity = THREE.MathUtils.damp(glow.current.intensity, on ? 1.1 : 0, 4, delta);
  });
  return (
    <group position={[3.58, 2.175, 0.28]} onClick={event => { event.stopPropagation(); onToggle(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh>
        <sphereGeometry args={[0.145, 40, 32]} />
        <meshPhysicalMaterial color={on ? color : "#3a3740"} roughness={0.13} metalness={0.08} transmission={0.7} thickness={0.5} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.07, 24, 18]} />
        <meshBasicMaterial color={on ? color : "#28252d"} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.035, 28]} />
        <meshStandardMaterial color="#77727b" metalness={0.75} roughness={0.25} />
      </mesh>
      <pointLight ref={glow} color={color} intensity={on ? 1.1 : 0} distance={2.5} decay={2} />
    </group>
  );
}

function ChairWheel({ position }) {
  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 0.16, 20]} />
        <meshStandardMaterial color="#23242a" roughness={0.82} />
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

export function DeskScene({ lampOn, lampHue, onLamp, onMouse, onChair }) {
  return (
    <group>
      <Wall />
      <Floor />
      <Shelf position={[-1.1, 1.88, 0.1]} size={[3.6, 0.18, 1.52]} />
      <Shelf position={[2.35, 1.94, -0.28]} size={[3.25, 0.15, 1.22]} />
      <mesh position={[0.55, 1.7, -0.82]}>
        <boxGeometry args={[5.8, 0.08, 0.08]} />
        <meshStandardMaterial color="#d7d2d4" roughness={0.72} />
      </mesh>
      <MousePad onMouse={onMouse} />
      <RGBOrb on={lampOn} hue={lampHue} onToggle={onLamp} />
      <Cable points={[[0.02, 1.83, -0.63], [0.05, 1.28, -0.78], [-0.04, 0.74, -0.8], [0.1, 0.05, -0.4]]} radius={0.013} />
      <Cable points={[[1.1, 1.84, -0.63], [1.16, 1.22, -0.74], [1.07, 0.76, -0.74], [1.34, 0.02, -0.32]]} radius={0.01} />
      <Cable points={[[2.13, 1.82, -0.55], [2.3, 1.4, -0.68], [2.5, 0.8, -0.58], [2.34, 0.02, -0.24]]} radius={0.012} />
      <Chair onSpin={onChair} />
    </group>
  );
}