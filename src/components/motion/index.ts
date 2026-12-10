/*
 * The AegisZ motion kit. One import for every page.
 *
 * House rules, enforced by review rather than by types:
 * - transform and opacity only; nothing that animates layout;
 * - ease-out, 400-700ms, no bounce and no spring overshoot on entrances;
 * - one signature motion per section;
 * - no animated numbers or counters — we publish no figures, so there is
 *   deliberately no CountUp in this kit and none is to be added;
 * - reduced motion is respected everywhere, through MotionConfig
 *   (reducedMotion="user") and the CSS kill switch in globals.css;
 * - nothing here may block or swallow a pointer event.
 */
export { LineDraw } from "./LineDraw";
export { Magnetic } from "./Magnetic";
export { MotionProvider } from "./MotionProvider";
export { ParallaxLayer } from "./ParallaxLayer";
export { Reveal } from "./Reveal";
export { ScaleOnScroll } from "./ScaleOnScroll";
export { ScrollProgress } from "./ScrollProgress";
export { Stagger, StaggerItem } from "./Stagger";
export { WordReveal } from "./WordReveal";
