/**
 * Which surface a component is sitting on. There is no theme toggle: pages
 * alternate dark (black) and light (white) sections, and each section tells its
 * children which one they are on.
 *
 * It matters most for small orange text — #FF5100 is 3.27:1 on white, so it
 * fails AA — which is why `light` swaps in --ae-accent-text (#B83800, 5.83:1).
 * Numerals, rules, borders and pill fills are graphics, not small text, so they
 * keep --ae-accent on both surfaces.
 */
export type Tone = "dark" | "light";
