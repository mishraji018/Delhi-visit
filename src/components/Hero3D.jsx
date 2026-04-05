import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei'

function MonumentModel() {
  const meshRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    meshRef.current.rotation.y = time * 0.2
  })

  return (
    <group ref={meshRef}>
      {/* Abstract Monument Shape */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 4, 2]} />
        <MeshDistortMaterial
          color="#6366f1"
          speed={2}
          distort={0.3}
          radius={1}
        />
      </mesh>
      {/* Glow Sphere */}
      <Sphere args={[1.5, 32, 32]} scale={1.2}>
        <meshStandardMaterial color="#818cf8" wireframe transparent opacity={0.2} />
      </Sphere>
    </group>
  )
}

const Hero3D = () => {
  return (
    <div className="w-full h-[500px] cursor-grab active:cursor-grabbing">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <MonumentModel />
        </Float>
      </Canvas>
    </div>
  )
}

export default Hero3D
