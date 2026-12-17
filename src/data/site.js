/* Business details in one place. Change these and the whole site updates. */

export const PHONE_DISPLAY = '95857 68384'
export const PHONE_TEL = '+919585768384'
export const WHATSAPP = '919585768384'

/* Extra charge per service when the barber comes to the customer's home (petrol is quoted separately on the call). */
export const HOME_EXTRA = 50

/* Prices in rupees. `id` links each service to its translated name and description in i18n.js. */
export const SERVICES = [
  { id: 'haircut', price: 130, icon: 'scissors' },
  { id: 'trim', price: 80, icon: 'comb' },
  { id: 'shave', price: 100, icon: 'razor' },
  { id: 'facial', price: 300, icon: 'face' },
  { id: 'detan', price: 350, icon: 'sun' },
  { id: 'colour', price: 400, icon: 'brush' },
]

export const whatsappLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
