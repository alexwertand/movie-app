import AppModalVideoPlayer from './VideoPlayer.vue'

import { MODAL } from '#shared/types/app/modal/modalIds'

export const modalRegistry = {
  [MODAL.VIDEO_PLAYER]: AppModalVideoPlayer,
}