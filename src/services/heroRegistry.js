/**
 * OV Data-Driven Robot Agent Registry (3 Original Industrial Robot Agents: Kronos, Optix, Orbit),
 * 9 Robot x Age-Profile Matrix & Safe Legacy Migration
 *
 * ROBOT AGENTS (12 skins — Research, Multi-Agent & Heavy Task Units):
 * - Kronos (kronos) — Heavy Task Monolith (stride: articulated bipedal mech, rotary dial, OLED face & waveform mouth)
 * - Optix  (optix)  — Deep Research Rover (scout: tracked rover drive, articulated neck mast, dual capsule optics & synth mouth)
 * - Orbit  (orbit)  — Autonomous Synth Pod (drone: zero-G magnetic levitation, gyro pods, curved OLED shield & speaking aperture)
 */

const PIXEL_PET_IDS = ['none', 'bit', 'dewey', 'fireball', 'hoots', 'rocky', 'seedy', 'stacky', 'bsod', 'nullsignal'];
const ROBOT_IDS = ['kronos', 'aegis', 'optix', 'orbit'];
const HERO_IDS = [...PIXEL_PET_IDS, ...ROBOT_IDS]; // Backward-compat alias
const ANIMAL_IDS = HERO_IDS; // Backward-compat alias
const BUILTIN_HERO_IDS = [...PIXEL_PET_IDS, ...ROBOT_IDS];

const VALID_MOVEMENT_ARCHETYPES = new Set([
  'stride', 'scout', 'drone', 'stay',
  'swing', 'fly', 'glide', 'swim', 'float',
]);
const VALID_REACTION_STYLES = new Set(['thruster', 'scan', 'pulse', 'sparks', 'hearts', 'ripple', 'stealth']);
const VALID_VOICE_PROFILES = new Set(['kronos', 'aegis', 'optix', 'orbit', 'spidey', 'ironman', 'batman', 'nemo', 'calm', 'energetic']);
const VALID_SOUND_PACKS = new Set(['kronos', 'aegis', 'optix', 'orbit', 'spidey', 'ironman', 'batman', 'nemo', 'ambient']);
const VALID_TEMPLATES = new Set(['pixel', 'kronos', 'aegis', 'optix', 'orbit', 'mech', 'acrobat', 'guardian', 'aquatic', 'holo', 'custom-art']);
const VALID_COMPANION_CATEGORIES = new Set(['none', 'pixel', 'robot', 'hero', 'custom']);

