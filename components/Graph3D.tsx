'use client'

import { useRef, useState, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'
import { NODES, EDGES, type GraphNode } from '@/lib/graph-data'

// ── Node colours ─────────────────────────────────────────────────────────────
const NODE_COLOR: Record<string, string> = {
  hub:       '#c7d2fe',   // lavender
  programme: '#a5b4fc',   // soft indigo
  funder:    '#fcd34d',   // muted amber
  outcome:   '#6ee7b7',   // sage green
  community: '#67e8f9',   // sky cyan
}

const NODE_EMISSIVE: Record<string, string> = {
  hub:       '#000',
  programme: '#000',
  funder:    '#000',
  outcome:   '#000',
  community: '#000',
}

const EDGE_COLOR: Record<string, string> = {
  hub:       '#818cf8',
  programme: '#a5b4fc',
  funder:    '#fcd34d',
  outcome:   '#6ee7b7',
  community: '#67e8f9',
}

// ── Starfield ─────────────────────────────────────────────────────────────────
function Starfield() {
  const count = 2200
  const ref = useRef<THREE.Points>(null!)

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 28 + Math.random() * 60
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      sizes[i] = Math.random()
    }
    return { positions, sizes }
  }, [])

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.008
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.75}
        fog={false}
      />
    </points>
  )
}

// ── Nebula dust cloud ─────────────────────────────────────────────────────────
function Nebula({ color, center, count, spread }: {
  color: string
  center: [number, number, number]
  count: number
  spread: number
}) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = center[0] + (Math.random() - 0.5) * spread
      arr[i * 3 + 1] = center[1] + (Math.random() - 0.5) * spread * 0.5
      arr[i * 3 + 2] = center[2] + (Math.random() - 0.5) * spread
    }
    return arr
  }, [center, count, spread])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.22}
        sizeAttenuation
        transparent
        opacity={0.045}
        fog={false}
        depthWrite={false}
      />
    </points>
  )
}

// ── Concentric rings for the hub node ────────────────────────────────────────
function HubRings() {
  return (
    <>
      {[0.55, 0.80, 1.10].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r - 0.012, r, 80]} />
          <meshBasicMaterial color="#c7d2fe" transparent opacity={0.12 - i * 0.03} />
        </mesh>
      ))}
    </>
  )
}

// ── Single node sphere ────────────────────────────────────────────────────────
function Node({
  node,
  isHub,
  isSelected,
  isHovered,
  onClick,
  onPointerOver,
  onPointerOut,
}: {
  node: GraphNode
  isHub: boolean
  isSelected: boolean
  isHovered: boolean
  onClick: () => void
  onPointerOver: () => void
  onPointerOut: () => void
}) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const baseColor = NODE_COLOR[node.type] ?? '#555'

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const targetScale = isSelected ? 1.25 : isHovered ? 1.12 : 1.0
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 8
    )
  })

  return (
    <group position={node.position}>
      {isHub && <HubRings />}
      <mesh
        ref={meshRef}
        onClick={(e) => { e.stopPropagation(); onClick() }}
        onPointerOver={(e) => { e.stopPropagation(); onPointerOver() }}
        onPointerOut={onPointerOut}
      >
        <sphereGeometry args={[node.size, 32, 32]} />
        <meshStandardMaterial
          color={isHovered || isSelected ? '#ffffff' : baseColor}
          emissive={baseColor}
          emissiveIntensity={isSelected ? 0.55 : isHovered ? 0.4 : 0.15}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Label via HTML overlay — no font file needed */}
      {node.label && (
        <Html
          position={[node.size + 0.18, 0, 0]}
          center={false}
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
            whiteSpace: 'nowrap',
            fontFamily: 'var(--font-geist-mono), monospace',
            fontSize: isHub ? '11px' : '9px',
            letterSpacing: '0.1em',
            color: isSelected ? '#fff' : isHovered ? NODE_COLOR[node.type] : 'rgba(255,255,255,0.35)',
            fontWeight: isHub ? '600' : '400',
            textTransform: 'uppercase',
            textShadow: isHovered || isSelected ? `0 0 10px ${NODE_COLOR[node.type]}` : 'none',
          }}
        >
          {node.label}
        </Html>
      )}
    </group>
  )
}

