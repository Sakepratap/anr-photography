import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleCloud({ count = 600 }) {
  const points = useRef()
  const { mouse } = useThree()

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return positions
  }, [count])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    points.current.rotation.y = time * 0.04
    points.current.rotation.x = time * 0.015

    const targetX = mouse.x * 0.4
    const targetY = mouse.y * 0.4
    points.current.position.x += (targetX - points.current.position.x) * 0.05
    points.current.position.y += (targetY - points.current.position.y) * 0.05
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#D4AF37"
        transparent
        opacity={0.5}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function FloatingCrystals({ count = 8 }) {
  const groupRef = useRef()
  const { mouse } = useThree()

  // Generate random data for floating crystals
  const crystalData = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4 - 2 // push back a bit
      ],
      scale: Math.random() * 0.3 + 0.15,
      speedX: (Math.random() - 0.5) * 0.1,
      speedY: (Math.random() - 0.5) * 0.1,
      rotSpeed: [
        Math.random() * 0.5 + 0.2,
        Math.random() * 0.5 + 0.2,
        Math.random() * 0.5 + 0.2
      ]
    }))
  }, [count])

  const meshRefs = useRef([])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Parallax group shift
    groupRef.current.position.x += (mouse.x * 0.6 - groupRef.current.position.x) * 0.03
    groupRef.current.position.y += (mouse.y * 0.6 - groupRef.current.position.y) * 0.03

    // Animate individual crystals
    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return
      const data = crystalData[idx]
      
      // Floating sinusoidal motion
      mesh.position.y = data.position[1] + Math.sin(time + idx) * 0.15
      mesh.position.x = data.position[0] + Math.cos(time * 0.5 + idx) * 0.1
      
      // Rotation
      mesh.rotation.x = time * data.rotSpeed[0] * 0.2
      mesh.rotation.y = time * data.rotSpeed[1] * 0.2
      mesh.rotation.z = time * data.rotSpeed[2] * 0.1
    })
  })

  return (
    <group ref={groupRef}>
      {crystalData.map((data, idx) => (
        <mesh
          key={idx}
          ref={(el) => (meshRefs.current[idx] = el)}
          position={data.position}
          scale={data.scale}
        >
          {/* Octahedron provides elegant 3D crystal look */}
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.9} // Glass transparency
            opacity={0.3}
            transparent
            roughness={0.1}
            ior={1.6} // Refractive index of crystal glass
            thickness={1.5}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-20 w-full h-full bg-luxury-black-deep overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(25,25,25,0.35)_0%,rgba(3,3,3,1)_95%)] z-10" />
      
      <Canvas
        camera={{ position: [0, 0, 5], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        {/* Lights to create glass highlights */}
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#D4AF37" />
        <pointLight position={[-5, -5, 5]} intensity={1.0} color="#ffffff" />
        
        <ParticleCloud count={500} />
        <FloatingCrystals count={10} />
      </Canvas>
    </div>
  )
}