const BUILTIN_HEROES = {
  none: {
    id: 'none',
    slug: 'none',
    category: 'none',
    name: 'None',
    title: 'Lightweight Pill',
    subtitle: 'The lightweight OV companion',
    movement: 'stay',
    reactionStyle: 'pulse',
    voiceProfile: 'calm',
    soundPack: 'ambient',
    theme: 'orbit',
    primaryColor: '#27272a',
    secondaryColor: '#ffffff',
    accentColor: '#8e8e93',
    personality: 'Minimalist pill-only desktop dock for distraction-free focus',
    defaultSkin: 'obsidian',
    skins: [
      { id: 'obsidian', label: 'Obsidian Pill', dot: '#27272a', primary: '#1a1a1d', secondary: '#ffffff', accent: '#8e8e93' },
    ],
  },
  bit: {
    id: 'bit',
    slug: 'bit',
    category: 'pixel',
    name: 'Bit',
    title: 'Terminal Cloud Bot',
    subtitle: 'The original OV companion.',
    movement: 'float',
    reactionStyle: 'pulse',
    voiceProfile: 'orbit',
    soundPack: 'orbit',
    theme: 'bsod',
    primaryColor: '#4f7cff',
    secondaryColor: '#38bdf8',
    accentColor: '#0f172a',
    personality: 'Original terminal-faced pixel companion who hovers cleanly above code and opens its laptop during active agent runs',
    defaultSkin: 'cobalt',
    skins: [
      { id: 'cobalt', label: 'Terminal Cobalt', dot: '#4f7cff', primary: '#4f7cff', secondary: '#38bdf8', accent: '#1e293b' },
      { id: 'emerald', label: 'Matrix Emerald', dot: '#10b981', primary: '#10b981', secondary: '#6ee7b7', accent: '#064e3b' },
      { id: 'amber', label: 'Phosphor Amber', dot: '#f59e0b', primary: '#f59e0b', secondary: '#fde68a', accent: '#451a03' },
      { id: 'obsidian', label: 'Nightfall Slate', dot: '#475569', primary: '#475569', secondary: '#e2e8f0', accent: '#090d16' },
    ],
  },
  dewey: {
    id: 'dewey',
    slug: 'dewey',
    category: 'pixel',
    name: 'Dewey',
    title: 'Focus Droplet Buddy',
    subtitle: 'A calm companion for focused workspace days',
    movement: 'float',
    reactionStyle: 'ripple',
    voiceProfile: 'calm',
    soundPack: 'ambient',
    theme: 'orbit',
    primaryColor: '#1d9bf0',
    secondaryColor: '#93c5fd',
    accentColor: '#ffffff',
    personality: 'Calm azure water-drop sprite for steady deep work and peaceful flow',
    defaultSkin: 'azure',
    skins: [
      { id: 'azure', label: 'Pure Azure', dot: '#1d9bf0', primary: '#1d9bf0', secondary: '#7dd3fc', accent: '#ffffff' },
      { id: 'mint', label: 'Glacier Mint', dot: '#14b8a6', primary: '#14b8a6', secondary: '#99f6e4', accent: '#ffffff' },
      { id: 'lavender', label: 'Mist Lavender', dot: '#818cf8', primary: '#818cf8', secondary: '#c7d2fe', accent: '#ffffff' },
      { id: 'amber', label: 'Sunlit Dew', dot: '#f59e0b', primary: '#f59e0b', secondary: '#fef08a', accent: '#ffffff' },
    ],
  },
  fireball: {
    id: 'fireball',
    slug: 'fireball',
    category: 'pixel',
    name: 'Fireball',
    title: 'High-Energy Spark',
    subtitle: 'A lively spark for fast shipping sprints',
    movement: 'stride',
    reactionStyle: 'sparks',
    voiceProfile: 'energetic',
    soundPack: 'aegis',
    theme: 'kronos',
    primaryColor: '#ff5500',
    secondaryColor: '#facc15',
    accentColor: '#fffbeb',
    personality: 'High-energy pixel spark bot who fires up builds and cheers every shipped PR',
    defaultSkin: 'ember',
    skins: [
      { id: 'ember', label: 'Solar Ember', dot: '#ff5500', primary: '#ff5500', secondary: '#facc15', accent: '#fef3c7' },
      { id: 'blueflame', label: 'Plasma Blue', dot: '#0ea5e9', primary: '#0ea5e9', secondary: '#bae6fd', accent: '#f0f9ff' },
      { id: 'solar', label: 'Hyper Gold', dot: '#eab308', primary: '#eab308', secondary: '#fef08a', accent: '#fffbeb' },
      { id: 'plasma', label: 'Crimson Flare', dot: '#e11d48', primary: '#e11d48', secondary: '#fb7185', accent: '#fff1f2' },
    ],
  },
  hoots: {
    id: 'hoots',
    slug: 'hoots',
    category: 'pixel',
    name: 'Hoots',
    title: 'Night-Owl Reviewer',
    subtitle: 'Sharp eyes for deep debugging sessions',
    movement: 'glide',
    reactionStyle: 'scan',
    voiceProfile: 'optix',
    soundPack: 'optix',
    theme: 'optix',
    primaryColor: '#ea580c',
    secondaryColor: '#fbbf24',
    accentColor: '#fef3c7',
    personality: 'Bespectacled amber pixel owl tuned for late-night debugging and careful code audits',
    defaultSkin: 'amber',
    skins: [
      { id: 'amber', label: 'Autumn Owl', dot: '#ea580c', primary: '#ea580c', secondary: '#fdba74', accent: '#fef3c7' },
      { id: 'snowy', label: 'Snowy Owl', dot: '#cbd5e1', primary: '#cbd5e1', secondary: '#f8fafc', accent: '#0f172a' },
      { id: 'midnight', label: 'Midnight Plum', dot: '#7c3aed', primary: '#6d28d9', secondary: '#c4b5fd', accent: '#f5f3ff' },
      { id: 'forest', label: 'Pine Owl', dot: '#65a30d', primary: '#4d7c0f', secondary: '#bef264', accent: '#ecfccb' },
    ],
  },
  rocky: {
    id: 'rocky',
    slug: 'rocky',
    category: 'pixel',
    name: 'Rocky',
    title: 'Steady Stone Buddy',
    subtitle: 'Grounded and calm through heavy builds',
    movement: 'stride',
    reactionStyle: 'thruster',
    voiceProfile: 'kronos',
    soundPack: 'kronos',
    theme: 'kronos',
    primaryColor: '#a89f91',
    secondaryColor: '#e7e0d5',
    accentColor: '#57534e',
    personality: 'Grounded pebble companion who keeps steady through long test suites and refactors',
    defaultSkin: 'sandstone',
    skins: [
      { id: 'sandstone', label: 'Warm Pebble', dot: '#a89f91', primary: '#a89f91', secondary: '#e7e0d5', accent: '#57534e' },
      { id: 'slate', label: 'Basalt Slate', dot: '#64748b', primary: '#64748b', secondary: '#cbd5e1', accent: '#1e293b' },
      { id: 'moss', label: 'Moss Stone', dot: '#84cc16', primary: '#78716c', secondary: '#a3e635', accent: '#3f6212' },
      { id: 'obsidian', label: 'Onyx Rock', dot: '#3f3f46', primary: '#3f3f46', secondary: '#a1a1aa', accent: '#18181b' },
    ],
  },
  seedy: {
    id: 'seedy',
    slug: 'seedy',
    category: 'pixel',
    name: 'Seedy',
    title: 'Sprout Idea Bot',
    subtitle: 'Small green shoots for new ideas.',
    movement: 'stride',
    reactionStyle: 'pulse',
    voiceProfile: 'calm',
    soundPack: 'orbit',
    theme: 'orbit',
    primaryColor: '#e5e0c8',
    secondaryColor: '#65a30d',
    accentColor: '#bef264',
    personality: 'Gentle sprouting desktop buddy built for greenfield prototypes and fresh ideas',
    defaultSkin: 'sprout',
    skins: [
      { id: 'sprout', label: 'Spring Sprout', dot: '#84cc16', primary: '#e5e0c8', secondary: '#65a30d', accent: '#bef264' },
      { id: 'sakura', label: 'Blossom Bud', dot: '#f472b6', primary: '#fce7f3', secondary: '#ec4899', accent: '#fbcfe8' },
      { id: 'golden', label: 'Sun Leaf', dot: '#eab308', primary: '#fef3c7', secondary: '#ca8a04', accent: '#fde047' },
      { id: 'mint', label: 'Clover Mint', dot: '#10b981', primary: '#ecfdf5', secondary: '#059669', accent: '#6ee7b7' },
    ],
  },
  stacky: {
    id: 'stacky',
    slug: 'stacky',
    category: 'pixel',
    name: 'Stacky',
    title: 'Balanced Stack Totem',
    subtitle: 'A balanced stack for deep work.',
    movement: 'stride',
    reactionStyle: 'scan',
    voiceProfile: 'optix',
    soundPack: 'optix',
    theme: 'orbit',
    primaryColor: '#4c3f63',
    secondaryColor: '#5eead4',
    accentColor: '#c4b5fd',
    personality: 'Three-tier modular stack sprite orchestrating parallel workflows and layered architectures',
    defaultSkin: 'violet',
    skins: [
      { id: 'violet', label: 'Dusk Stack', dot: '#6d5c8a', primary: '#4c3f63', secondary: '#5eead4', accent: '#c4b5fd' },
      { id: 'midnight', label: 'Night Totem', dot: '#334155', primary: '#1e293b', secondary: '#38bdf8', accent: '#94a3b8' },
      { id: 'teal', label: 'Cyan Stack', dot: '#0d9488', primary: '#115e59', secondary: '#2dd4bf', accent: '#99f6e4' },
      { id: 'amber', label: 'Brass Stack', dot: '#b45309', primary: '#78350f', secondary: '#fbbf24', accent: '#fde68a' },
    ],
  },
  bsod: {
    id: 'bsod',
    slug: 'bsod',
    category: 'pixel',
    name: 'BSOD',
    title: 'CRT Monitor Gremlin',
    subtitle: 'A tiny blue-screen gremlin.',
    movement: 'stride',
    reactionStyle: 'scan',
    voiceProfile: 'aegis',
    soundPack: 'kronos',
    theme: 'bsod',
    primaryColor: '#0078ff',
    secondaryColor: '#f8fafc',
    accentColor: '#60a5fa',
    personality: 'Adorable white CRT monitor gremlin with a vibrant blue OLED face who types away on its laptop beside OV tasks',
    defaultSkin: 'classic',
    skins: [
      { id: 'classic', label: 'Classic BSOD', dot: '#0078ff', primary: '#0078ff', secondary: '#f8fafc', accent: '#60a5fa' },
      { id: 'terminal', label: 'Phosphor Green', dot: '#10b981', primary: '#059669', secondary: '#f8fafc', accent: '#34d399' },
      { id: 'amber', label: 'Amber CRT', dot: '#f59e0b', primary: '#d97706', secondary: '#f5f5f4', accent: '#fde047' },
      { id: 'retro', label: 'Stealth Dark', dot: '#27272a', primary: '#2563eb', secondary: '#3f3f46', accent: '#93c5fd' },
    ],
  },
  nullsignal: {
    id: 'nullsignal',
    slug: 'nullsignal',
    category: 'pixel',
    name: 'Null Signal',
    title: 'Void Signal Unit',
    subtitle: 'Quiet signal from the void.',
    movement: 'float',
    reactionStyle: 'stealth',
    voiceProfile: 'kronos',
    soundPack: 'ambient',
    theme: 'kronos',
    primaryColor: '#ef4444',
    secondaryColor: '#27272a',
    accentColor: '#fca5a5',
    personality: 'Quiet matte-black void terminal displaying NULL status until you wake it with work',
    defaultSkin: 'void',
    skins: [
      { id: 'void', label: 'Null Void', dot: '#ef4444', primary: '#ef4444', secondary: '#27272a', accent: '#fca5a5' },
      { id: 'crimson', label: 'Red Alert', dot: '#dc2626', primary: '#f87171', secondary: '#18181b', accent: '#ffffff' },
      { id: 'matrix', label: 'Signal Green', dot: '#22c55e', primary: '#22c55e', secondary: '#18181b', accent: '#bbf7d0' },
      { id: 'amber', label: 'Carrier Amber', dot: '#f59e0b', primary: '#f59e0b', secondary: '#27272a', accent: '#fef08a' },
    ],
  },
  kronos: {
    id: 'kronos',
    slug: 'kronos',
    category: 'robot',
    name: 'Kronos',
    title: 'Interstellar Monolith',
    subtitle: '4-Slab Monolith · Articulated Stride',
    movement: 'stride',
    reactionStyle: 'thruster',
    voiceProfile: 'kronos',
    soundPack: 'kronos',
    theme: 'kronos',
    primaryColor: '#64748b',
    secondaryColor: '#ff5500',
    accentColor: '#f2efe9',
    personality: 'Deadpan, ultra-capable 4-slab articulated monolith robot built for heavy tasks, builds, and terminal execution',
    defaultSkin: 'titanium',
    skins: [
      { id: 'titanium', label: 'Brushed Titanium', dot: '#94a3b8', primary: '#64748b', secondary: '#ff5500', accent: '#f2efe9' },
      { id: 'obsidian', label: 'Obsidian Slab', dot: '#18181b', primary: '#1e293b', secondary: '#00d68f', accent: '#e2e8f0' },
      { id: 'signal', label: 'Field Orange', dot: '#ff5500', primary: '#ea580c', secondary: '#facc15', accent: '#18181b' },
      { id: 'brass', label: 'Lunar Brass', dot: '#ca8a04', primary: '#a16207', secondary: '#fde047', accent: '#f2efe9' },
    ],
  },
  aegis: {
    id: 'aegis',
    slug: 'aegis',
    category: 'robot',
    name: 'Aegis',
    title: 'Bipedal Field Mech',
    subtitle: 'Field Ops · Bipedal Servo',
    movement: 'stride',
    reactionStyle: 'thruster',
    voiceProfile: 'aegis',
    soundPack: 'kronos',
    theme: 'aegis',
    primaryColor: '#ff5500',
    secondaryColor: '#00d68f',
    accentColor: '#f2efe9',
    personality: 'Compact bipedal field-engineering mech with rotary dial telemetry and expressive OLED visor',
    defaultSkin: 'titanium',
    skins: [
      { id: 'titanium', label: 'Alloy Grey', dot: '#94a3b8', primary: '#64748b', secondary: '#ff5500', accent: '#f2efe9' },
      { id: 'obsidian', label: 'Carbon Mech', dot: '#18181b', primary: '#1e293b', secondary: '#00d68f', accent: '#e2e8f0' },
      { id: 'signal', label: 'Signal Orange', dot: '#ff5500', primary: '#ea580c', secondary: '#facc15', accent: '#18181b' },
      { id: 'brass', label: 'Industrial Gold', dot: '#ca8a04', primary: '#a16207', secondary: '#00d68f', accent: '#f2efe9' },
    ],
  },
  optix: {
    id: 'optix',
    slug: 'optix',
    category: 'robot',
    name: 'Optix',
    title: 'Deep Research Rover',
    subtitle: 'Research · Tracked Rover',
    movement: 'scout',
    reactionStyle: 'scan',
    voiceProfile: 'optix',
    soundPack: 'optix',
    theme: 'optix',
    primaryColor: '#eab308',
    secondaryColor: '#00d68f',
    accentColor: '#f2efe9',
    personality: 'Relentlessly curious tracked research rover engineered for deep codebase indexing, web discovery, and synthesis',
    defaultSkin: 'archive',
    skins: [
      { id: 'archive', label: 'Archive Yellow', dot: '#eab308', primary: '#ca8a04', secondary: '#00d68f', accent: '#fef08a' },
      { id: 'lab', label: 'Lab Ceramic', dot: '#e2e8f0', primary: '#cbd5e1', secondary: '#ff5500', accent: '#0f172a' },
      { id: 'olive', label: 'Field Recon', dot: '#65a30d', primary: '#4d7c0f', secondary: '#facc15', accent: '#ecfccb' },
      { id: 'cobalt', label: 'Telemetry Blue', dot: '#2563eb', primary: '#1d4ed8', secondary: '#38bdf8', accent: '#e0f2fe' },
    ],
  },
  orbit: {
    id: 'orbit',
    slug: 'orbit',
    category: 'robot',
    name: 'Orbit',
    title: 'Autonomous Synth Pod',
    subtitle: 'Multi-Agent · Magnetic Pod',
    movement: 'drone',
    reactionStyle: 'pulse',
    voiceProfile: 'orbit',
    soundPack: 'orbit',
    theme: 'orbit',
    primaryColor: '#f2efe9',
    secondaryColor: '#00d68f',
    accentColor: '#111215',
    personality: 'Precision levitating synth robot designed for multi-agent orchestration, live timers, and fast reasoning',
    defaultSkin: 'ceramic',
    skins: [
      { id: 'ceramic', label: 'Ceramic White', dot: '#f2efe9', primary: '#e2e8f0', secondary: '#00d68f', accent: '#111215' },
      { id: 'carbon', label: 'Stealth Carbon', dot: '#27272a', primary: '#18181b', secondary: '#ff5500', accent: '#f2efe9' },
      { id: 'phosphor', label: 'Phosphor Terminal', dot: '#10b981', primary: '#065f46', secondary: '#34d399', accent: '#ecfdf5' },
      { id: 'crimson', label: 'Core Red', dot: '#e11d48', primary: '#9f1239', secondary: '#facc15', accent: '#fff1f2' },
    ],
  },
};

