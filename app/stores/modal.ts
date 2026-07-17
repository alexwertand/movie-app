import { defineStore } from 'pinia'

import type { ModalId } from '#shared/types/app/modal/modalIds'
import type { ModalPayloadMap } from '#shared/types/app/modal/ModalPayloadMap'

export const useModalStore = defineStore('modal', () => {
  const modals = ref<Partial<ModalPayloadMap>>({})

  function open<K extends ModalId>(
    id: K,
    payload: ModalPayloadMap[K],
  ) {
    modals.value[id] = payload
    updateBodyScroll()
  }

  function close(id: ModalId) {
    delete modals.value[id]
    updateBodyScroll()
  }

  function isOpen(id: ModalId) {
    return id in modals.value
  }

  function updateBodyScroll() {
    if (!import.meta.client) return

    const hasOpenModals = Object.keys(modals.value).length > 0

    document.body.classList.toggle('modal-open', hasOpenModals)
  }

  return {
    modals,
    open,
    close,
    isOpen,
  }
})