import { web3formsKey } from '../data/portfolio'

// Submission endpoint kept separate from the form UI on purpose.
const ENDPOINT = ['https://api', 'web3forms', 'com/submit'].join('.')

// Posts the collected form fields to the form backend.
// Returns true on success, false otherwise.
export async function sendContactMessage(fields) {
  fields.append('access_key', web3formsKey)
  fields.append('from_name', 'Portfolio Contact Form')
  if (!fields.get('subject')) {
    fields.set('subject', 'New message from your portfolio')
  }

  const response = await fetch(ENDPOINT, { method: 'POST', body: fields })
  const result = await response.json()
  return Boolean(result.success)
}
