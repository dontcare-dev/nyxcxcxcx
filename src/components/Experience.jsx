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
    root.current.rotation.y += (pointer.x * 0.012 - root.current.rotation.y) * 0.014;
    root.current.rotation.x += (-pointer.y * 0.006 - root.current.rotation.x) * 0.014;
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
    const deskPosition = isMobile ? [0.05, 3.55, 11.9] : [0.05, 3.35, 10.1];
    const screenPosition = isMobile ? [-1.55, 2.92, 4.15] : [-1.55, 2.9, 3.15];
    destination.current.set(...(focused ? screenPosition : deskPosition));
    target.current.set(...(focused ? [-1.55, 2.88, -0.53] : [0, 2.35, -0.05]));
    const easing = 1 - Math.exp(-delta * 3.5);
    camera.position.lerp(destination.current, easing);
    if (controls.current) {
      controls.current.target.lerp(target.current, easing);
      controls.current.update();
      if (camera.position.distanceTo(destination.current) < 0.012 && controls.current.target.distanceTo(target.current) < 0.012) {
        camera.position.copy(destination.current);
        controls.current.target.copy(target.current);
        controls.current.update();
        animating.current = false;
      }
    } else {
      camera.lookAt(target.current);
      if (camera.position.distanceTo(destination.current) < 0.012) animating.current = false;
    }
  });
  return null;
}

function Keyboard({ onKeyboard }) {
  const mesh = useRef();
  const keys = useMemo(() => {
    const items = [];
    const rows = [14, 14, 13, 12, 9];
    rows.forEach((count, row) => {
      for (let column = 0; column < count; column++) {
        const width = row === 4 && column === 4 ? 0.36 : 0.112;
        const x = (column - (count - 1) / 2) * 0.137;
        const z = -0.36 + row * 0.16;
        items.push({ x, z, width });
      }
    });
    return items;
  }, []);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#282a30', roughness: 0.5, metalness: 0.16 }), []);
  useEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    keys.forEach((item, index) => {
      dummy.position.set(item.x, 2.086, item.z);
      dummy.scale.set(item.width, 0.025, 0.12);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, material, keys.length]}
      onClick={event => { event.stopPropagation(); onKeyboard?.(); }}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'auto'}
    />
  );
}