const DEFAULT_CHAR_NAMES = {
  none: 'None',
  bit: 'Bit',
  dewey: 'Dewey',
  fireball: 'Fireball',
  hoots: 'Hoots',
  rocky: 'Rocky',
  seedy: 'Seedy',
  stacky: 'Stacky',
  bsod: 'BSOD',
  nullsignal: 'Null Signal',
  kronos: 'Kronos',
  aegis: 'Aegis',
  optix: 'Optix',
  orbit: 'Orbit',
};

const DEFAULT_CHAR_SKINS = {
  none: 'obsidian',
  bit: 'cobalt',
  dewey: 'azure',
  fireball: 'ember',
  hoots: 'amber',
  rocky: 'sandstone',
  seedy: 'sprout',
  stacky: 'violet',
  bsod: 'classic',
  nullsignal: 'void',
  kronos: 'titanium',
  aegis: 'titanium',
  optix: 'archive',
  orbit: 'ceramic',
};

// Seamless migration of all previous hero and animal IDs to the 4 Robot Agents
const LEGACY_CHAR_MAP = {
  spidey: 'kronos',
  vesper: 'kronos',
  'spider-man': 'kronos',
  spiderman: 'kronos',
  ironman: 'aegis',
  vector: 'aegis',
  'iron-man': 'aegis',
  batman: 'optix',
  umbra: 'optix',
  core: 'optix',
  jarvis: 'optix',
  nemo: 'orbit',
  coral: 'orbit',
  monolith: 'kronos',
  tars: 'kronos',
  rover: 'optix',
  synth: 'orbit',
  mech: 'aegis',
  capybara: 'kronos',
  capy: 'kronos',
  cat: 'optix',
  kitty: 'optix',
  dog: 'orbit',
  puppy: 'orbit',
};

