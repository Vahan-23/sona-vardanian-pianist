import type { PhotoId } from './media'

export const site = {
  name: 'Sona Vardanian',
  title: 'Sona Vardanian — Pianist in Abu Dhabi | Luxury Hotel & Event Pianist',
  description:
    'Sona Vardanian is a classically trained pianist for luxury hotels, weddings and private events in Abu Dhabi and across the GCC.',
  url: 'https://vahan-23.github.io/sona-vardanian-pianist/',
  email: 'sona-v@mail.ru',
  phone: '+971545433992',
  phoneDisplay: '+971 54 543 3992',
  whatsapp: 'https://wa.me/971545433992',
  youtube: 'https://www.youtube.com/@Sonata35',
  location: 'Abu Dhabi, UAE',
  availability: 'Available for events across the UAE and GCC',
  tagline:
    'Elegant live piano for luxury hotels, private events & weddings — Abu Dhabi, UAE',
} as const

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#piano', label: 'Piano' },
  { href: '#performances', label: 'Performances' },
  { href: '#experience', label: 'Experience' },
  { href: '#repertoire', label: 'Repertoire' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Book' },
] as const

export const about = {
  lead: 'Sona Vardanian is a classically trained pianist with over 15 years of experience performing at some of the most prestigious hotels in the Middle East and Asia — from The St. Regis and Emirates Palace in Abu Dhabi to Marsa Malaz Kempinski in Doha and The Ritz-Carlton in Dubai.',
  body: 'Educated at Glazunov Music School No. 2 and the K. Dankevich Musical College in Odesa, Ukraine, she blends classical repertoire, jazz standards, lounge, pop and film music into a refined atmosphere tailored to every venue and occasion.',
}

export const stats = [
  { value: 15, suffix: '+', label: 'Years on stage' },
  { value: 13, suffix: '', label: 'Luxury venues' },
  { value: 6, suffix: '', label: 'Countries' },
  { value: 4, suffix: '', label: 'Languages' },
] as const

export const videos = [
  {
    id: '9dMtLE56Pfo',
    title: 'Sona pianist from Ukraine',
    caption: 'Performance I',
  },
  {
    id: '4UlCfCuONjQ',
    title: 'Sona pianist from Ukraine',
    caption: 'Performance II',
  },
] as const

export const engagements = [
  { years: '2026', venue: 'Emirates Palace', place: 'Abu Dhabi, UAE' },
  { years: '2025–2026', venue: 'The St. Regis Abu Dhabi', place: 'UAE' },
  { years: '2024', venue: 'Grand Hyatt Abu Dhabi', place: 'UAE' },
  { years: '2023–2024', venue: 'Le Royal Méridien Abu Dhabi', place: 'UAE' },
  { years: '2021–2023', venue: 'Burjeel Medical City', place: 'Abu Dhabi, UAE' },
  { years: '2019–2020', venue: 'Eastern Mangroves Hotel & Spa by Anantara', place: 'Abu Dhabi, UAE' },
  { years: '2018–2019', venue: 'Marsa Malaz Kempinski, The Pearl', place: 'Doha, Qatar' },
  { years: '2016–2017', venue: 'Radisson Blu Hotel', place: 'Doha, Qatar' },
  { years: '2015–2016', venue: 'InterContinental Bahrain', place: 'Manama, Bahrain' },
  { years: '2015', venue: 'Grand Millennium Amman', place: 'Jordan' },
  { years: '2013–2014', venue: 'The Ritz-Carlton, Dubai (JBR)', place: 'UAE' },
  { years: '2013', venue: 'Ayla Hotel', place: 'Al Ain, UAE' },
  { years: '2010–2011', venue: 'The Venice Hotel', place: 'Shenzhen, China' },
] as const

export const countries = [
  { name: 'Ukraine', detail: 'Odesa' },
  { name: 'Jordan', detail: 'Amman' },
  { name: 'Bahrain', detail: 'Manama' },
  { name: 'Qatar', detail: 'Doha' },
  { name: 'UAE', detail: 'Abu Dhabi' },
  { name: 'China', detail: 'Shenzhen' },
] as const

export const services = [
  {
    title: 'Hotel lobby & lounge',
    text: 'An effortless soundtrack for arrivals, afternoon tea and the evening hour.',
    icon: 'hotel',
  },
  {
    title: 'Fine-dining restaurants',
    text: 'Repertoire paced to the room, present enough to be felt and never in the way.',
    icon: 'dining',
  },
  {
    title: 'Weddings & private events',
    text: 'Ceremony, cocktails and dinner, shaped around the way you want the day to feel.',
    icon: 'wedding',
  },
  {
    title: 'Corporate galas',
    text: 'Polished live piano for receptions, dinners and brand evenings.',
    icon: 'gala',
  },
  {
    title: 'Classical recitals',
    text: 'Solo programmes for cultural evenings and private salons.',
    icon: 'recital',
  },
] as const

export const repertoire = [
  'Classical',
  'Jazz standards',
  'Lounge',
  'Pop covers',
  'Film & musical themes',
  'Oriental/Armenian melodies',
] as const

export const schools = [
  {
    name: 'Glazunov Music School No. 2',
    place: 'Odesa, Ukraine',
    note: 'Graduated with distinction',
  },
  {
    name: 'K. Dankevich Musical College',
    place: 'Odesa, Ukraine',
    note: 'Graduated with recommendation letters',
  },
] as const

export const achievements = [
  { years: '2001', text: 'Festival “Strynochki”, solo piano' },
  { years: '2002', text: 'Winner, master-class competition, Switzerland' },
  { years: '2004', text: 'Festival “Debut”, chamber music nomination as concertmaster, Odesa' },
  { years: '2005', text: 'Festival “Marin” (Association New Music): solo, trio and duets' },
  { years: '2005 & 2008', text: 'Diplomas, concert-festival “Winter Holidays”, Odesa (solo piano & duets)' },
] as const

export const languages = ['English', 'Russian', 'Armenian', 'Ukrainian'] as const

export const eventTypes = [
  'Hotel lobby & lounge',
  'Fine dining',
  'Wedding',
  'Private event',
  'Corporate gala',
  'Classical recital',
  'Other',
] as const

export type GalleryItem = {
  id: PhotoId
  alt: string
  position: string
}

export const gallery: GalleryItem[] = [
  {
    id: 'hero',
    alt: 'Sona Vardanian in a red lace gown standing beside a crystal grand piano in a hotel lobby',
    position: '72% 42%',
  },
  {
    id: 'red-closeup',
    alt: 'Close portrait of Sona Vardanian in a red dress, smiling with her hands on the piano keys',
    position: '50% 18%',
  },
  {
    id: 'red-seated',
    alt: 'Sona Vardanian seated in a red gown beside a crystal grand piano, looking back toward the camera',
    position: '22% 42%',
  },
  {
    id: 'black-bw',
    alt: 'Black-and-white portrait of Sona Vardanian leaning on a grand piano',
    position: '62% 28%',
  },
  {
    id: 'black-gloves',
    alt: 'Portrait of Sona Vardanian in a black dress with red fingerless gloves, hands clasped',
    position: '50% 16%',
  },
  {
    id: 'black-window',
    alt: 'Sona Vardanian in a black dress standing beside a tall window',
    position: '50% 12%',
  },
  {
    id: 'black-flower',
    alt: 'Sona Vardanian in a black dress with a red flower in her hair, smiling over an open grand piano',
    position: '55% 22%',
  },
]
