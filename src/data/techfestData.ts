import type { WorldInfo, EventItem, TimelineMilestone } from '../types';

export const WORLDS_DATA: Record<string, WorldInfo> = {
  ai: {
    id: 'ai',
    name: 'NEURAL AI DOMAIN',
    tagline: 'SYNAPSE COGNITION & GENERATIVE ARCHITECTURES',
    themeColor: '#00f3ff',
    accentHex: '#00f3ff',
    description: 'Explore multi-trillion parameter neural grids, neuromorphic computing, and synthetic intuition engines developed in collaboration with top IIT Bombay AI research labs.',
    stats: [
      { label: 'SYNAPSE DENSITY', value: '4.8 PFLOPS' },
      { label: 'LATENCY', value: '0.12 ms' },
      { label: 'COGNITIVE ACCURACY', value: '99.98%' }
    ],
    breakthroughs: [
      'Self-evolving transformer meshes with sub-quantum quantization',
      'Real-time semantic world simulation engines',
      'Autonomous neuro-symbolic logic matrices'
    ],
    specs: {
      nodes: '10,000+ Tensor Cores',
      protocol: 'NeuroLink v4.2',
      efficiency: '99.4%',
      latency: '< 0.5 ms'
    }
  },
  robotics: {
    id: 'robotics',
    name: 'ROBOWARS & MECHATRONICS',
    tagline: 'AUTONOMOUS BIOMECHANICS & COMBAT GLADIATORS',
    themeColor: '#ffaa00',
    accentHex: '#ffaa00',
    description: 'Home of the legendary International Robowars at IIT Bombay Gymkhana Grounds, high-torque hydraulic actuators, and bio-inspired swarm robotics.',
    stats: [
      { label: 'DEGREES OF FREEDOM', value: '64 DOF' },
      { label: 'TORQUE RATIO', value: '380 Nm/kg' },
      { label: 'COMBAT WEIGHT', value: '60 KG CLASS' }
    ],
    breakthroughs: [
      'Carbon-nanotube artificial muscle fiber arrays',
      'Millisecond micro-gravity balance stabilizers',
      'Decentralized hive-mind obstacle navigation'
    ],
    specs: {
      nodes: '24 Joint Servos',
      protocol: 'CAN-Matrix 6G',
      efficiency: '97.8%',
      latency: '1.2 ms'
    }
  },
  space: {
    id: 'space',
    name: 'ISRO & DEEP SPACE ORBITS',
    tagline: 'INTERPLANETARY PROPULSION & ORBITAL SATELLITES',
    themeColor: '#a855f7',
    accentHex: '#a855f7',
    description: 'Developed alongside aerospace pioneers and ISRO telemetry initiatives, exploring ion thrusters, student nano-satellites, and deep-space communications.',
    stats: [
      { label: 'DELTA-V VELOCITY', value: '42.6 km/s' },
      { label: 'ORBITAL ALTITUDE', value: '36,000 km' },
      { label: 'TELEMETRY RANGE', value: '1.4 AU' }
    ],
    breakthroughs: [
      'Magnetoplasmadynamic propulsion thrusters',
      'Autonomous Lagrange Point space station habitats',
      'Deep cosmic ray shielding with plasma envelopes'
    ],
    specs: {
      nodes: '128 Deep Array Relays',
      protocol: 'DeepSpace Q-Mesh',
      efficiency: '99.1%',
      latency: '2.8 sec (Lunar)'
    }
  },
  cyber: {
    id: 'cyber',
    name: 'CYBERSECURITY & QUANTUM DEFENSE',
    tagline: 'POST-QUANTUM CRYPTOGRAPHY & IMMUTABLE SHIELDS',
    themeColor: '#ff0055',
    accentHex: '#ff0055',
    description: 'Defend high-dimensional cyberspace using lattice-based post-quantum encryption, autonomous threat sentinels, and zero-knowledge identity protocols.',
    stats: [
      { label: 'ENCRYPTION STRENGTH', value: '8192-bit Lattice' },
      { label: 'THREAT MITIGATION', value: 'Instant (<1ms)' },
      { label: 'ZERO-DAY RESISTANCE', value: '100%' }
    ],
    breakthroughs: [
      'Real-time honeynet traps with neural polymorphic mutation',
      'Decentralized ledger consensus at 2,000,000 TPS',
      'Automated kernel-level hypervisor self-healing'
    ],
    specs: {
      nodes: '256 Sentry Clusters',
      protocol: 'Kyber-Lattice ZK',
      efficiency: '100%',
      latency: '0.04 ms'
    }
  },
  bio: {
    id: 'bio',
    name: 'SYNTHETIC BIOTECH & BIONICS',
    tagline: 'GENOMIC COMPUTING & NANO-CELLULAR ENGINEERING',
    themeColor: '#10b981',
    accentHex: '#10b981',
    description: 'Fusing biological cellular mechanisms with silicon microarchitectures for programmable DNA storage and neural prosthetic interfaces.',
    stats: [
      { label: 'DNA DENSITY', value: '215 PB/gram' },
      { label: 'SEQUENCING TIME', value: '14.2 sec' },
      { label: 'BIO-COMPATIBILITY', value: '99.9%' }
    ],
    breakthroughs: [
      'Cellular computing nodes powered by intracellular ATP',
      'CRISPR-driven real-time molecular repair nanobots',
      'Living bio-materials for adaptive structural architecture'
    ],
    specs: {
      nodes: '512 Bio-Reactors',
      protocol: 'GenCode v9',
      efficiency: '98.5%',
      latency: '5.0 ms'
    }
  },
  innovation: {
    id: 'innovation',
    name: 'QUANTUM TECHCONNECT',
    tagline: 'ROOM-TEMP SUPERCONDUCTIVITY & METAMATERIALS',
    themeColor: '#38bdf8',
    accentHex: '#38bdf8',
    description: 'The pinnacle of multidisciplinary breakthrough tech curated at IIT Bombay: topological quantum computing, graphene photonics, and green hydrogen power.',
    stats: [
      { label: 'QUBIT COHERENCE', value: '1024 Qubits' },
      { label: 'SUPERCONDUCTIVITY', value: '298 Kelvin' },
      { label: 'THERMAL FLUX', value: 'Near-Zero' }
    ],
    breakthroughs: [
      'Topological braided anyon quantum processors',
      'Self-healing transparent graphene metamaterials',
      'Solid-state photonics with zero energy dispersion'
    ],
    specs: {
      nodes: '1,024 Qubits',
      protocol: 'QuantumBridge 2.0',
      efficiency: '99.9%',
      latency: '< 0.01 ms'
    }
  }
};

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'hackathons',
    category: 'hackathons',
    title: 'HACK AI // IIT BOMBAY',
    tagline: '36 HOURS OF NON-STOP CODING AT VMCC AUDITORIUM',
    description: 'The premier national collegiate hackathon bringing 1,500+ top programmers, designers, and AI researchers to IIT Bombay to develop breakthrough autonomous agents, quantum algorithms, and Web3 infra.',
    prizePool: 'INR 15,00,000 + VC Seed Funding',
    date: 'DEC 27-29, 2026',
    venue: 'VMCC & SAC, IIT BOMBAY CAMPUS, POWAI, MUMBAI',
    teamSize: '2 - 4 Innovators',
    tracks: ['Autonomous AI Agents', 'Post-Quantum Web3', 'Robotics & Vision UX', 'Smart Mobility & Defense'],
    accentColor: '#00f3ff'
  },
  {
    id: 'competitions',
    category: 'competitions',
    title: 'INTERNATIONAL ROBOWARS',
    tagline: '60KG & 15KG HEAVYWEIGHT COMBAT GLADIATORS',
    description: 'Asia’s biggest combat robotics championship featuring teams from 20+ countries battling in an armored polycarbonate cage with pneumatic flippers, spinning blades, and flame hazards.',
    prizePool: 'INR 20,00,000 + World Championship Trophy',
    date: 'DEC 28-29, 2026',
    venue: 'GYMKHANA OPEN ARENA, IIT BOMBAY',
    teamSize: '3 - 8 Engineers',
    tracks: ['Heavyweight 60kg Combat', 'Featherweight 15kg Combat', 'Autonomous Micromouse Maze'],
    accentColor: '#ffaa00'
  },
  {
    id: 'workshops',
    category: 'workshops',
    title: 'IIT BOMBAY MASTERCLASSES',
    tagline: 'HANDS-ON LABS LED BY GLOBAL RESEARCH ARCHITECTS',
    description: 'Hands-on technical workshops conducted with industry leaders: fine-tuning large vision models, building bionic robotic hands at Tinkerers’ Lab, and programming real quantum simulator circuits.',
    prizePool: 'Official IIT Bombay Techfest Certification',
    date: 'DEC 27-28, 2026',
    venue: 'DEPT. OF COMPUTER SCIENCE & ELECTRICAL ENGG.',
    teamSize: 'Individual / Pairs',
    tracks: ['Generative AI & LLM Fine-Tuning', 'Embedded Robotics & ROS2', 'Zero-Knowledge Cryptography in Rust'],
    accentColor: '#10b981'
  },
  {
    id: 'exhibitions',
    category: 'exhibitions',
    title: 'TECHCONNECT & EXPO',
    tagline: 'GLOBAL INNOVATIONS & ISRO/DRDO PAVILION',
    description: 'Explore working prototypes from NASA, ISRO, DRDO, Boston Dynamics, and international research universities featuring humanoid bipedal robots, flying drone taxis, and fusion energy testbeds.',
    prizePool: 'Best Innovation Trophy & Angel Incubation',
    date: 'DEC 27-29, 2026',
    venue: 'INDOOR STADIUM & EXPO GROUNDS, IIT BOMBAY',
    teamSize: 'Open to All Attendees',
    tracks: ['Humanoid Robotics Demos', 'Defense & Aerospace Systems', 'CleanTech & Bio-Sensing'],
    accentColor: '#a855f7'
  },
  {
    id: 'talks',
    category: 'talks',
    title: 'WORLD LEADERSHIP SUMMIT',
    tagline: 'NOBEL LAUREATES, ASTRONAUTS & GLOBAL PIONEERS',
    description: 'Keynote lectures and fiery debates with global visionaries, Nobel Prize winners, ISRO Chairpersons, tech CEOs, and AI pioneers shaping the next millennium.',
    prizePool: 'VIP Pass & Exclusive Networking Lounge',
    date: 'DEC 27-29, 2026',
    venue: 'CONVOCATION HALL, IIT BOMBAY',
    teamSize: 'Audience Access',
    tracks: ['The Quantum & AI Singularity', 'Interplanetary Civilization', 'Future of Human Augmentation'],
    accentColor: '#ff0055'
  }
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    year: '1998',
    title: 'THE FOUNDATION AT POWAI',
    description: 'Founded by students of IIT Bombay to promote technology, scientific inquiry, and innovation across India.',
    metrics: 'FIRST EDITION // 5,000 STUDENTS',
    color: '#64748b'
  },
  {
    year: '2015',
    title: 'GLOBAL RECOGNITION',
    description: 'Received patronage from UNESCO, UNICEF, and Make in India, expanding to international participants from 30+ nations.',
    metrics: 'UNESCO PATRONAGE // 100,000+ FOOTFALL',
    color: '#00f3ff'
  },
  {
    year: '2026',
    title: 'THE NEXT DIMENSION',
    description: 'The monumental convergence of Quantum Computing, Neural AI, Deep Space Telemetry, and International Robowars into one unified 3D digital universe.',
    highlight: true,
    metrics: '175,000+ FOOTFALL // INR 60,00,000+ PRIZES // IIT BOMBAY',
    color: '#ffd700'
  },
  {
    year: '2027',
    title: 'NEURAL & QUANTUM HORIZON',
    description: 'Launching live BCI neural competitive hackathons and sub-orbital student satellite telemetry payload deployments.',
    metrics: 'PROJECTION: 200K+ COMMUNITY // ORBITAL RESEARCH',
    color: '#a855f7'
  },
  {
    year: 'BEYOND',
    title: 'ASIA’S TECH EPICENTER',
    description: 'Continuing the proud legacy of IIT Bombay as Asia’s Largest Science & Technology Festival driving global human advancement.',
    metrics: 'PERPETUAL INNOVATION // POWAI, MUMBAI',
    color: '#ff0055'
  }
];

export const SECTOR_PROGRESS_MAP: { id: string; name: string; scroll: number; color: string }[] = [
  { id: 'entry', name: 'ENTRY MONOLITH', scroll: 0.0, color: '#00f3ff' },
  { id: 'core', name: 'TECHFEST CORE', scroll: 0.12, color: '#00f3ff' },
  { id: 'corridor', name: 'CYBER CORRIDOR', scroll: 0.26, color: '#ff0055' },
  { id: 'worlds', name: '5 TECH WORLDS', scroll: 0.40, color: '#a855f7' },
  { id: 'events', name: 'EVENT EXPLORER', scroll: 0.54, color: '#ffaa00' },
  { id: 'timeline', name: '3D TIME TUNNEL', scroll: 0.68, color: '#ffd700' },
  { id: 'particles', name: 'QUANTUM FIELD', scroll: 0.78, color: '#10b981' },
  { id: 'city', name: 'FUTURE CITY', scroll: 0.88, color: '#00f3ff' },
  { id: 'reveal', name: 'FINAL REVEAL', scroll: 1.0, color: '#ff0055' }
];
