import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

declare global {
  interface Window {
    Lenis?: typeof Lenis
    smoothScroll?: Lenis
    sceneState?: Record<string, unknown>
    axiomLoadTimeout?: number
  }
}

export default defineNuxtPlugin(() => {
  window.Lenis = Lenis
})
