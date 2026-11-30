export interface SpringConfig {
  mass: number;
  stiffness: number;
  damping: number;
  overshootClamping?: boolean;
}

/** Snappy Tech: Instantaneous response, minimal overshoot. Ideal for HUD, code, badges. */
export const SPRING_SNAPPY: SpringConfig = {
  mass: 0.5,
  stiffness: 220,
  damping: 18,
};

/** Smooth Editorial: Flowing, elegant, critically damped. Ideal for Swiss, layouts, modals. */
export const SPRING_SMOOTH: SpringConfig = {
  mass: 1.0,
  stiffness: 120,
  damping: 24,
};

/** Playful Bouncy: Visible overshoot, energetic elastic settle. Ideal for icons, explainer popups. */
export const SPRING_BOUNCY: SpringConfig = {
  mass: 0.8,
  stiffness: 160,
  damping: 12,
};

/** Heavy Cinematic: Substantial mass and momentum. Ideal for cameras, heavy infrastructure. */
export const SPRING_HEAVY: SpringConfig = {
  mass: 2.5,
  stiffness: 85,
  damping: 32,
};

/** Gentle Float: Slow breathing drift. Ideal for ambient backgrounds and idling nodes. */
export const SPRING_GENTLE: SpringConfig = {
  mass: 1.5,
  stiffness: 50,
  damping: 20,
};
