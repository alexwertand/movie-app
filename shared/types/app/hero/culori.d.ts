declare module 'culori' {
  export interface RgbColor {
    mode: 'rgb'
    r: number
    g: number
    b: number
    alpha?: number
  }

  export interface OklchColor {
    mode: 'oklch'
    l: number
    c: number
    h?: number
    alpha?: number
  }

  export type Color =
    | RgbColor
    | OklchColor

  export function rgb(
    color: Color,
  ): RgbColor | undefined

  export function oklch(
    color: Color,
  ): OklchColor | undefined

  export function wcagContrast(
    colorA: Color,
    colorB: Color,
  ): number
}