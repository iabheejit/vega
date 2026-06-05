'use client'

import type { GraphNode } from '@/lib/graph-data'

export default function NodePanel({
  node,
  onClose,
}: {
  node: GraphNode | null
  onClose: () => void
}) {
  return (
    <div
      className={[
        'absolute top-0 right-0 h-full w-72 border-l border-white/10 bg-[#0d0e1a]/80 backdrop-blur-md',
        'flex flex-col px-7 py-8 transition-transform duration-300 ease-in-out',
        node ? 'translate-x-0' : 'translate-x-full',
      ].join(' ')}
    >
      {node && (
        <>
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/20 hover:text-white/60 text-xs tracking-widest cursor-pointer"
          >
            ✕
          </button>

          {/* Type badge */}
          <p className="text-[10px] text-white/30 uppercase tracking-[0.25em] mb-2">
            {node.type}
          </p>

          {/* Name */}
          <h2 className="text-base font-semibold text-white/90 tracking-wider mb-1 leading-tight">
            {node.label || node.id.toUpperCase()}
          </h2>

          {/* Since */}
          {node.since && (
            <p className="text-xs text-white/30 mb-4">{node.since}</p>
          )}

          {/* Tags */}
          {node.tags && node.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {node.tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] border border-white/15 text-white/50 px-2 py-0.5 tracking-wider"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          <hr className="border-white/10 mb-5" />

          {/* Connections */}
          {node.connections != null && (
            <div className="mb-5">
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">
                Connections
              </p>
              <p className="text-sm text-white/60">
                {node.connections} linked nodes in constellation
              </p>
            </div>
          )}

          {/* About */}
          {node.about && (
            <div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">
                About
              </p>
              <p className="text-xs text-white/40 leading-relaxed">{node.about}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
