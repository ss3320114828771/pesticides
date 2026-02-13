export const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Info', path: '/info' },
  { name: 'Products', path: '/products' },
  { name: 'Cart', path: '/cart' },
  { name: 'Admin', path: '/admin' },
  { name: 'Dashboard', path: '/dashboard' },
] as const

export const PRODUCT_CATEGORIES = [
  'All',
  'Insecticides',
  'Fungicides',
  'Herbicides',
  'Organic',
  'Professional',
] as const

export const SOCIAL_MEDIA = [
  { name: 'Facebook', icon: 'F' },
  { name: 'Twitter', icon: 'T' },
  { name: 'Instagram', icon: 'I' },
  { name: 'LinkedIn', icon: 'L' },
] as const

export const STATS = [
  { number: '25+', label: 'Years Experience' },
  { number: '1000+', label: 'Happy Clients' },
  { number: '50+', label: 'Products' },
] as const

export const FEATURED_BRANDS = ['Bayer', 'Syngenta', 'FMC', 'Corteva'] as const