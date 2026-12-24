import { initAppExperience } from '~/lib/experience/app'
import { initAssembly } from '~/lib/experience/assembly'
import { initCursor } from '~/lib/experience/cursor'
import { initMotion } from '~/lib/experience/motion'
import { initPreloader } from '~/lib/experience/preloader'

export function useAxiomExperience() {
  onMounted(() => {
    initPreloader()
    initCursor()
    initAppExperience()
    initMotion()
    initAssembly()
  })
}