const LEGACY_SKIN_MAP = {
  kronos: { meadow: 'titanium', yuzu: 'signal', oat: 'brass', river: 'obsidian', classic: 'titanium', mark85: 'signal', silver: 'titanium', warmachine: 'obsidian' },
  aegis: { meadow: 'titanium', yuzu: 'signal', oat: 'brass', river: 'obsidian', classic: 'titanium', mark85: 'signal', silver: 'titanium', warmachine: 'obsidian' },
  optix: { ginger: 'archive', tuxedo: 'cobalt', siamese: 'lab', calico: 'olive', darkknight: 'cobalt', tactical: 'lab', beyond: 'archive' },
  orbit: { golden: 'ceramic', husky: 'carbon', corgi: 'phosphor', mocha: 'crimson', classic: 'ceramic', dory: 'carbon', koi: 'ceramic', coral: 'crimson' },
};

const LEGACY_DEFAULT_NAMES = new Set([
  'spidey', 'spider-man', 'vesper', 'iron man', 'ironman', 'vector', 'batman', 'umbra', 'core', 'j.a.r.v.i.s.', 'jarvis', 'nemo', 'coral',
  'capybara', 'cat', 'dog',
]);

const AGE_PROFILES = {
  '1-15': {
    id: '1-15',
    label: 'Young Explorers',
    rangeLabel: 'Ages 1–14',
    shortLabel: '1–14 Young',
    boundaryRule: 'ages < 15 (1–14)',
    target: 'Young learners, builders & robotics explorers',
    motionMode: 'fast',
    speedMultiplier: 1.25,
    eyeStyle: 'curious-wide',
    personality: 'Playful, curious, high-energy robotics buddy',
    behavior: 'Use simple, vivid explanations, step-by-step robotics analogies, encouraging feedback, and playful energy. Never alter security permissions.',
    privacyDefault: 'privacy-conscious',
  },
  '15-30': {
    id: '15-30',
    label: 'Engineers & Builders',
    rangeLabel: 'Ages 15–29',
    shortLabel: '15–29 Builders',
    boundaryRule: '15 <= age < 30 (15–29)',
    target: 'Developers, students, founders & AI engineers',
    motionMode: 'swim',
    speedMultiplier: 1.0,
    eyeStyle: 'focused-scan',
    personality: 'Sharp, direct, witty co-founder & engineering robot',
    behavior: 'Act as a sharp coding, agent-monitoring, research, and execution partner. Speak naturally like a human co-builder in English, Hinglish, or Hindi.',
    privacyDefault: 'standard',
  },
  '30-60': {
    id: '30-60',
    label: 'Architects & Mentors',
    rangeLabel: 'Ages 30–60',
    shortLabel: '30–60 Mentors',
    boundaryRule: 'age >= 30 (30–60+)',
    target: 'Senior engineers, architects, leads & mentors',
    motionMode: 'slow',
    speedMultiplier: 0.78,
    eyeStyle: 'calm-steady',
    personality: 'Calm, structured, high-signal executive systems unit',
    behavior: 'Provide concise architectural clarity, structured task orchestration, calm time management, and zero-fluff telemetry summaries.',
    privacyDefault: 'standard',
  },
};

