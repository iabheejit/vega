# Vega

**Open-source 3D knowledge graph explorer built with React Three Fiber, Next.js 15, and Tailwind CSS v4.**

Inspired by [@vec0zy](https://x.com/vec0zy)

---

![Vega — 3D Knowledge Graph](https://raw.githubusercontent.com/placeholder/vega/main/public/preview.png)

## Features

- **3D interactive graph** — orbit, zoom, click nodes to explore
- **Space universe background** — procedural starfield (2,200 stars) + coloured nebula dust clouds
- **Typed node system** — programmes, funders, outcomes, communities, hub
- **Per-type colour palette** — matte pastel spheres with soft emissive glow
- **Dashed vs solid edges** — visual distinction between direct and cross-cluster links
- **Slide-in detail panel** — click any node to reveal metadata, tags, connections
- **Auto-rotate** — slow continuous orbit with full manual override

## Stack

| Layer | Package |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript 5 |
| 3D | React Three Fiber v9 + @react-three/drei v10 + Three.js r172 |
| Styling | Tailwind CSS v4 |
| Font | Geist (Vercel) |

## Getting Started

```bash
# Clone
git clone https://github.com/yourusername/vega.git
cd vega

# Install
npm install

# Dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customising the Graph

All graph data lives in [`lib/graph-data.ts`](lib/graph-data.ts). Add your own nodes and edges:

```ts
// lib/graph-data.ts

export const NODES: GraphNode[] = [
  {
    id: 'my-node',
    label: 'MY NODE',
    type: 'programme',          // hub | programme | funder | outcome | community
    position: [2, 1, 0],        // [x, y, z]
    size: 0.15,
    tags: ['CUSTOM', 'TAG'],
    since: '2024',
    about: 'Description shown in the detail panel.',
    connections: 3,
  },
  // ...
]

export const EDGES: GraphEdge[] = [
  { from: 'hub', to: 'my-node' },
  { from: 'hub', to: 'my-node', dashed: true },  // dashed = cross-cluster
]
```

## Node Types & Colours

| Type | Colour | Use for |
|---|---|---|
| `hub` | Lavender white | Central / focal node |
| `programme` | Soft indigo `#a5b4fc` | Programmes, projects, initiatives |
| `funder` | Amber `#fcd34d` | Funders, grantmakers |
| `outcome` | Sage green `#6ee7b7` | Outcomes, impact areas |
| `community` | Cyan `#67e8f9` | Communities, places, networks |

## Project Structure

```
vega/
├── app/
│   ├── layout.tsx        # Geist font + metadata
│   ├── page.tsx          # Main page — graph + HUD + panel
│   └── globals.css       # Tailwind v4 + CSS vars
├── components/
│   ├── Graph3D.tsx       # R3F canvas — nodes, edges, starfield, nebula
│   └── NodePanel.tsx     # Slide-in detail panel
└── lib/
    └── graph-data.ts     # All node + edge definitions
```

## License

MIT

---

Built with ♥ using [React Three Fiber](https://r3f.docs.pmnd.rs), [Next.js](https://nextjs.org), and [Tailwind CSS](https://tailwindcss.com)
