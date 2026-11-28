import { img } from './images'

// ---------- Brand ----------
export const logo = img('ripples-logo.jpeg')

export const brand = {
  name: 'Ripples',
  fullName: 'Ripples Eatery',
  tagline: 'Healthy Deliciousness',
  phones: ['0550300407', '0550425557'],
  whatsapp: '233550425557', // 0550425557 in international format (no + or leading 0)
  address: 'Kofi Annan Street, Airport Residential',
}

// ---------- Navigation ----------
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Order', to: '/order' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Visit Us', to: '/visit' },
]

// ---------- Menu ----------
export const menuCategories = [
  'All',
  'Rice & Noodles',
  'Local Favourites',
  'Pasta',
  'Sides',
  'Drinks',
]

// price: null shows "Ask for price". To show a fixed price, use e.g. price: 45
export const menuItems = [
  // Rice & Noodles
  { id: 1, name: 'Assorted/Regular Fried Rice', desc: 'With Chicken, Fish or Gizzard', category: 'Rice & Noodles', emoji: '🍛', price: null, image: img('assorted fried rice.jpg') },
  { id: 2, name: 'Assorted/Regular Jollof', desc: 'With Chicken, Fish or Gizzard', category: 'Rice & Noodles', emoji: '🍚', price: null, image: img('Jollof rice.jpg') },
  { id: 3, name: 'Plain Rice and Beef Sauce', desc: '', category: 'Rice & Noodles', emoji: '🍚', price: null, image: img('rice and beef sauce.jpg') },
  { id: 4, name: 'Assorted/Regular Indomie', desc: '', category: 'Rice & Noodles', emoji: '🍜', price: null, image: img('Indomie.jpg') },
  { id: 5, name: 'Plain Rice with Tomato Stew', desc: '', category: 'Rice & Noodles', emoji: '🍅', price: null, image: img('rice with stew.jpg') },
  { id: 6, name: 'Plain Rice with Kontomire', desc: '', category: 'Rice & Noodles', emoji: '🥬', price: null, image: img('Nkotomire Stew With Boiled Rice.jpg') },
  { id: 7, name: 'Plain Rice with Egg Stew', desc: '', category: 'Rice & Noodles', emoji: '🥚', price: null, image: img('rice and egg stew.jpg') },
  { id: 8, name: 'Plain Rice with Beans Stew', desc: '', category: 'Rice & Noodles', emoji: '🫘', price: null, image: img('plain rice with beans stew.jpg') },

  // Local Favourites
  { id: 9, name: 'Waakye / Gari / Spaghetti', desc: '', category: 'Local Favourites', emoji: '🍲', price: null, image: img('Waakye.jpg') },
  { id: 10, name: 'Beans with Plantain (Gob3)', desc: 'Or Beans Stew', category: 'Local Favourites', emoji: '🍌', price: null, image: img('Beans with plantain.jpg') },
  { id: 11, name: 'Kenkey with Fish and Pepper', desc: '', category: 'Local Favourites', emoji: '🐟', price: null, image: img('Kenkey and fish.jpg') },
  { id: 12, name: 'Kenkey with Beans Stew', desc: '', category: 'Local Favourites', emoji: '🫘', price: null, image: img('Plantain and Bean Stew.jpg') },
  { id: 13, name: 'Yam with Kontomire', desc: '', category: 'Local Favourites', emoji: '🍠', price: null, image: img('Boiled yam with kontomire stew.jpg') },
  { id: 14, name: 'Yam with Egg Stew', desc: '', category: 'Local Favourites', emoji: '🍳', price: null, image: img('Boiled Yam and Egg Sauce.jpg') },

  // Pasta
  { id: 15, name: 'Spaghetti Bolognese', desc: '', category: 'Pasta', emoji: '🍝', price: null, image: img('Spaghetti Bollognse.jpg') },
  { id: 16, name: 'Assorted/Regular Spaghetti', desc: '', category: 'Pasta', emoji: '🍝', price: null, image: img('Spaghetti.jpg') },

  // Sides
  { id: 17, name: 'Spicy Kelewele', desc: 'With groundnut', category: 'Sides', emoji: '🌶️', price: null, image: img('kelewele.jpg') },
  { id: 18, name: 'Egg with Pepper (Kosua ne Moko)', desc: '', category: 'Sides', emoji: '🥚', price: null, image: img('Kosua Ne Meko.jpg') },
  { id: 19, name: 'Ripples GreenDrip Chicken', desc: '', category: 'Sides', emoji: '🍗', price: null, image: img('chicken.jpg') },

  // Drinks
  { id: 20, name: 'Fanta', desc: '', category: 'Drinks', emoji: '🥤', price: null, image: img('fanta.jpg') },
  { id: 21, name: 'Fanta Lemon', desc: '', category: 'Drinks', emoji: '🥤', price: null, image: img('fanta lemon.jpg') },
  { id: 22, name: 'Fanta Cocktail', desc: '', category: 'Drinks', emoji: '🥤', price: null, image: img('fanta cocktail.jpg') },
  { id: 23, name: 'Sprite', desc: '', category: 'Drinks', emoji: '🥤', price: null, image: img('sprite.jpg') },
  { id: 24, name: 'Ceres Juice', desc: '', category: 'Drinks', emoji: '🧃', price: null, image: img('ceres.jpg') },
  { id: 25, name: "Welch's Grape Juice", desc: '', category: 'Drinks', emoji: '🍇', price: null, image: img('Welchs.png') },
  { id: 26, name: 'Pineapple Drink', desc: '', category: 'Drinks', emoji: '🍍', price: null, image: img('pineapple drink.jpeg') },
  { id: 27, name: 'Anguamo', desc: '', category: 'Drinks', emoji: '🍹', price: null, image: img('anguamo.jpg') },
  { id: 28, name: 'Verna Water', desc: '', category: 'Drinks', emoji: '💧', price: null, image: img('verna.png') },
  { id: 29, name: 'Belaqua Water', desc: '', category: 'Drinks', emoji: '💧', price: null, image: img('belaqua.png') },
  { id: 30, name: 'Perla Water', desc: '', category: 'Drinks', emoji: '💧', price: null, image: img('perla.png') },
]