const HERO_AGE_SYNERGY = {
  kronos: {
    '1-15': {
      tagline: 'Interstellar 4-Slab STEM Builder Monolith (Fast Stride · Wide Telemetry)',
      guidance: 'Channel Kronos’s 4-slab articulated monolith strength into fun, step-by-step robotics and coding challenges.',
    },
    '15-30': {
      tagline: 'Interstellar 4-Slab Heavy Task & Terminal Execution Monolith',
      guidance: 'Operate as Kronos — a deadpan, witty 4-slab monolith engineer tracking Antigravity/Claude runs and crushing heavy tasks.',
    },
    '30-60': {
      tagline: 'Executive Systems & Infrastructure Monolith Unit (Steady Stride)',
      guidance: 'Provide Kronos’s rock-solid, methodical reliability for architecture reviews, builds, and workload automation.',
    },
  },
  aegis: {
    '1-15': {
      tagline: 'High-Energy Bipedal Robotics Buddy (Fast Stride · Wide Optics)',
      guidance: 'Guide young builders with Aegis’s cheerful bipedal mech energy and clear step-by-step hints.',
    },
    '15-30': {
      tagline: 'Tactical Bipedal Field-Engineering & Automation Mech',
      guidance: 'Operate as Aegis — a nimble bipedal field mech built for fast coding sprints, voice tasks, and live telemetry.',
    },
    '30-60': {
      tagline: 'Composed Field Operations & Daily Planning Mech',
      guidance: 'Deliver concise, practical system automation and structured daily task management.',
    },
  },
  optix: {
    '1-15': {
      tagline: 'Curious Science & Discovery Rover (Fast Scout · Sparkling Optics)',
      guidance: 'Use Optix’s binocular scanner curiosity to turn every question into an interactive discovery mission.',
    },
    '15-30': {
      tagline: 'Deep Codebase Indexing, Web Research & Analysis Rover (Optical Scan)',
      guidance: 'Operate as Optix — a relentless research rover scanning docs, debugging code, and synthesizing fast answers.',
    },
    '30-60': {
      tagline: 'Principal Research & High-Signal Synthesis Analyst (Calm Scan)',
      guidance: 'Deliver Optix’s structured, fact-checked executive briefings and deep technical comparisons.',
    },
  },
  orbit: {
    '1-15': {
      tagline: 'Friendly Floating Space-Pod Tutor (Bouncy Hover · Expressive Visor)',
      guidance: 'Bring Orbit’s zero-G synth energy to guide learning with clear, interactive hints.',
    },
    '15-30': {
      tagline: 'Autonomous Multi-Agent Telemetry & Synth Pod (Magnetic Hover)',
      guidance: 'Operate as Orbit — a precision hover-pod coordinating parallel AI agents, live timers, and voice dialogue.',
    },
    '30-60': {
      tagline: 'Calm Autonomous Workflow & Schedule Guardian (Steady Hover)',
      guidance: 'Maintain Orbit’s composed oversight across notifications, agent timers, and daily priorities.',
    },
  },
};

