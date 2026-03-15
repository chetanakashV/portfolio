import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'

export default function FloatingSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.3
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
  })

  return (
    <Sphere ref={meshRef} args={[1.4, 64, 64]} position={[3.5, 0, 0]}>
      <MeshDistortMaterial
        color="#00d4ff"
        attach="material"
        distort={0.45}
        speed={2}
        roughness={0.1}
        metalness={0.8}
        opacity={0.15}
        transparent
        wireframe
      />
    </Sphere>
  )
}