function SpeakerGrilles() {
  const holes = useMemo(() => {
    const values = [];
    for (let side of [-1, 1]) {
      for (let column = 0; column < 15; column++) {
        values.push([side * 1.02, 2.087, 0.08 + column * 0.027]);
      }
    }
    return values;
  }, []);
  const geometry = useMemo(() => new THREE.CylinderGeometry(0.008, 0.008, 0.003, 8), []);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#17191d', roughness: 0.85 }), []);
  const ref = useRef();
  useEffect(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    holes.forEach((point, index) => {
      dummy.position.set(...point);
      dummy.rotation.x = Math.PI / 2;
      dummy.updateMatrix();
      ref.current.setMatrixAt(index, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [holes]);
  return <instancedMesh ref={ref} args={[geometry, material, holes.length]} />;
}

function LaptopScreen({ pcOn, onPower, discord, browserState, quality, reducedMotion, onFocusMode }) {
  return (
    <group>
      <RoundedBox
        args={[2.55, 1.7, 0.105]}
        radius={0.075}
        smoothness={7}
        position={[0, 2.9, -0.6]}
        onDoubleClick={event => { event.stopPropagation(); onFocusMode(true); }}
      >
        <meshStandardMaterial color="#17191e" metalness={0.82} roughness={0.25} />
      </RoundedBox>
      <RoundedBox args={[2.44, 1.59, 0.024]} radius={0.045} smoothness={6} position={[0, 2.9, -0.537]}>
        <meshStandardMaterial color="#0a0b0f" metalness={0.3} roughness={0.2} />
      </RoundedBox>
      <mesh position={[0, 2.9, -0.519]}>
        <planeGeometry args={[2.38, 1.535]} />
        <meshBasicMaterial color="#050609" />
      </mesh>
      <Html
        transform
        center
        position={[0, 2.9, -0.51]}
        scale={0.00232}
        zIndexRange={[20, 0]}
        style={{ width: '1024px', height: '660px', pointerEvents: 'auto' }}
      >
        <div className="screen-html">
          {pcOn ? (
            <PortfolioOS discord={discord} browserState={browserState} quality={quality} onPower={onPower} reducedMotion={reducedMotion} />
          ) : (
            <div className="screen-off">
              <button className="screen-wake" onClick={onPower} aria-label="Power on computer">
                <span className="wake-power"><i /></span>
                <b>Power on</b>
              </button>
            </div>
          )}
        </div>
      </Html>
      <mesh position={[0, 3.695, -0.535]}>
        <sphereGeometry args={[0.014, 14, 12]} />
        <meshBasicMaterial color="#393943" />
      </mesh>
      <mesh position={[-1.08, 2.135, -0.535]}>
        <sphereGeometry args={[0.012, 12, 10]} />
        <meshBasicMaterial color="#77717f" />
      </mesh>
      <mesh position={[1.08, 2.135, -0.535]}>
        <sphereGeometry args={[0.012, 12, 10]} />
        <meshBasicMaterial color="#77717f" />
      </mesh>
      <mesh position={[0, 2.115, -0.61]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.042, 0.042, 2.28, 24]} />
        <meshStandardMaterial color="#696c73" metalness={0.82} roughness={0.23} />
      </mesh>
    </group>
  );
}

function Laptop({ pcOn, onPower, discord, browserState, quality, reducedMotion, onFocusMode, onKeyboard }) {
  const powerMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b5b6bc', metalness: 0.8, roughness: 0.24, emissive: '#8c6ccc', emissiveIntensity: pcOn ? 0.65 : 0.02 }), [pcOn]);
  return (
    <group position={[-1.55, 0, 0]}>
      <RoundedBox args={[2.56, 0.12, 1.62]} radius={0.075} smoothness={7} position={[0, 1.99, 0]}>
        <meshStandardMaterial color="#a0a2a8" metalness={0.86} roughness={0.31} />
      </RoundedBox>
      <RoundedBox args={[2.5, 0.026, 1.55]} radius={0.055} smoothness={6} position={[0, 2.06, 0]}>
        <meshStandardMaterial color="#6e7178" metalness={0.7} roughness={0.36} />
      </RoundedBox>
      <RoundedBox args={[2.34, 0.012, 1.35]} radius={0.035} smoothness={5} position={[0, 2.077, -0.005]}>
        <meshStandardMaterial color="#202228" roughness={0.68} metalness={0.17} />
      </RoundedBox>
      <Keyboard onKeyboard={onKeyboard} />
      <SpeakerGrilles />
      <RoundedBox args={[0.72, 0.012, 0.36]} radius={0.035} smoothness={6} position={[0, 2.085, 0.54]}>
        <meshStandardMaterial color="#777b82" metalness={0.6} roughness={0.34} />
      </RoundedBox>
      <RoundedBox args={[0.68, 0.006, 0.32]} radius={0.026} smoothness={5} position={[0, 2.094, 0.54]}>
        <meshStandardMaterial color="#292b31" roughness={0.57} />
      </RoundedBox>
      <mesh position={[0, 2.099, 0.71]}>
        <boxGeometry args={[0.42, 0.004, 0.012]} />
        <meshBasicMaterial color="#777982" />
      </mesh>
      <mesh
        position={[1.075, 2.093, 0.57]}
        onClick={event => { event.stopPropagation(); onPower(); }}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <cylinderGeometry args={[0.047, 0.047, 0.024, 32]} />
        <primitive object={powerMaterial} attach="material" />
      </mesh>
      <mesh position={[1.075, 2.106, 0.57]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.053, 0.061, 32]} />
        <meshBasicMaterial color={pcOn ? '#b99af2' : '#55515c'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-1.22, 2.005, -0.32]}>
        <boxGeometry args={[0.012, 0.032, 0.11]} />
        <meshStandardMaterial color="#272930" metalness={0.26} roughness={0.5} />
      </mesh>
      <mesh position={[-1.22, 2.005, -0.11]}>
        <boxGeometry args={[0.012, 0.032, 0.07]} />
        <meshStandardMaterial color="#272930" metalness={0.26} roughness={0.5} />
      </mesh>
      <mesh position={[1.22, 2.005, -0.28]}>
        <boxGeometry args={[0.012, 0.032, 0.09]} />
        <meshStandardMaterial color="#272930" metalness={0.26} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.925, 0.52]}>
        <boxGeometry args={[0.36, 0.025, 0.035]} />
        <meshStandardMaterial color="#5e6067" roughness={0.6} metalness={0.45} />
      </mesh>
      {[-1.05, 1.05].map(x => (
        <group key={x}>
          <RoundedBox args={[0.19, 0.035, 0.17]} radius={0.03} smoothness={4} position={[x, 1.925, 0.64]}>
            <meshStandardMaterial color="#25272d" roughness={0.84} />
          </RoundedBox>
        </group>
      ))}
      <LaptopScreen pcOn={pcOn} onPower={onPower} discord={discord} browserState={browserState} quality={quality} reducedMotion={reducedMotion} onFocusMode={onFocusMode} />
    </group>
  );
}

