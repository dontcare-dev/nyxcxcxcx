import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import PortfolioOS from './PortfolioOS.jsx';
import { DeskScene } from './DeskScene.jsx';
import { Mascots } from './Mascots.jsx';

function PointerTilt({ reducedMotion }) {
  const group = useRef();
  const { pointer } = useThree();
  useFrame(() => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += (pointer.x * 0.025 - group.current.rotation.y) * 0.025;
    group.current.rotation.x += (-pointer.y * 0.012 - group.current.rotation.x) * 0.025;
  });
  return null;
}

function KeyboardKeys() {
  const ref = useRef();
  const entries = useMemo(() => {
    const values = [];
    for (let row = 0; row < 5; row++) {
      const count = row === 4 ? 11 : 14;
      for (let col = 0; col < count; col++) {
        values.push([((col - (count - 1) / 2) * 0.167) + (row === 4 ? 0.13 : 0), 1.044, 0.02 + row * 0.19]);
      }
    }
    return values;
  }, []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#272a30', metalness: 0.24, roughness: 0.48 }), []);
  useEffect(() => {
    if (!ref.current) return;
    const helper = new THREE.Object3D();
    entries.forEach((position, index) => {
      helper.position.set(...position);
      helper.scale.set(0.135, 0.025, 0.145);
      helper.updateMatrix();
      ref.current.setMatrixAt(index, helper.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [entries]);
  return <instancedMesh ref={ref} args={[geometry, material, entries.length]} />;
}

function LaptopDisplay({ pcOn, onPower, discord, browserState, quality, reducedMotion }) {
  return (
    <group>
      <RoundedBox args={[2.72, 1.82, 0.105]} radius={0.085} smoothness={4} position={[0, 1.72, -0.73]}>
        <meshStandardMaterial color="#17191e" metalness={0.76} roughness={0.28} />
      </RoundedBox>
      <RoundedBox args={[2.56, 1.66, 0.022]} radius={0.045} smoothness={4} position={[0, 1.73, -0.666]}>
        <meshBasicMaterial color="#050609" />
      </RoundedBox>
      <mesh position={[0, 1.73, -0.648]}>
        <planeGeometry args={[2.51, 1.61]} />
        <meshBasicMaterial color="#09090e" />
      </mesh>
      <Html transform center position={[0, 1.73, -0.645]} scale={0.00243} zIndexRange={[20, 0]} style={{ width: '1024px', height: '640px', pointerEvents: pcOn ? 'auto' : 'none' }}>
        <div className="screen-html">
          {pcOn ? (
            <PortfolioOS discord={discord} browserState={browserState} quality={quality} onPower={onPower} reducedMotion={reducedMotion} />
          ) : (
            <div className="screen-off" aria-label="Computer powered off">
              <button className="screen-wake" onClick={onPower} aria-label="Power on computer" />
            </div>
          )}
        </div>
      </Html>
      <mesh position={[1.17, 0.91, 0.66]} rotation={[Math.PI / 2, 0, 0]} onClick={event => { event.stopPropagation(); onPower(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
        <cylinderGeometry args={[0.045, 0.045, 0.025, 32]} />
        <meshStandardMaterial color={pcOn ? '#a98cff' : '#45434e'} emissive={pcOn ? '#8a59e8' : '#000000'} emissiveIntensity={pcOn ? 1.3 : 0.1} metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0, 2.585, -0.665]}>
        <sphereGeometry args={[0.014, 12, 12]} />
        <meshBasicMaterial color="#28252f" />
      </mesh>
    </group>
  );
}

function Laptop({ pcOn, onPower, discord, browserState, quality, reducedMotion }) {
  return (
    <group>
      <RoundedBox args={[2.82, 0.14, 1.92]} radius={0.07} smoothness={5} position={[0, 0.94, 0]}>
        <meshStandardMaterial color="#686b72" metalness={0.82} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[2.72, 0.025, 1.82]} radius={0.045} smoothness={4} position={[0, 1.025, 0]}>
        <meshStandardMaterial color="#17191e" metalness={0.56} roughness={0.38} />
      </RoundedBox>
      <KeyboardKeys />
      <RoundedBox args={[0.55, 0.012, 0.34]} radius={0.025} smoothness={4} position={[0, 1.047, 0.63]}>
        <meshStandardMaterial color="#8c8f96" metalness={0.5} roughness={0.42} />
      </RoundedBox>
      <LaptopDisplay pcOn={pcOn} onPower={onPower} discord={discord} browserState={browserState} quality={quality} reducedMotion={reducedMotion} />
      <mesh position={[0, 1.03, -0.85]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.04, 32]} />
        <meshStandardMaterial color="#454950" metalness={0.8} roughness={0.32} />
      </mesh>
    </group>
  );
}

function MouseAndPad() {
  const mouse = useRef();
  useFrame(state => {
    if (mouse.current) mouse.current.position.y = 0.89 + Math.sin(state.clock.elapsedTime * 1.2) * 0.0015;
  });
  return (
    <group position={[1.82, 0, 0.28]}>
      <RoundedBox args={[1.36, 0.035, 1.02]} radius={0.12} smoothness={4} position={[0, 0.845, 0]}>
        <meshStandardMaterial color="#25252d" roughness={0.9} />
      </RoundedBox>
      <mesh ref={mouse} position={[0.1, 0.89, -0.02]} rotation={[-0.08, -0.22, 0]}>
        <capsuleGeometry args={[0.17, 0.31, 5, 16]} />
        <meshStandardMaterial color="#e5e3e6" metalness={0.13} roughness={0.35} />
      </mesh>
      <mesh position={[0.1, 1.02, -0.04]}>
        <boxGeometry args={[0.012, 0.015, 0.14]} />
        <meshStandardMaterial color="#8e8c96" />
      </mesh>
    </group>
  );
}

function RGBOrb({ on, hue, onClick }) {
  const glow = useRef();
  const color = useMemo(() => new THREE.Color().setHSL(hue / 360, 0.84, 0.58), [hue]);
  useFrame(() => {
    if (glow.current) glow.current.intensity = on ? 1.25 : 0;
  });
  return (
    <group position={[2.47, 1.05, 0.45]} onClick={event => { event.stopPropagation(); onClick(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <mesh>
        <sphereGeometry args={[0.16, 36, 28]} />
        <meshPhysicalMaterial color={on ? color : '#37343d'} roughness={0.12} metalness={0.1} transmission={0.66} thickness={0.7} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.09, 24, 20]} />
        <meshBasicMaterial color={on ? color : '#282630'} />
      </mesh>
      <pointLight ref={glow} color={color} intensity={on ? 1.25 : 0} distance={2.3} decay={2} />
      <mesh position={[0, -0.145, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.045, 32]} />
        <meshStandardMaterial color="#6f6b76" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Room({ pcOn, onPower, lampOn, lampHue, onLamp, discord, browserState, quality, reducedMotion, onMascot, isMobile }) {
  return (
    <group>
      <DeskScene />
      <Laptop pcOn={pcOn} onPower={onPower} discord={discord} browserState={browserState} quality={quality} reducedMotion={reducedMotion} />
      <MouseAndPad />
      <RGBOrb on={lampOn} hue={lampHue} onClick={onLamp} />
      <Mascots onMascot={onMascot} />
    </group>
  );
}

export default function Experience(props) {
  const { quality, visible, isMobile, reducedMotion, cameraReset } = props;
  const dpr = quality === 'high' ? [1, 1.5] : quality === 'medium' ? [0.85, 1.15] : 0.8;
  const shadows = quality !== 'low';
  const controls = useRef();
  useEffect(() => {
    controls.current?.reset();
  }, [cameraReset]);
  return (
    <Canvas
      className="desk-canvas"
      shadows={shadows}
      dpr={dpr}
      frameloop={visible ? 'always' : 'never'}
      camera={{ position: isMobile ? [4.8, 3.7, 9.2] : [4.15, 3.15, 8.4], fov: isMobile ? 42 : 36, near: 0.1, far: 70 }}
      gl={{ antialias: quality === 'high', alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }}
      onCreated={({ gl, scene }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.03;
        scene.background = new THREE.Color('#09090d');
      }}
    >
      <color attach="background" args={['#09090d']} />
      <fog attach="fog" args={['#09090d', 10, 24]} />
      <ambientLight intensity={0.6} color="#c9c4d5" />
      <directionalLight position={[-3, 7, 5]} intensity={2.1} color="#e6e1ef" castShadow={shadows} shadow-mapSize-width={quality === 'high' ? 1024 : 512} shadow-mapSize-height={quality === 'high' ? 1024 : 512} />
      <pointLight position={[-3, 2.8, -1]} intensity={1.2} color="#8759d7" distance={7} />
      <pointLight position={[3.5, 2.1, 0.8]} intensity={0.65} color="#9b70ec" distance={5} />
      <group>
        <PointerTilt reducedMotion={reducedMotion} />
        <Room {...props} />
      </group>
      {shadows && <ContactShadows position={[0, 0.65, 0]} opacity={0.32} scale={10} blur={2.5} far={3.5} resolution={quality === 'high' ? 512 : 256} />}
      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, 1.5, 0]}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={isMobile ? 6.5 : 5.5}
        maxDistance={isMobile ? 12 : 12.5}
        minPolarAngle={0.55}
        maxPolarAngle={1.52}
        rotateSpeed={0.45}
        zoomSpeed={0.55}
      />
    </Canvas>
  );
}