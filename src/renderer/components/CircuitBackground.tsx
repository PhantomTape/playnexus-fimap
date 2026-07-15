import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function CircuitBoard() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
  });
  
  return (
    <group ref={groupRef}>
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                0,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                0
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#00ff41" transparent opacity={0.3} />
        </line>
      ))}
    </group>
  );
}

export const CircuitBackground: React.FC = () => {
  const [traces, setTraces] = React.useState<Array<{ id: number; top: number; left: number; delay: number }>>([]);
  const [components, setComponents] = React.useState<Array<{ id: number; top: number; left: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newTraces: Array<{ id: number; top: number; left: number; delay: number }> = [];
    for (let i = 0; i < 12; i++) {
      newTraces.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3
      });
    }
    setTraces(newTraces);
    
    const newComponents: Array<{ id: number; top: number; left: number; delay: number }> = [];
    for (let i = 0; i < 25; i++) {
      newComponents.push({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 4
      });
    }
    setComponents(newComponents);
  }, []);
  
  return (
    <div className="circuit-bg">
      <div className="circuit-grid"></div>
      <div className="electronic-scan"></div>
      
      {/* PCB Traces */}
      {traces.map((trace) => (
        <div
          key={trace.id}
          className="pcb-trace"
          style={{
            top: `${trace.top}%`,
            left: '0%',
            width: '100%',
            animationDelay: `${trace.delay}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
      
      {/* Electronic Components */}
      {components.map((comp) => (
        <div
          key={comp.id}
          className="component"
          style={{
            top: `${comp.top}%`,
            left: `${comp.left}%`,
            animationDelay: `${comp.delay}s`
          }}
        />
      ))}
      
      {/* Data Pathways */}
      {[10, 30, 50, 70, 90].map((top, i) => (
        <div
          key={`path-${i}`}
          className="data-pathway"
          style={{
            top: `${top}%`,
            left: '0%',
            width: '100%',
            animationDelay: `${i * 0.4}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#00ff41" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#ff8c00" />
        <CircuitBoard />
      </Canvas>
    </div>
  );
};

