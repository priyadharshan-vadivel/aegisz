/*
 * The AegisZ motion kit. One import for every page.
 *
 * House rules, enforced by review rather than by types:
 * - transform and opacity only; nothing that animates layout;
 * - ease-out, 400-700ms, no bounce and no spring overshoot on entrances;
 * - one signature motion per section;
 * - no animated numbers or counters — we publish no figures, so there is
 *   deliberately no CountUp in this kit and none is to be added;
 * - reduced motion is respected everywhere: Reveal/Stagger/ScaleOnScroll are CSS
 *   that never arms under it, and pages that use the framer pieces wrap
 *   themselves in MotionProvider (reducedMotion="user");
 * - nothing here may block or swallow a pointer event.
 */
export { Magnetic } from "./Magnetic";
export { MotionProvider } from "./MotionProvider";
export { Reveal } from "./Reveal";
export { RevealObserver } from "./RevealObserver";
export { ScaleOnScroll } from "./ScaleOnScroll";
export { ScrollProgress } from "./ScrollProgress";
export { Stagger, StaggerItem } from "./Stagger";
