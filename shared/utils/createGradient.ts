export function createGradient([r, g, b]: number[]) {
  return `linear-gradient(
    to right,
    rgba(${r}, ${g}, ${b}, 1) 25%,
    rgba(${r}, ${g}, ${b}, .84) 60%,
    rgba(${r}, ${g}, ${b}, .84) 100%
  )`
}