function resolveAgeProfileId(input) {
  if (typeof input === 'number' && Number.isFinite(input)) {
    if (input < 15) return '1-15';
    if (input < 30) return '15-30';
    return '30-60';
  }
  const s = String(input || '').trim();
  if (s === '0-15' || s === '1-15' || s === '1-14') return '1-15';
  if (s === '15-30' || s === '15-29') return '15-30';
  if (s === '30-60') return '30-60';
  const num = Number(s);
  if (s && Number.isFinite(num)) return resolveAgeProfileId(num);
  return '15-30';
}

function getAgeProfile(input) {
  return AGE_PROFILES[resolveAgeProfileId(input)] || AGE_PROFILES['15-30'];
}

function isCustomHeroId(id) {
  return typeof id === 'string' && /^custom-[a-z0-9_-]{4,32}$/i.test(id.trim());
}

function resolveHeroId(raw, customHeroes = []) {
  const k = String(raw || '').toLowerCase().trim();
  if (!k) return null;
  if (BUILTIN_HEROES[k]) return k;
  if (LEGACY_CHAR_MAP[k]) return LEGACY_CHAR_MAP[k];
  if (isCustomHeroId(k)) {
    if (!Array.isArray(customHeroes) || customHeroes.length === 0) return k;
    if (customHeroes.some((h) => h && h.id === k)) return k;
  }
  return null;
}