function RoomObjects(props) {
  return (
    <group>
      <DeskScene {...props} />
      <Laptop {...props} />
      <Mascots onMascot={props.onMascot} />
    </group>
  );
}

export default function Experience(props) {
  const {
    quality, visible, isMobile, reducedMotion, cameraReset,
    focusMode, onFocusMode, pcOn, onPower, lampOn, lampHue, onLamp,
    discord, browserState, onMascot, onMouse, onKeyboard, onChair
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
      camera={{ position: isMobile ? [0.05, 3.55, 11.9] : [0.05, 3.35, 10.1], fov: isMobile ? 44 : 39, near: 0.1, far: 60 }}
      gl={{ antialias: quality !== 'low', alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }}
      onCreated={({ gl, scene }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.04;
        scene.background = new THREE.Color('#aaa5a5');
      }}
    >
      <color attach="background" args={['#aaa5a5']} />
      <fog attach="fog" args={['#aaa5a5', 17, 34]} />
      <ambientLight intensity={0.78} color="#fffaf5" />
      <hemisphereLight args={['#f0ebed', '#777176', 0.72]} />
      <directionalLight position={[-4, 7, 5]} intensity={2.1} color="#fff3e9" castShadow={shadows} shadow-mapSize-width={quality === 'high' ? 1024 : 512} shadow-mapSize-height={quality === 'high' ? 1024 : 512} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-5} />
      <pointLight position={[-2.8, 3.9, 0.3]} intensity={0.36} color="#9272c8" distance={6} />
      <Suspense fallback={null}>
        <Environment preset="apartment" environmentIntensity={0.32} />
      </Suspense>
      <PointerSway disabled={reducedMotion}>
        <RoomObjects {...props} />
      </PointerSway>
      {shadows && <ContactShadows position={[0, 0.012, 0]} opacity={0.2} scale={12} blur={3} far={4.2} resolution={256} />}
      <CameraRig controls={controls} focused={focusMode} isMobile={isMobile} resetKey={cameraReset} />
      <OrbitControls
        ref={controls}
        makeDefault
        target={[0, 2.35, -0.05]}
        enablePan={false}
        enableDamping
        dampingFactor={0.085}
        minDistance={focusMode ? (isMobile ? 4.2 : 2.75) : (isMobile ? 8.6 : 7.2)}
        maxDistance={focusMode ? (isMobile ? 6.4 : 5.8) : 14}
        minPolarAngle={0.72}
        maxPolarAngle={1.55}
        rotateSpeed={0.42}
        zoomSpeed={0.55}
      />
    </Canvas>
  );
}