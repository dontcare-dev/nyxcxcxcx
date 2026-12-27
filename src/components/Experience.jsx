import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, OrbitControls, RoundedBox } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import PortfolioOS from './PortfolioOS.jsx';
import { DeskScene } from './DeskScene.jsx';
import { Mascots } from './Mascots.jsx';

function PointerSway({ disabled, children }) {
  const root = useRef();
  const { pointer } = useThree();
  useFrame(() => {
    if (!root.current || disabled) return;
    root.current.rotation.y += (pointer.x * 0.018 - root.current.rotation.y) * 0.018;
    root.current.rotation.x += (-pointer.y * 0.008 - root.current.rotation.x) * 0.018;
  });
  return <group ref={root}>{children}</group>;
}

function CameraRig({ controls, focused, isMobile, resetKey }) {
  const { camera } = useThree();
  const destination = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const animating = useRef(true);
  useEffect(() => {
    animating.current = true;
  }, [focused, isMobile, resetKey]);
  useFrame((_, delta) => {
    if (!animating.current) return;
    const deskPosition = isMobile ? [0.1, 3.65, 11.6] : [0.1, 3.45, 9.9];
    const screenPosition = isMobile ? [-1.55, 2.86, 5.3] : [-1.55, 2.82, 2.95];
    destination.current.set(...(focused ? screenPosition : deskPosition));
    target.current.set(...(focused ? [-1.55, 2.78, -0.62] : [0, 2.25, -0.05]));
    const easing = 1 - Math.exp(-delta * 3.3);
    camera.position.lerp(destination.current, easing);
    if (controls.current) {
      controls.current.target.lerp(target.current, easing);
      controls.current.update();
      if (camera.position.distanceTo(destination.current) < 0.015 && controls.current.target.distanceTo(target.current) < 0.015) {
        camera.position.copy(destination.current);
        controls.current.target.copy(target.current);
        controls.current.update();
        animating.current = false;
      }
    } else {
      camera.lookAt(target.current);
      if (camera.position.distanceTo(destination.current) < 0.015) animating.current = false;
    }
  });
  return null;
}