// ── Edge line (solid or dashed) ───────────────────────────────────────────────
function Edge({ from, to, dashed, color }: { from: THREE.Vector3; to: THREE.Vector3; dashed: boolean; color: string }) {
  const lineRef = useRef<THREE.Line>(null!)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints([from, to])
    g.computeBoundingSphere()
    return g
  }, [from, to])

  useEffect(() => {
    if (dashed && lineRef.current) {
      lineRef.current.computeLineDistances()
    }
  }, [dashed])

  if (dashed) {
    return (
      <primitive
        ref={lineRef}
        object={new THREE.Line(
          geometry,
          new THREE.LineDashedMaterial({
            color,
            dashSize: 0.15,
            gapSize: 0.12,
            transparent: true,
            opacity: 0.35,
          })
        )}
      />
    )
  }

  return (
    <line ref={lineRef as React.RefObject<THREE.Line>}>
      <bufferGeometry attach="geometry" {...geometry} />
      <lineBasicMaterial color={color} transparent opacity={0.4} />
    </line>
  )
}

// ── Build edge geometry with dashed line support ──────────────────────────────
function Edges() {
  const nodeMap = useMemo(
    () => Object.fromEntries(NODES.map((n) => [n.id, { pos: new THREE.Vector3(...n.position), type: n.type }])),
    []
  )

  return (
    <>
      {EDGES.map((e, i) => {
        const from = nodeMap[e.from]
        const to = nodeMap[e.to]
        if (!from || !to) return null
        const color = EDGE_COLOR[from.type] ?? '#888'
        return <Edge key={i} from={from.pos} to={to.pos} dashed={!!e.dashed} color={color} />
      })}
    </>
  )
}

// ── Scene ─────────────────────────────────────────────────────────────────────
function Scene({ onSelect }: { onSelect: (n: GraphNode | null) => void }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>('hub')
  const { gl } = useThree()

  useEffect(() => {
    gl.setClearColor(new THREE.Color('#02020a'))
  }, [gl])

  function handleClick(node: GraphNode) {
    const next = selected === node.id ? null : node
    setSelected(next?.id ?? null)
    onSelect(next)
  }

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#e0e7ff" />
      <directionalLight position={[-4, -4, -2]} intensity={0.25} color="#818cf8" />
      <pointLight position={[0, 0, 0]} intensity={1.2} color="#c7d2fe" distance={10} decay={2} />

      <Starfield />
      <Nebula color="#6366f1" center={[-12, 4, -20]} count={600} spread={22} />
      <Nebula color="#22d3ee" center={[14, -6, -18]} count={500} spread={18} />
      <Nebula color="#f59e0b" center={[2, 10, -22]} count={400} spread={16} />
      <Nebula color="#4ade80" center={[-8, -10, -15]} count={450} spread={20} />

      <Edges />

      {NODES.map((node) => (
        <Node
          key={node.id}
          node={node}
          isHub={node.id === 'hub'}
          isSelected={selected === node.id}
          isHovered={hovered === node.id}
          onClick={() => handleClick(node)}
          onPointerOver={() => setHovered(node.id)}
          onPointerOut={() => setHovered(null)}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={18}
        autoRotate
        autoRotateSpeed={0.25}
        makeDefault
      />
    </>
  )
}

// ── Export ────────────────────────────────────────────────────────────────────
export default function Graph3D({ onSelect }: { onSelect: (n: GraphNode | null) => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 55 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 2]}

    >
      <Scene onSelect={onSelect} />
    </Canvas>
  )
}