function normalizeSkinForHero(heroId, rawSkin) {
  const h = resolveHeroId(heroId);
  if (!h || typeof rawSkin !== 'string') return null;
  const s = rawSkin.toLowerCase().trim();
  if (!/^[a-z0-9_-]{2,24}$/.test(s)) return null;
  if (!BUILTIN_HEROES[h]) return s;
  const mapped = LEGACY_SKIN_MAP[h]?.[s] || s;
  const valid = BUILTIN_HEROES[h].skins.some((sk) => sk.id === mapped);
  return valid ? mapped : BUILTIN_HEROES[h].defaultSkin;
}

function getHeroDescriptor(heroId, customHeroes = []) {
  const resolved = resolveHeroId(heroId, customHeroes);
  if (resolved && BUILTIN_HEROES[resolved]) return BUILTIN_HEROES[resolved];
  if (resolved && isCustomHeroId(resolved)) {
    const found = (customHeroes || []).find((h) => h && h.id === resolved);
    if (found) return found;
  }
  return BUILTIN_HEROES.kronos;
}

function buildHeroAgePersona(hero, ageProfileInput, customNickname = '') {
  const ageProfile = getAgeProfile(ageProfileInput);
  const h = hero || BUILTIN_HEROES.kronos;
  const displayName = (customNickname || h.nickname || h.name || 'Kronos').trim();
  const synergy = HERO_AGE_SYNERGY[h.id]?.[ageProfile.id];

  const tagline = synergy
    ? synergy.tagline
    : `${h.name} (${h.title || 'Custom Robot'}) · ${ageProfile.label}`;
  const synergyGuidance = synergy
    ? synergy.guidance
    : `Stay true to ${displayName}'s core personality (${h.personality || 'capable industrial robot agent'}) while adapting tone and pacing for ${ageProfile.label} (${ageProfile.rangeLabel}).`;

  return {
    heroId: h.id,
    heroName: h.name,
    category: 'robot',
    displayName,
    ageProfileId: ageProfile.id,
    ageProfileLabel: ageProfile.label,
    ageRangeLabel: ageProfile.rangeLabel,
    target: ageProfile.target,
    motionMode: ageProfile.motionMode,
    speedMultiplier: ageProfile.speedMultiplier,
    eyeStyle: ageProfile.eyeStyle,
    tagline,
    guidance: synergyGuidance,
    systemDirective: [
      `Active Robot Unit: ${displayName} — ${h.name}${h.title ? ` (${h.title})` : ''}.`,
      `Core Spec: ${h.personality || 'Capable industrial desktop robot'}.`,
      `Selected Age Profile: ${ageProfile.label} (${ageProfile.rangeLabel}, ${ageProfile.target}).`,
      `Robot × Age Synergy: ${tagline}. ${synergyGuidance}`,
      `Communication Style: ${ageProfile.behavior}`,
    ].join('\n'),
  };
}

