import { CONTACT } from '@/config/contact'

const ENDPOINT = 'https://api.web3forms.com/submit'
const TIMEOUT_MS = 20000

export const canSendMessages = Boolean(CONTACT.web3formsKey)

// Resolves only when the service confirms delivery; throws an Error whose
// message is a key of `contact.errors` in the locale files in every other case.
export async function sendMessage({ name, email, project, message }) {
  if (!canSendMessages) throw new Error('notConnected')

  let response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: CONTACT.web3formsKey,
        subject: `Portfolio message from ${name}`,
        from_name: 'TakNof Portfolio',
        name,
        email, // Web3Forms uses this as the reply-to address
        project: project || 'Not specified',
        message
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS)
    })
  } catch {
    throw new Error('network')
  }

  const result = await response.json().catch(() => null)
  if (response.ok && result?.success) return

  if (response.status === 429) {
    throw new Error('tooMany')
  }
  throw new Error('rejected')
}
