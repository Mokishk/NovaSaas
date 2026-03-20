import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null)

  // Generate random points inside a sphere structure
  const [positions] = useMemo(() => {
    // Determine particle count based on screen size in real life, but using a safe middle ground (~3000) for performance
    const particleCount = 3000
    const points = new Float32Array(particleCount * 3)
    
    for (let i = 0; i < particleCount; i++) {
        // Spherical distribution
        const u = Math.random()
        const v = Math.random()
        const theta = 2 * Math.PI * u
        const phi = Math.acos(2 * v - 1)
        const radius = Math.random() * 12 + 2 // Radius scale
        
        const x = radius * Math.sin(phi) * Math.cos(theta)
        const y = radius * Math.sin(phi) * Math.sin(theta)
        const z = radius * Math.cos(phi)
        
        points[i * 3] = x
        points[i * 3 + 1] = y
        points[i * 3 + 2] = z
    }
    return [points]
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 30
      ref.current.rotation.y -= delta / 40
      
      // subtle sine wave hover
      ref.current.position.y = Math.sin(state.clock.elapsedTime / 2) * 0.2
    }
  })

  // Determine current theme color so particles match
  const isDark = document.documentElement.classList.contains('dark')

  return (
    <group rotation={[0, 0, Math.PI / 8]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={isDark ? "#a78bfa" : "#8b5cf6"} // primary/accent color depending on theme
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={isDark ? 0.6 : 0.8}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  )
}

export function HeroBackground() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // If mobile, we disable the 3D canvas entirely to save battery and performance, 
  // relying entirely on the CSS gradients that exist beneath it.
  if (isMobile) return null

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60 select-none">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 60 }} 
        dpr={[1, 2]} // Cap pixel ratio to 2 for performance
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <ParticleField />
      </Canvas>
    </div>
  )
}
