import { Scrollbar } from 'swiper/modules'

export const swiperPresets = {
  default: {
    modules: [Scrollbar],
    scrollbar: { draggable: true },
    slidesPerView: 'auto',
    spaceBetween: 16,
  },
  hero: {
    slidesPerView: 1,
    spaceBetween: 0,
  },
  similar: {
    slidesPerView: 2,
    spaceBetween: 16,
  },
}