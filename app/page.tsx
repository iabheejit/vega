'use client'

import { useState } from 'react'
import Graph3D from '@/components/Graph3D'
import NodePanel from '@/components/NodePanel'
import type { GraphNode } from '@/lib/graph-data'

export default function Home() {
  const [selected, setSelected] = useState<GraphNode | null>(null)

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#02020a]">
      {/* Top-left identity */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <p className="text-xs text-white/30 uppercase tracking-[0.2em] mb-0.5">
          VEGA
        </p>
        <p className="text-xs text-white/20">
          3D Knowledge Graph Explorer
        </p>
      </div>

      {/* Bottom hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <p className="text-[11px] text-white/20 tracking-widest">
          Drag to rotate · Scroll to zoom · Hover to explore
        </p>
      </div>

      <Graph3D onSelect={setSelected} />

      <NodePanel node={selected} onClose={() => setSelected(null)} />
    </main>
  )
}
