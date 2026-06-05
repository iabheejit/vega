export type NodeType = 'hub' | 'programme' | 'funder' | 'outcome' | 'community'

export interface GraphNode {
  id: string
  label: string
  type: NodeType
  position: [number, number, number]
  size: number
  tags?: string[]
  since?: string
  about?: string
  connections?: number
}

export interface GraphEdge {
  from: string
  to: string
  dashed?: boolean
}

export const NODES: GraphNode[] = [
  {
    id: 'hub',
    label: 'SAGE',
    type: 'hub',
    position: [0, 0, 0],
    size: 0.38,
    tags: ['INTELLIGENCE', 'OUTCOMES', 'NETWORKS'],
    since: '2024 — Present',
    about: 'Intelligence platform for social-sector programme visibility and outcomes. Multi-actor interface across governments, foundations, and communities.',
    connections: 12,
  },
  {
    id: 'net-intel',
    label: 'NET-INTEL',
    type: 'programme',
    position: [-3.2, 0.6, 0.8],
    size: 0.2,
    tags: ['RESEARCH', 'MAPPING'],
    since: '2024',
    about: 'Network intelligence layer for programme mapping and actor discovery.',
    connections: 4,
  },
  {
    id: 'premia',
    label: 'PREMIA LABS',
    type: 'funder',
    position: [0.4, 3.8, -0.5],
    size: 0.14,
    tags: ['FUNDER'],
    about: 'Early-stage funder for civic and social infrastructure.',
    connections: 2,
  },
  {
    id: 'hozbins',
    label: 'HOZBINS',
    type: 'community',
    position: [0.8, 2.4, 0.3],
    size: 0.13,
    tags: ['COMMUNITY'],
    about: 'Community anchor node in the East corridor.',
    connections: 3,
  },
  {
    id: 'outcome-edu',
    label: 'EDUCATION+',
    type: 'outcome',
    position: [3.4, 1.0, -0.4],
    size: 0.16,
    tags: ['OUTCOME', 'EDUCATION'],
    about: 'Improved learning outcomes across partner programmes.',
    connections: 5,
  },
  {
    id: 'outcome-health',
    label: 'HEALTH ACCESS',
    type: 'outcome',
    position: [2.8, -1.6, 0.6],
    size: 0.15,
    tags: ['OUTCOME', 'HEALTH'],
    about: 'Community health access expansion outcome cluster.',
    connections: 3,
  },
  {
    id: 'chap-labs',
    label: 'CHAP LABS',
    type: 'funder',
    position: [4.2, 0.2, 0.2],
    size: 0.12,
    tags: ['FUNDER', 'R&D'],
    about: 'Research funder focused on experimental social infrastructure.',
    connections: 2,
  },
  {
    id: 'atelier',
    label: 'ATELIER',
    type: 'programme',
    position: [3.0, 0.4, -1.2],
    size: 0.11,
    tags: ['DESIGN', 'PROGRAMME'],
    about: 'Design-led programme for community convening.',
    connections: 2,
  },
  {
    id: 'bridge',
    label: 'BRIDGE-WS',
    type: 'programme',
    position: [-1.2, 0.2, 0.4],
    size: 0.13,
    tags: ['PROGRAMME'],
    about: 'Bridging programme for workforce development.',
    connections: 3,
  },
  {
    id: '2168',
    label: '2168',
    type: 'community',
    position: [-4.0, 1.0, -0.3],
    size: 0.17,
    tags: ['COMMUNITY', 'PLACE'],
    about: 'Place-based community node at postcode 2168.',
    connections: 4,
  },
  {
    id: 'tome-hq',
    label: 'TOME HQ',
    type: 'programme',
    position: [-2.6, 0.8, -0.6],
    size: 0.12,
    tags: ['PROGRAMME'],
    about: 'Knowledge management programme for partner orgs.',
    connections: 2,
  },
  {
    id: 'coziest',
    label: 'COZIEST TOOLS',
    type: 'programme',
    position: [-3.0, -0.2, 0.2],
    size: 0.14,
    tags: ['TOOLS', 'PROGRAMME'],
    about: 'Open tooling for grassroots data collection.',
    connections: 3,
  },
  {
    id: 'eleven-yellow',
    label: 'ELEVEN YELLOW',
    type: 'community',
    position: [-3.6, -2.2, 0.4],
    size: 0.13,
    tags: ['COMMUNITY'],
    about: 'Youth-led community node in the western corridor.',
    connections: 2,
  },
  {
    id: 'llm-proxy',
    label: 'LOCAL LLM PROXY',
    type: 'outcome',
    position: [0.2, -3.0, 0.5],
    size: 0.12,
    tags: ['INFRA', 'AI'],
    about: 'Local inference proxy for offline programme reporting.',
    connections: 2,
  },
  {
    id: 'ouroboros',
    label: 'OUROBOROS LABS',
    type: 'funder',
    position: [0.6, -4.2, -0.3],
    size: 0.15,
    tags: ['FUNDER', 'R&D'],
    about: 'Systems-change funder with long-arc programme lens.',
    connections: 3,
  },
  {
    id: 'erous',
    label: 'EROUS',
    type: 'community',
    position: [2.4, -2.4, -0.5],
    size: 0.11,
    tags: ['COMMUNITY'],
    about: 'Community practice network in the eastern zone.',
    connections: 2,
  },
  // ambient/background nodes
  { id: 'a1', label: '', type: 'community', position: [-5.2, 2.8, -1.0], size: 0.07, connections: 1 },
  { id: 'a2', label: '', type: 'community', position: [5.0, -2.0, 1.0], size: 0.06, connections: 1 },
  { id: 'a3', label: '', type: 'community', position: [-1.0, -5.0, 0.8], size: 0.08, connections: 1 },
  { id: 'a4', label: '', type: 'community', position: [1.5, 5.0, -0.6], size: 0.07, connections: 1 },
  { id: 'a5', label: '', type: 'community', position: [4.5, 2.5, -1.5], size: 0.06, connections: 1 },
]

export const EDGES: GraphEdge[] = [
  { from: 'hub', to: 'net-intel' },
  { from: 'hub', to: 'premia', dashed: true },
  { from: 'hub', to: 'hozbins' },
  { from: 'hub', to: 'outcome-edu' },
  { from: 'hub', to: 'outcome-health' },
  { from: 'hub', to: 'chap-labs', dashed: true },
  { from: 'hub', to: 'atelier', dashed: true },
  { from: 'hub', to: 'bridge' },
  { from: 'hub', to: '2168' },
  { from: 'hub', to: 'coziest' },
  { from: 'hub', to: 'llm-proxy' },
  { from: 'hub', to: 'ouroboros', dashed: true },
  { from: 'net-intel', to: 'tome-hq' },
  { from: 'net-intel', to: 'coziest' },
  { from: '2168', to: 'eleven-yellow' },
  { from: '2168', to: 'tome-hq' },
  { from: 'outcome-edu', to: 'atelier', dashed: true },
  { from: 'outcome-health', to: 'erous', dashed: true },
  { from: 'ouroboros', to: 'llm-proxy' },
  { from: 'chap-labs', to: 'outcome-edu', dashed: true },
]
