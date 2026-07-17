export const MODAL = {
  VIDEO_PLAYER: 'video-player',
} as const

export type ModalId = typeof MODAL[keyof typeof MODAL]