// Dishes shown in the home page menu preview (by id)
export const featuredMenuIds = [2, 1, 9, 15, 17, 19]

// ---------- Delivery platforms ----------
export const platforms = [
  {
    name: 'Bolt Food',
    logo: img('bolt.png'),
    url: 'https://new-food.bolt.eu/en/137-accra/restaurant/184126',
    blurb: 'Delivery to your door',
  },
  {
    name: 'Hubtel',
    logo: img('hubtel.jpg'),
    url: 'https://qc.hbtl.co/D-t1XQuPl',
    blurb: 'Order and pay in the app',
  },
  {
    name: 'Chowdeck',
    logo: img('Chowdeck.jpeg'),
    url: 'https://store.chowdeck.com/dzorwulu/restaurants/rippleas-eateryayawaso7prpdf',
    blurb: 'Fast, fresh delivery',
  },
]

// ---------- Opening hours ----------
export const hours = {
  openDays: [1, 2, 3, 4, 5], // 1 = Monday ... 5 = Friday
  openHour: 8, // 8 AM
  closeHour: 22, // 10 PM
  rows: [
    { day: 'Monday – Friday', time: '8:00 AM – 10:00 PM' },
    { day: 'Saturday & Sunday', time: 'Closed' }, // change if you open on weekends
  ],
}

// ---------- Gallery ----------
export const galleryImages = [
  { src: img('ripples-pic.jpeg'), alt: 'Ripples Eatery' },
  { src: img('Waakye.jpg'), alt: 'Waakye' },
  { src: img('chickennn.jpg'), alt: 'Grilled chicken' },
  { src: img('Spaghetti Bollognse.jpg'), alt: 'Spaghetti Bolognese' },
  { src: img('fire-service-pic.jpeg'), alt: 'Fire Service Training' },
  { src: img('jollof.jpg'), alt: 'Jollof with chicken' },
  { src: img('Fried Rice with ingredient drop.jpg'), alt: 'Fried rice' },
  { src: img('egg and pepper.jpg'), alt: 'Egg with pepper' },
  { src: img('beef sauce.jpg'), alt: 'Beef sauce' },
  { src: img('rice and pepper.jpg'), alt: 'Rice and pepper' },
  { src: img('ceres bottle.jpg'), alt: 'Ceres juice' },
  { src: img('fried rice.jpg'), alt: 'Fried rice' },
  { src: img('kelewele.jpg'), alt: 'Kelewele' },
  { src: img('Jollof rice.jpg'), alt: 'Jollof rice' },
  { src: img('training.jpeg'), alt: 'Training' },
  { src: img('training2.jpeg'), alt: 'Training 2' },

].filter((g) => g.src) // skips any photo whose filename doesn't match

// ---------- Social media ----------
export const socials = [
  { name: 'Facebook', url: 'https://www.facebook.com/share/1D5XEkb5ZH/?mibextid=wwXIfr' },
  { name: 'Instagram', url: 'https://www.instagram.com/ripples_eatery' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@rippleseatery' },
]

export const tiktokUrl = socials.find((s) => s.name === 'TikTok').url

// ---------- Gallery videos ----------
// src: the file you save in public/videos/
// url: the link to that exact TikTok video (leave '' to open your TikTok profile)
export const videos = [
  { id: 1, title: 'Open Hours', src: '/videos/open-hours.mp4', url: '' },
  { id: 2, title: 'Tour Visit', src: '/videos/tour-visit.mp4', url: '' },
  { id: 3, title: 'GreenDrip Chicken', src: '/videos/greendrip-chicken.mp4', url: '' },
{ id: 4, title: 'Plain rice vs Kenkey', src: '/videos/yummy.mp4', url: '' },
{ id: 5, title: 'Ripples Night View', src: '/videos/ripples-night-time.mp4', url: '' },
{ id: 6, title: 'Beans and Kelewele', src: '/videos/beans-kelewele.mp4', url: '' },

].map((v) => ({ ...v, url: v.url || tiktokUrl }))