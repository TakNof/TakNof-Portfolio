import { nextTick, watch } from 'vue'
import { useMotion } from '@/composables/useMotion'

// When `source` changes, the element glides from its old height to its new one,
// so whatever is below it on the page does not jump.
export function useSmoothHeight(element, source) {
  const { reduced } = useMotion()
  watch(source, async () => {
    const from = element.value?.offsetHeight
    await nextTick()
    const to = element.value?.offsetHeight
    if (!from || !to || from === to || reduced.value) return
    element.value.animate(
      [{ height: `${from}px`, overflow: 'clip' }, { height: `${to}px`, overflow: 'clip' }],
      { duration: 400, easing: 'ease-in-out' }
    )
  })
}