function Keyboard({ onKeyboard }) {
  const mesh = useRef();
  const positions = useMemo(() => {
    const keys = [];
    const rows = [14, 14, 13, 12, 8];
    rows.forEach((count, row) => {
      for (let column = 0; column < count; column++) {
        const gap = 0.137;
        const width = row === 4 && column === 3 ? 0.42 : 0.115;
        const x = (column - (count - 1) / 2) * gap;
        const z = -0.37 + row * 0.17;
        keys.push({ x, z, width });
      }
    });
    return keys;
  }, []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#25272c', roughness: 0.44, metalness: 0.18 }), []);
  useEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    positions.forEach((item, index) => {
      dummy.position.set(item.x, 2.055, item.z);
      dummy.scale.set(item.width, 0.025, 0.12);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [positions]);
  return <instancedMesh ref={mesh} args={[geometry, material, positions.length]} onClick={event => { event.stopPropagation(); onKeyboard?.(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'} />;
}

function LaptopScreen({ pcOn, onPower, discord, browserState, quality, reducedMotion }) {
  return (
    <group>
      <RoundedBox args={[2.34, 1.57, 0.095]} radius={0.07} smoothness={6} position={[0, 2.83, -0.58]}>
        <meshStandardMaterial color="#17191d" metalness={0.78} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[2.22, 1.45, 0.022]} radius={0.035} smoothness={5} position={[0, 2.83, -0.523]}>
        <meshBasicMaterial color="#030406" />
      </RoundedBox>
      <mesh position={[0, 2.83, -0.507]}>
        <planeGeometry args={[2.18, 1.405]} />
        <meshBasicMaterial color="#08090d" />
      </mesh>
      <Html transform center position={[0, 2.83, -0.5]} scale={0.00213} zIndexRange={[20, 0]} style={{ width: '1024px', height: '660px', pointerEvents: 'auto' }}>
        <div className="screen-html">
          {pcOn ? (
            <PortfolioOS discord={discord} browserState={browserState} quality={quality} onPower={onPower} reducedMotion={reducedMotion} />
          ) : (
            <div className="screen-off">
              <button className="screen-wake" onClick={onPower} aria-label="Power on computer" />
            </div>
          )}
        </div>
      </Html>
      <mesh position={[0, 3.565, -0.515]}>
        <sphereGeometry args={[0.012, 12, 10]} />
        <meshBasicMaterial color="#343139" />
      </mesh>
    </group>
  );
}

function Laptop({ pcOn, onPower, discord, browserState, quality, reducedMotion, onKeyboard }) {
  const buttonMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#bbb8c0', metalness: 0.78, roughness: 0.24 }), []);
  return (
    <group position={[-1.55, 0, 0]}>
      <RoundedBox args={[2.47, 0.105, 1.55]} radius={0.075} smoothness={7} position={[0, 1.99, 0]}>
        <meshStandardMaterial color="#92959b" metalness={0.86} roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[2.4, 0.028, 1.47]} radius={0.05} smoothness={6} position={[0, 2.058, 0]}>
        <meshStandardMaterial color="#6a6d74" metalness={0.72} roughness={0.38} />
      </RoundedBox>
      <mesh position={[0, 2.046, 0.06]}>
        <boxGeometry args={[2.25, 0.008, 0.9]} />
        <meshStandardMaterial color="#22252b" roughness={0.64} metalness={0.24} />
      </mesh>
      <Keyboard onKeyboard={onKeyboard} />
      <RoundedBox args={[0.66, 0.012, 0.34]} radius={0.025} smoothness={5} position={[0, 2.056, 0.52]}>
        <meshStandardMaterial color="#a4a7ad" metalness={0.56} roughness={0.33} />
      </RoundedBox>
      <RoundedBox args={[0.48, 0.008, 0.012]} radius={0.004} smoothness={3} position={[0, 2.056, 0.69]}>
        <meshBasicMaterial color="#c7c7ca" />
      </RoundedBox>
      <mesh position={[1.02, 2.063, 0.66]} rotation={[Math.PI / 2, 0, 0]} onClick={event => { event.stopPropagation(); onPower(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
        <cylinderGeometry args={[0.042, 0.042, 0.018, 32]} />
        <primitive object={buttonMaterial} attach="material" />
      </mesh>
      <mesh position={[1.02, 2.078, 0.66]}>
        <ringGeometry args={[0.052, 0.06, 32]} />
        <meshBasicMaterial color={pcOn ? '#a78ae9' : '#5a5661'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.045, -0.65]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.043, 0.043, 0.07, 32]} />
        <meshStandardMaterial color="#565860" metalness={0.82} roughness={0.24} />
      </mesh>
      <LaptopScreen pcOn={pcOn} onPower={onPower} discord={discord} browserState={browserState} quality={quality} reducedMotion={reducedMotion} />
      <mesh position={[0.9, 2.67, -0.519]}>
        <circleGeometry args={[0.048, 32]} />
        <meshBasicMaterial color="#efedf1" />
      </mesh>
      <mesh position={[0.9, 2.67, -0.515]}>
        <circleGeometry args={[0.036, 28]} />
        <meshBasicMaterial color="#9b999f" />
      </mesh>
      <mesh position={[-1.12, 2.03, 0.76]}>
        <boxGeometry args={[0.08, 0.008, 0.012]} />
        <meshBasicMaterial color="#555861" />
      </mesh>
    </group>
  );
}

function LampGlow({ on }) {
  const ref = useRef();
  useFrame(() => {
    if (ref.current) ref.current.intensity = THREE.MathUtils.damp(ref.current.intensity, on ? 1.2 : 0, 4, 1 / 60);
  });
  return <pointLight ref={ref} position={[2.23, 3.82, 0.18]} color="#a36cff" intensity={on ? 1.2 : 0} distance={3.8} decay={2} />;
}

function RoomObjects(props) {
  return (
    <group>
      <DeskScene {...props} />
      <Laptop {...props} />
      <Mascots onMascot={props.onMascot} />
      <LampGlow on={props.lampOn} />
    </group>
  );
}

function RoomInteraction({ onFocus }) {
  return (
    <mesh position={[-1.55, 2.83, -0.47]} onDoubleClick={event => { event.stopPropagation(); onFocus(); }} onPointerOver={() => document.body.style.cursor = 'zoom-in'} onPointerOut={() => document.body.style.cursor = 'auto'}>
      <planeGeometry args={[2.1, 1.32]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

export default function Experience(props) {
  const {
    quality, visible, isMobile, reducedMotion, cameraReset,
    focusMode, onFocusMode, pcOn, onPower, lampOn, lampHue, onLamp,
    orbOn, onOrb, discord, browserState, onMascot, onMouse, onKeyboard
  } = props;
  const controls = useRef();
  const dpr = quality === 'high' ? [1, 1.35] : quality === 'medium' ? [0.85, 1.05] : 0.75;
  const shadows = quality !== 'low';
  useEffect(() => {
    controls.current?.reset();
  }, [cameraReset]);
  return (
    <Canvas
      className="desk-canvas"
      shadows={shadows}
      dpr={dpr}
      frameloop={visible ? 'always' : 'never'}
      camera={{ position: isMobile ? (focusMode ? [-1.55, 2.86, 5.3] : [0.1, 3.65, 11.6]) : [0.1, 3.45, 9.9], fov: isMobile ? 44 : 39, near: 0.1, far: 60 }}
      gl={{ antialias: quality !== 'low', alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }}
      onCreated={({ gl, scene }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        scene.background = new THREE.Color('#19181d');
      }}
    >
      <color attach="background" args={['#19181d']} />
      <fog attach="fog" args={['#19181d', 13, 28]} />
      <ambientLight intensity={0.75} color="#edeaf0" />
      <hemisphereLight args={['#f2eef2', '#5f5961', 0.75]} />
      <directionalLight position={[-4, 7, 5]} intensity={2.2} color="#fff4ec" castShadow={shadows} shadow-mapSize-width={quality === 'high' ? 1024 : 512} shadow-mapSize-height={quality === 'high' ? 1024 : 512} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-5} />
      <pointLight position={[-2.8, 3.9, 0.3]} intensity={0.55} color="#9272c8" distance={6} />
      <Suspense fallback={null}>
        <Environment preset="apartment" environmentIntensity={0.42} />
      </Suspense>
      <PointerSway disabled={reducedMotion}>
        <RoomObjects {...props} />
        <RoomInteraction onFocus={() => onFocusMode(true)} />
      </PointerSway>
      {shadows && <ContactShadows position={[0, 0.012, 0]} opacity={0.22} scale={12} blur={3} far={4.2} resolution={256} />}
      <CameraRig controls={controls} focused={focusMode} isMobile={isMobile} resetKey={cameraReset} />
      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, 2.25, -0.05]}
        enablePan={false}
        enableDamping
        dampingFactor={0.085}
        minDistance={focusMode ? (isMobile ? 5.2 : 2.85) : (isMobile ? 8.6 : 7.2)}
        maxDistance={focusMode ? (isMobile ? 7.2 : 5.8) : 14}
        minPolarAngle={0.72}
        maxPolarAngle={1.55}
        rotateSpeed={0.42}
        zoomSpeed={0.55}
      />
    </Canvas>
  );
}
