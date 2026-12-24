// All business details and site content live in this one file.
// Change a value here and the whole site updates.

export const asset = (file) => `${import.meta.env.BASE_URL}${file}`

export const business = {
  name: 'Maitri Girls PG',
  nameHindi: 'मैत्री गर्ल्स पीजी',
  owner: 'Priya Singh',
  locality: 'Krishna Nagar, Lucknow',
  // WhatsApp goes to the first number only.
  phone1: {
    label: '+91 91985 83095',
    tel: '+919198583095',
    wa: '919198583095',
    note: 'Calls & WhatsApp',
  },
  phone2: {
    label: '+91 83183 66857',
    tel: '+918318366857',
    note: 'Calls',
  },
  address:
    'L-D 85, 86, Sector D, LDA Colony, near Krishna Nagar Metro Station, Lucknow, Uttar Pradesh 226012',
  addressLines: [
    'L-D 85, 86, Sector D, LDA Colony',
    'Near Krishna Nagar Metro Station',
    'Lucknow, Uttar Pradesh 226012',
  ],
  plusCode: 'QVRV+FX Lucknow, Uttar Pradesh',
  mapsLink: 'https://maps.app.goo.gl/5RaPKrb2BbZ4j3Ms5?g_st=ac',
  mapEmbed: 'https://www.google.com/maps?q=26.7912468,80.894976&hl=en&z=16&output=embed',
  rating: 4.9,
  reviewCount: 60,
  beds: 20,
  years: 3,
  gateOpen: '7:00 AM',
  gateClose: '8:30 PM',
  // Paste the YouTube video ID here (the part after "v=" or "youtu.be/")
  // and the video tour section will play that video. Example: "dQw4w9WgXcQ"
  // When this is empty, the site plays the local file below instead.
  youtubeVideoId: '',
  // Local video tour file kept in /public. Leave empty to hide the video.
  videoFile: 'video-tour.mp4',
  videoLength: '26 sec',
}

export const defaultWhatsAppText =
  'Hi Maitri Girls PG, I want to know more about a room at your PG.'

export const whatsappLink = (text = defaultWhatsAppText) =>
  `https://wa.me/${business.phone1.wa}?text=${encodeURIComponent(text)}`

export const telLink = (phone) => `tel:${phone.tel}`

export const nearbyPlaces = ['Krishna Nagar Metro', 'CMS school', 'Nearby markets']

export const stats = [
  { value: `${business.rating}★`, label: `Rated on Google by ${business.reviewCount} reviewers` },
  { value: `${business.beds}`, label: 'Beds across all room types' },
  { value: `${business.years} yrs`, label: 'Of serving girls in Lucknow' },
  { value: '₹0', label: 'Security deposit' },
]

export const rooms = [
  {
    id: 'double',
    name: 'Double sharing',
    people: '2 girls per room',
    price: '₹8,000',
    tag: 'Most popular',
    featured: true,
    perks: [
      'AC room with 2 beds',
      'Cupboard and study space for each resident',
      '3 home-cooked veg meals included',
      'Wi-Fi included',
    ],
  },
  {
    id: 'triple',
    name: 'Triple sharing',
    people: '3 girls per room',
    price: '₹7,000',
    tag: '',
    featured: false,
    perks: [
      'AC room with 3 beds',
      'Cupboard and study space for each resident',
      '3 home-cooked veg meals included',
      'Wi-Fi included',
    ],
  },
  {
    id: 'four',
    name: 'Four sharing',
    people: '4 girls per room',
    price: '₹7,000',
    tag: 'Best value',
    featured: false,
    perks: [
      'AC room with 4 beds',
      'Cupboard and study space for each resident',
      '3 home-cooked veg meals included',
      'Wi-Fi included',
    ],
  },
]

export const roomInclusions = [
  'Furnished room with bed and storage',
  '3 home-cooked vegetarian meals a day',
  'Wi-Fi',
  '24/7 RO water',
  'Power backup at all times',
  'Room cleaning',
  '24/7 security and CCTV',
  'Hot water geyser in the washroom',
]

export const facilities = [
  {
    icon: 'wifi',
    title: 'Wi-Fi',
    text: 'Internet included in the rent for every resident.',
  },
  {
    icon: 'ac',
    title: 'AC rooms',
    text: 'Cool, comfortable rooms in every sharing type.',
  },
  {
    icon: 'fridge',
    title: 'Fridge',
    text: 'A shared fridge for residents to use.',
  },
  {
    icon: 'bed',
    title: 'Furnished rooms',
    text: 'Beds, cupboards and space to study.',
  },
  {
    icon: 'utensils',
    title: '3 meals a day',
    text: 'Home-cooked pure veg breakfast, lunch and dinner.',
  },
  {
    icon: 'droplet',
    title: '24/7 RO water',
    text: 'Clean drinking water at any time.',
  },
  {
    icon: 'flame',
    title: 'Hot water geyser',
    text: 'Geyser in the washrooms for hot water.',
  },
  {
    icon: 'camera',
    title: 'CCTV',
    text: 'Cameras cover the entry and common passages.',
  },
  {
    icon: 'shield',
    title: '24/7 security',
    text: 'Round-the-clock security and a strict visitors rule.',
  },
  {
    icon: 'zap',
    title: 'Power backup',
    text: 'Power backup at all times, so lights and fans stay on.',
  },
  {
    icon: 'parking',
    title: 'Scooty parking',
    text: 'Safe parking for residents’ scooties.',
  },
  {
    icon: 'sparkles',
    title: 'Room cleaning',
    text: 'Rooms are cleaned daily, with a weekly deep clean.',
  },
  {
    icon: 'pot',
    title: 'Separate kitchen',
    text: 'Residents can cook their own food in the shared kitchen.',
  },
  {
    icon: 'heart',
    title: 'Safe for girls',
    text: 'A friendly, healthy and homely place for girls.',
  },
]

