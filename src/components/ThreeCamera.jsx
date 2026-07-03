import React, { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'

// Custom component for the floating gold particles inside the camera WebGL scene
function CameraParticles({ count = 30 }) {
  const pointsRef = useRef()

  // Generate random positions, speeds, and phases for particles
  const particles = useMemo(() => {
    const data = []
    for (let i = 0; i < count; i++) {
      data.push({
        x: (Math.random() - 0.5) * 6,
        y: (Math.random() - 0.5) * 4,
        z: (Math.random() - 0.5) * 3 - 1,
        speed: 0.2 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        scale: 0.02 + Math.random() * 0.03
      })
    }
    return data
  }, [count])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    // Slowly rotate the particle cloud
    pointsRef.current.rotation.y = time * 0.03
    pointsRef.current.rotation.x = time * 0.02

    // Apply minor individual float offsets to meshes
    pointsRef.current.children.forEach((child, i) => {
      const p = particles[i]
      if (p) {
        child.position.y = p.y + Math.sin(time * p.speed + p.phase) * 0.15
        child.position.x = p.x + Math.cos(time * 0.1 + p.phase) * 0.1
      }
    })
  })

  return (
    <group ref={pointsRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshBasicMaterial 
            color="#D4AF37" 
            transparent 
            opacity={0.35} 
          />
        </mesh>
      ))}
    </group>
  )
}

function CameraModel({ onShutterClick }) {
  const cameraGroup = useRef()
  const [shutterPressed, setShutterPressed] = useState(false)
  const [flashActive, setFlashActive] = useState(false)

  // Track mouse coordinates for camera rotation follow
  useFrame((state) => {
    const { x, y } = state.mouse
    
    // Smooth lerp to rotate camera group based on mouse
    cameraGroup.current.rotation.y += (x * 0.5 - cameraGroup.current.rotation.y) * 0.05
    cameraGroup.current.rotation.x += (-y * 0.3 - cameraGroup.current.rotation.x) * 0.05
    
    // Slow floating idle motion
    cameraGroup.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.1
  })

  const triggerShutterPress = (e) => {
    e.stopPropagation()
    if (shutterPressed) return

    setShutterPressed(true)
    setFlashActive(true)
    
    // Trigger callback to parent for sounds or screenshakes if any
    if (onShutterClick) {
      onShutterClick()
    }

    // Release shutter button
    setTimeout(() => {
      setShutterPressed(false)
    }, 150)

    // Release lens light flash
    setTimeout(() => {
      setFlashActive(false)
    }, 300)
  }

  return (
    <group 
      ref={cameraGroup}
      onPointerDown={triggerShutterPress}
      class="cursor-pointer"
    >
      {/* 1. Camera Main Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.4, 1.5, 0.9]} />
        <meshStandardMaterial 
          color="#0d0d0d" 
          metalness={0.85} 
          roughness={0.25} 
        />
      </mesh>

      {/* 2. Camera Grip (Left Side block) */}
      <mesh position={[-1.05, -0.05, 0.15]}>
        <boxGeometry args={[0.3, 1.4, 0.6]} />
        <meshStandardMaterial 
          color="#161616" 
          metalness={0.2} 
          roughness={0.7} 
        />
      </mesh>

      {/* 3. Pentaprism (Top Viewfinder block) */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.7, 0.4, 0.7]} />
        <meshStandardMaterial 
          color="#0d0d0d" 
          metalness={0.85} 
          roughness={0.25} 
        />
      </mesh>
      
      {/* Viewfinder slope top */}
      <mesh position={[0, 1.05, 0]}>
        <coneGeometry args={[0.49, 0.25, 4]} />
        <meshStandardMaterial 
          color="#080808" 
          metalness={0.85} 
          roughness={0.25} 
        />
      </mesh>

      {/* 4. Lens Barrel (Big Cylinder in center) */}
      <group position={[0, 0, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        {/* Main outer barrel */}
        <mesh>
          <cylinderGeometry args={[0.65, 0.65, 1.2, 32]} />
          <meshStandardMaterial 
            color="#121212" 
            metalness={0.9} 
            roughness={0.2} 
          />
        </mesh>
        
        {/* Lens grip ridges */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.67, 0.67, 0.4, 32]} />
          <meshStandardMaterial 
            color="#080808" 
            metalness={0.1} 
            roughness={0.8} 
          />
        </mesh>

        {/* Luxury Gold Ring Accent */}
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.66, 0.66, 0.05, 32]} />
          <meshStandardMaterial 
            color="#D4AF37" 
            metalness={1.0} 
            roughness={0.1} 
          />
        </mesh>
        
        {/* Lens Front Bezel */}
        <mesh position={[0, 0.59, 0]}>
          <cylinderGeometry args={[0.65, 0.58, 0.08, 32]} />
          <meshStandardMaterial 
            color="#0a0a0a" 
            metalness={0.9} 
            roughness={0.15} 
          />
        </mesh>
      </group>

      {/* 5. Lens Glass Element (Refracting material that flashes white on shutter click) */}
      <mesh position={[0, 0, 1.05]}>
        <sphereGeometry args={[0.54, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial 
          color={flashActive ? "#ffffff" : "#a5f3fc"} 
          emissive={flashActive ? "#ffffff" : "#000000"}
          emissiveIntensity={flashActive ? 4.0 : 0.0}
          transmission={0.95} 
          opacity={0.8} 
          transparent
          roughness={0.02} 
          ior={1.65} 
          thickness={0.8} 
          clearcoat={1.0}
        />
      </mesh>

      {/* 6. Shutter Button (Animates Y position down when pressed) */}
      <mesh 
        position={[-0.8, shutterPressed ? 0.72 : 0.8, 0.2]} 
        rotation={[0, 0, 0]}
      >
        <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
        <meshStandardMaterial 
          color="#d4af37" 
          metalness={1.0} 
          roughness={0.1} 
        />
      </mesh>

      {/* 7. Dial on top */}
      <mesh position={[0.7, 0.8, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 16]} />
        <meshStandardMaterial 
          color="#1c1c1c" 
          metalness={0.8} 
          roughness={0.3} 
        />
      </mesh>
    </group>
  )
}

export default function ThreeCamera({ onShutterClick }) {
  const [shutterSound, setShutterSound] = useState(false)

  const handleShutterClick = () => {
    setShutterSound(true)
    setTimeout(() => setShutterSound(false), 200)
    if (onShutterClick) {
      onShutterClick()
    }
  }

  return (
    <div className="w-full h-full min-h-[400px] lg:min-h-[500px] relative select-none">
      <Canvas
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        
        {/* Lights mapping for luxury camera highlights */}
        <directionalLight position={[5, 5, 4]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-5, 3, 2]} intensity={1.5} color="#D4AF37" /> {/* Warm gold back key */}
        <pointLight position={[0, -4, 3]} intensity={1.2} color="#00d8ff" /> {/* Cyan bottom fill */}
        
        {/* DSLR Model with interactive pointer triggers */}
        <CameraModel onShutterClick={handleShutterClick} />

        {/* Floating background particles */}
        <CameraParticles count={35} />
      </Canvas>

      {/* Interactive flash screen overlay on shutter click */}
      <AnimatePresence>
        {shutterSound && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.8, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute inset-0 bg-white z-20 pointer-events-none mix-blend-screen"
          />
        )}
      </AnimatePresence>
    </div>
  )
}