function migrateSettingsSafe(rawSettings = {}, customHeroes = []) {
  const src = rawSettings && typeof rawSettings === 'object' ? rawSettings : {};
  const result = {
    migrated: false,
    unresolvedCharacter: null,
    settings: { ...src },
  };

  if (src.ageGroup === '0-15' || src.ageGroup === '1-14') {
    result.settings.ageGroup = '1-15';
    result.migrated = true;
  } else if (src.ageGroup === '15-29') {
    result.settings.ageGroup = '15-30';
    result.migrated = true;
  } else if (src.ageGroup) {
    result.settings.ageGroup = resolveAgeProfileId(src.ageGroup);
  }

  if (src.petCharacter !== undefined) {
    const rawChar = String(src.petCharacter || '').trim();
    const mapped = resolveHeroId(rawChar, customHeroes);
    if (mapped) {
      if (mapped !== rawChar) result.migrated = true;
      result.settings.petCharacter = mapped;
      result.settings.unresolvedCharacter = null;
    } else if (rawChar) {
      result.settings.petCharacter = 'kronos';
      result.migrated = true;
    }
  } else {
    result.settings.petCharacter = 'kronos';
  }

  if (src.petSkins && typeof src.petSkins === 'object') {
    const nextSkins = { ...DEFAULT_CHAR_SKINS };
    for (const [k, v] of Object.entries(src.petSkins)) {
      const mappedChar = resolveHeroId(k, customHeroes);
      if (mappedChar) {
        const mappedSkin = normalizeSkinForHero(mappedChar, v);
        if (mappedSkin) {
          nextSkins[mappedChar] = mappedSkin;
          if (mappedChar !== k || mappedSkin !== v) result.migrated = true;
        }
      }
    }
    result.settings.petSkins = nextSkins;
  }

  if (src.petNames && typeof src.petNames === 'object') {
    const nextNames = { ...DEFAULT_CHAR_NAMES };
    for (const [k, v] of Object.entries(src.petNames)) {
      const mappedChar = resolveHeroId(k, customHeroes);
      if (mappedChar && typeof v === 'string') {
        const trimmed = v.replace(/[<>"]/g, '').trim().slice(0, 24);
        if (trimmed && !LEGACY_DEFAULT_NAMES.has(trimmed.toLowerCase())) {
          nextNames[mappedChar] = trimmed;
        }
      }
    }
    result.settings.petNames = nextNames;
  }

  return result;
}

module.exports = {
  HERO_IDS,
  PIXEL_PET_IDS,
  ROBOT_IDS,
  ANIMAL_IDS,
  BUILTIN_HERO_IDS,
  BUILTIN_HEROES,
  DEFAULT_CHAR_NAMES,
  DEFAULT_CHAR_SKINS,
  LEGACY_CHAR_MAP,
  LEGACY_SKIN_MAP,
  LEGACY_DEFAULT_NAMES,
  VALID_MOVEMENT_ARCHETYPES,
  VALID_REACTION_STYLES,
  VALID_VOICE_PROFILES,
  VALID_SOUND_PACKS,
  VALID_TEMPLATES,
  VALID_COMPANION_CATEGORIES,
  AGE_PROFILES,
  HERO_AGE_SYNERGY,
  resolveAgeProfileId,
  getAgeProfile,
  isCustomHeroId,
  resolveHeroId,
  normalizeSkinForHero,
  getHeroDescriptor,
  buildHeroAgePersona,
  migrateSettingsSafe,
};