export const mealTimings = [
  { meal: 'Breakfast', time: '7:30 AM' },
  { meal: 'Lunch', time: '1:30 PM' },
  { meal: 'Dinner', time: '8:30 PM' },
]

export const rules = [
  {
    icon: 'clock',
    title: `Entry by ${business.gateClose}`,
    text: `The gate opens at ${business.gateOpen}. ${business.gateClose} is a hard curfew for every resident.`,
  },
  {
    icon: 'user',
    title: 'Parents inside rooms',
    text: 'Parents are not allowed inside the rooms. They can wait in the visiting area.',
  },
  {
    icon: 'user',
    title: 'No male or friend visitors',
    text: 'Friends and male visitors are strictly not allowed inside the premises, for anyone.',
  },
  {
    icon: 'lock',
    title: 'Pure veg premises',
    text: 'Only vegetarian food is allowed inside. Residents may eat non-veg food outside.',
  },
  {
    icon: 'shield',
    title: 'No smoking or alcohol',
    text: 'Smoking and alcohol are strictly not allowed inside the PG.',
  },
  {
    icon: 'pot',
    title: 'Own cooking is allowed',
    text: 'A separate kitchen is provided so residents can cook their own food.',
  },
  {
    icon: 'check',
    title: 'Documents to join',
    text: 'Bring an Aadhaar card, a photo, your phone number and your parent’s phone number.',
  },
  {
    icon: 'clock',
    title: '1 month notice',
    text: 'Tell the owner one month before you plan to leave. No security deposit, no lock-in.',
  },
]

export const reviews = [
  {
    name: 'Mahima',
    meta: 'Google review · 1 month ago',
    text: 'This is the best PG for girls in Ashiyana location. I have great experience of staying there. This PG has very homely environment. They provide you every mandatory service like Wi-Fi, AC, fridge, CCTV security, scooty parking, 3 time meal.',
    reply: 'Thanku so much Mahima for your best wishes and your positive feedback 🤗❤️',
  },
  {
    name: 'Parchhai Mishra',
    meta: 'Google review · 4 months ago',
    text: 'Had a really good experience staying at this PG. The food is tasty, fresh, and feels quite homely, with a good variety in the meals. The rooms and common areas are clean and well maintained. The bhaiya bhabhi are friendly, cooperative, and always ready to help whenever needed. Overall, the atmosphere is comfortable, peaceful, and safe. Definitely a good option for students and working professionals. Highly recommended.',
    reply: 'Thanku so much for your positive feedback Prachi Mishra 🤗',
  },
  {
    name: 'Stuti Shukla188',
    meta: 'Google review · 4 months ago',
    text: 'Best place for girls looking for a comfortable and safe stay. The management is friendly, the rooms are well maintained and the overall atmosphere is positive and welcoming. Really satisfied with my experience!',
    reply: 'Thanku so much Stuti for your positive feedback 🤗💯',
  },
]

export const reviewHighlights = [
  'Kind owner',
  'Girls-only PG',
  'Safety for girls',
  'Hygiene',
  'Clean rooms',
  'Quality food',
  'CCTV',
  'Furnished rooms',
]

export const faqs = [
  {
    q: 'What is the rent at Maitri Girls PG?',
    a: 'Double sharing is ₹8,000 per month. Triple sharing and four sharing are ₹7,000 per month. The rent includes your room, 3 home-cooked vegetarian meals a day and Wi-Fi. Electricity is billed separately.',
  },
  {
    q: 'Is there a security deposit?',
    a: 'No. There is no security deposit and no lock-in period at Maitri Girls PG.',
  },
  {
    q: 'What are the gate timings?',
    a: `The gate opens at ${business.gateOpen} and closes at ${business.gateClose}. ${business.gateClose} is the hard curfew for all residents.`,
  },
  {
    q: 'How do I book a bed?',
    a: 'Call or WhatsApp +91 91985 83095. You can visit any time for admission. Bring an Aadhaar card, a photo, your phone number and your parent’s phone number.',
  },
  {
    q: 'Is non-vegetarian food allowed?',
    a: 'No. Maitri Girls PG is a pure vegetarian premises. Residents may eat non-veg food outside. There is also a separate kitchen where residents can cook their own food.',
  },
  {
    q: 'Who can stay at Maitri Girls PG?',
    a: 'Maitri Girls PG is only for girls — college students and working women.',
  },
]

// Any image you drop in the project's /photos folder is picked up automatically.
// The file name becomes the caption: "01-double-sharing-room.jpg" -> "Double sharing room".
const photoModules = import.meta.glob(
  ['/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', '/photos/*.{JPG,JPEG,PNG,WEBP}'],
  { eager: true, query: '?url', import: 'default' },
)

export const photos = Object.entries(photoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => {
    const file = path.split('/').pop().replace(/\.[^.]+$/, '')
    const caption = file
      .replace(/^\d+[-_ ]*/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/\bAc\b/g, 'AC')
    return { url, caption, alt: `Maitri Girls PG – ${caption}` }
  })
