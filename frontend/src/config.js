// Edit your real business details here. Everything on the site reads from this file.
export const CONFIG = {
  brand: 'Digital Solutions Studio',
  email: 'hello@example.com',
  whatsapp: '919999999999', // country code + number, no + or spaces
  reply: 'within 1 business day',
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '', // optional: Formspree/Web3Forms URL
};
export const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
