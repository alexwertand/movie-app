import type { VideoPlayerPayload } from './VideoPlayerPayload'
import { MODAL } from '#shared/types/app/modal/modalIds'

export interface ModalPayloadMap {
  [MODAL.VIDEO_PLAYER]: VideoPlayerPayload
}