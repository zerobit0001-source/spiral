/**
 * Quiet concentric-ring texture — a nod to the spiral in the brand name.
 * Built on the --foreground token, so it adapts to Light and Dark themes.
 */
export function ringPattern(position = "80% 20%", gap = 28): string {
  const line = "color-mix(in oklab, var(--foreground) 6%, transparent)";
  return `repeating-radial-gradient(circle at ${position}, transparent 0px ${gap - 1}px, ${line} ${gap - 1}px ${gap}px)`;
}
