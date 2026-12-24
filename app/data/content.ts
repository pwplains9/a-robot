export const site = {
  name: 'AXIOM',
  lab: 'INTELLIGENCE LAB',
  year: '2026',
  tagline: 'Intelligence takes shape.'
}

export const navLinks = [
  { href: '#vision', label: 'Vision' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#research', label: 'Research' }
]

export const mobileLinks = [
  { href: '#home', label: 'Home' },
  { href: '#vision', label: 'Vision' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'The next frontier' }
]

export const principles = [
  {
    id: 'dot1',
    tone: 'p1',
    title: 'Perception',
    text: 'Identify relevant patterns in images, language and other signals. Turn raw observations into representations a system can use.'
  },
  {
    id: 'dot2',
    tone: 'p2',
    title: 'Connection',
    text: 'Link observations with context. Explore how reasoning can combine separate pieces of evidence into a coherent interpretation.'
  },
  {
    id: 'dot3',
    tone: 'p3',
    title: 'Intention',
    text: 'Translate understanding into a useful response. Keep human goals and the consequences of each decision in view.'
  }
]

export const assemblySteps = [
  {
    part: 0,
    kicker: 'Architecture / Fragment',
    title: 'From fragments',
    accent: 'to a system',
    text: 'An AI system starts with inputs. The way those inputs are represented determines which patterns can be recognized and compared.',
    foot: '01 — Perception'
  },
  {
    part: 1,
    kicker: 'Architecture / Connection',
    title: 'Connections',
    accent: 'create meaning',
    text: 'Reasoning brings representations together, building relationships and testing whether different pieces of information support the same conclusion.',
    foot: '02 — Connection'
  },
  {
    part: 2,
    kicker: 'Architecture / Coherence',
    title: 'A clearer',
    accent: 'direction',
    text: 'An intelligent system must respond to new information without losing its purpose. Adaptation is the ability to reorganize what it knows as conditions change.',
    foot: '03 — Intention'
  }
]

export const researchVisuals = [
  {
    src: '/research-representation.webp',
    alt: 'Layered optical glass and a refracted orange light beam, illustrating AI representation'
  },
  {
    src: '/research-reasoning.webp',
    alt: 'Connected geometric metal and glass lattice with an orange path, illustrating AI reasoning'
  },
  {
    src: '/research-adaptation.webp',
    alt: 'Flexible spiral sculpture of metallic fins with an orange light filament, illustrating AI adaptation'
  }
]

export const researchStates = [
  {
    title: 'Represent the world.',
    text: 'Representation turns information into a structure a model can work with, from visual features to relationships between concepts.'
  },
  {
    title: 'Reason with context.',
    text: 'Reasoning connects evidence, context and prior knowledge to evaluate interpretations instead of treating each signal in isolation.'
  },
  {
    title: 'Adapt to change.',
    text: 'Adaptation explores how systems respond to unfamiliar inputs and changing conditions while keeping their goals and constraints intact.'
  }
]

export const researchControls = ['Representation', 'Reasoning', 'Adaptation']

export const questions = [
  {
    title: 'Human context',
    text: 'How can an AI system recognize the context and goals behind a request? Explore interactions that support human intent without assuming more than the evidence allows.',
    open: true
  },
  {
    title: 'Collective intelligence',
    text: 'How might independent models exchange useful information and coordinate their decisions? Explore where cooperation can improve understanding and where it introduces new risks.',
    open: false
  },
  {
    title: 'Adaptive systems',
    text: 'How can systems adjust to unfamiliar conditions while maintaining predictable behavior? Explore feedback, evaluation and the safeguards that make adaptation meaningful.',
    open: false
  }
]
