// Apple Spring Animation Presets
export const spring = {
  snappy:   { type: "spring", stiffness: 400, damping: 30 },
  gentle:   { type: "spring", stiffness: 300, damping: 35 },
  bouncy:   { type: "spring", stiffness: 500, damping: 25, mass: 0.8 },
  smooth:   { type: "spring", stiffness: 200, damping: 40, mass: 1.2 },
  inertia:  { type: "spring", stiffness: 150, damping: 20, mass: 0.5 },
}

// Entrance Animations
export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
}

export const fadeInDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
}

export const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
}

export const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 400, damping: 25 } }
}

// Stagger Animations
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 }
  }
}

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 350, damping: 30 }
  }
}

// Interaction Animations
export const hoverLift = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.02,
    y: -4,
    transition: { type: "spring", stiffness: 400, damping: 25 }
  }
}

export const tapScale = {
  tap: { scale: 0.96 }
}

// Scene Animations
export const modalOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } }
}

export const modalContent = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 35 }
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } }
}

// Float Animation - Using Spring for smooth floating
export const floatAnimation = {
  animate: {
    y: [0, -10, 0],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: [0.45, 0, 0.55, 1], // Custom eased timing for smooth floating
  }
}

// Viewport Configuration
export const viewportConfig = {
  once: true,
  margin: '-100px'
}
