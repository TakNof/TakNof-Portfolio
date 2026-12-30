import { ref } from 'vue'

// Shared by every "Email me" button, so the dialog can be opened from any page.
const isOpen = ref(false)

export function useContactDialog() {
  return {
    isOpen,
    openContact: () => { isOpen.value = true },
    closeContact: () => { isOpen.value = false }
  }
}
