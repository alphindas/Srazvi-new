import box from './assets/box.jpg'
import pouch from './assets/pouch.jpg'
import beet from './assets/beet.jpg'
import turmeric from './assets/turmeric.jpg'
import orange from './assets/orange.jpg'

// Fill these in with the client's real details. Blank values are hidden.
export const CONTACT = { email: 'connect@srazvi.com', phone: '', whatsapp: '', address: '', fssai: '', instagram: '', facebook: '' }
export const ROUTES = [['/', 'Home'], ['/about', 'About Us'], ['/shop', 'Shop'], ['/gifting', 'Gifting'], ['/contact', 'Contact Us']]
export const CATEGORIES = ['Healthy Ladoos', 'Karapodulu', 'Traditional Snacks', 'Millet Snacks', 'Healthy Sweets', 'Dry Fruits & Nuts']
// SAMPLE products: confirm names, weights, prices, ingredients and nutrition with the client.
const P = (name, cat, img, tag) => ({ name, cat, img, tag, price: null, weight: '', ingredients: '', nutrition: '' })
export const PRODUCTS = [
  P('Dry fruit ladoo', 'Healthy Ladoos', null, 'best'),
  P('Karapodi', 'Karapodulu', orange, 'best'),
  P('Turmeric crunch bites', 'Traditional Snacks', turmeric, 'best'),
  P('Millet mixture', 'Millet Snacks', null, 'new'),
  P('Beetroot crisps', 'Healthy Sweets', beet, 'new'),
  P('Fruit and nut pouch', 'Dry Fruits & Nuts', pouch, 'new'),
]
export const WHY = [
  ['Natural ingredients', 'Carefully selected, wholesome ingredients.'],
  ['Premium quality', 'Quality-focused preparation and sourcing.'],
  ['Traditional recipes', 'Authentic flavours inspired by traditional recipes.'],
  ['Premium packaging', 'Designed to preserve freshness and presentation.'],
]
export const GIFTS = ['Premium gift boxes', 'Festive gifting', 'Corporate gifting', 'Wedding and return gifts', 'Birthday gifting', 'Customised hampers', 'Personalised packaging', 'Bulk orders']
export const FAQS = [
  ['How do I order?', 'Add items to your cart and send the order to us. We reply with price, delivery and payment details.'],
  ['Can you customise gift hampers?', 'Yes. Tell us the occasion, quantity and date in the form.'],
  ['Do you take bulk and distributorship enquiries?', 'Yes. Choose the matching enquiry type in the form.'],
]
export const GIFT_IMG = box
export const SAMPLE = true
