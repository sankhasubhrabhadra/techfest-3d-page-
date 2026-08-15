export type SceneId = 
  | 'entry'       // 0: Entry Monolith
  | 'core'        // 1: The Techfest Core
  | 'corridor'    // 2: Cyber Warp Corridor
  | 'worlds'      // 3: Technology Worlds (AI, Robotics, Space, Cyber, Innovation)
  | 'events'      // 4: 3D Event Explorer
  | 'timeline'    // 5: 3D Timeline Tunnel
  | 'particles'   // 6: Interactive Quantum Dynamics
  | 'city'        // 7: Future Abstract Metropolis
  | 'reveal';     // 8: Final Cosmic Reveal

export type WorldCategory = 'ai' | 'robotics' | 'space' | 'cyber' | 'bio' | 'innovation';

export interface WorldInfo {
  id: WorldCategory;
  name: string;
  tagline: string;
  themeColor: string;
  accentHex: string;
  description: string;
  stats: { label: string; value: string }[];
  breakthroughs: string[];
  specs: {
    nodes: string;
    protocol: string;
    efficiency: string;
    latency: string;
  };
}

export interface EventItem {
  id: string;
  category: 'hackathons' | 'competitions' | 'workshops' | 'exhibitions' | 'talks';
  title: string;
  tagline: string;
  description: string;
  prizePool: string;
  date: string;
  venue: string;
  teamSize: string;
  tracks: string[];
  accentColor: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
  metrics: string;
  color: string;
}

export type PerformanceMode = 'high' | 'medium' | 'low';
