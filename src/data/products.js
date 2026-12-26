// Sample product catalogue carried over verbatim from the live Astro codebase.
// Replace with real names, photos, sizes and prices before flipping showProducts = true in site.js.

export const categories = [
  { slug: 'deities', name: 'Deities & Idols', blurb: 'Ganesha, Kartikeya, Shiva and family deities, sculpted to proportion.', image: '/images/gold-kartikeya-statue.jpg' },
  { slug: 'limited-editions', name: 'Limited Editions', blurb: 'Signature bronzes by Kesava Rao Goli, made in small numbered runs.', image: '/images/bronze-nandi-shiva-parvati.jpg' },
  { slug: 'busts', name: 'Busts & Portraits', blurb: 'Leaders, founders, gurus and family portraits in bronze, resin or FRP.', image: '/images/gold-sage-bust.jpg' },
  { slug: 'temple-miniatures', name: 'Temple Miniatures', blurb: 'Scale models of temples and gopurams, lit or unlit.', image: '/images/temple-model-day.jpg' },
  { slug: 'collectibles', name: 'Collectibles & Film', blurb: 'Figures, trophies and props for fans, films and events.', image: '/images/kantara-trophy-statue.jpg' },
  { slug: 'murals', name: 'Murals & Reliefs', blurb: 'Wall murals, relief panels and carved architectural pieces.', image: '/images/wood-carving-bracket.jpg' },
];

const finishesStd = ['Gold', 'Antique bronze', 'Copper', 'White marble look', 'Hand-painted'];
const sizesIdol = ['6 inch', '12 inch', '18 inch', '24 inch', 'Custom size'];

export const products = [
  { slug: 'shiva-parvathi-on-nandi-bronze', name: 'Shiva–Parvathi on Nandi', category: 'limited-editions', badge: 'Limited Edition', images: ['/images/bronze-nandi-shiva-parvati.jpg'], sizes: ['Tabletop'], finishes: ['Verdigris & gold patina'], materials: 'Lost-wax cast bronze, hand-applied patina', description: 'A signature work by Kesava Rao Goli — Shiva and Parvathi riding Nandi, told in a contemporary sculptural language of flowing forms and simplified ornament.' },
  { slug: 'dancing-ganesha', name: 'Dancing Ganesha', category: 'deities', badge: 'Bestseller', images: ['/images/ganesha-statue.jpg'], sizes: sizesIdol, finishes: finishesStd, materials: 'Resin, FRP or bronze', description: 'Ganesha in a joyful dancing pose, sculpted to traditional proportion and finished by hand.' },
  { slug: 'kartikeya', name: 'Lord Kartikeya', category: 'deities', images: ['/images/gold-kartikeya-statue.jpg'], sizes: sizesIdol, finishes: finishesStd, materials: 'Resin, FRP or bronze', description: 'Kartikeya with vel and peacock, finished in a rich gold.' },
  { slug: 'adi-shankaracharya', name: 'Adi Shankaracharya', category: 'deities', images: ['/images/adi-shankaracharya-3d-print.jpg'], sizes: sizesIdol, finishes: finishesStd, materials: 'Resin or FRP', description: 'Seated Adi Shankaracharya, digitally sculpted and printed, then finished by hand.' },
  { slug: 'gilded-sage-bust', name: 'Gilded Sage Bust', category: 'busts', images: ['/images/gold-sage-bust.jpg'], sizes: ['12 inch', '18 inch', 'Life-size', 'Custom size'], finishes: ['Gold', 'Antique bronze', 'Hand-painted'], materials: 'Resin, FRP or bronze', description: 'A serene sage bust with fine detail in the beard and features, gilded by hand.' },
  { slug: 'memorial-bust', name: 'Leader Memorial Bust', category: 'busts', badge: 'Made to order', images: ['/images/ysr-bust.jpg'], sizes: ['18 inch', 'Life-size', 'Larger than life'], finishes: ['Gold', 'Bronze', 'Hand-painted'], materials: 'FRP or bronze', description: 'True-likeness busts of leaders, founders and dignitaries, sculpted from photographs.' },
  { slug: 'sri-venkateswara-temple-model', name: 'Sri Venkateswara Temple Model', category: 'temple-miniatures', badge: 'Made to order', images: ['/images/temple-model-day.jpg', '/images/temple-model-night-1.jpg', '/images/temple-model-night-2.jpg'], sizes: ['Tabletop', 'Display (1–2 m)', 'Custom size'], finishes: ['Painted', 'Painted with lighting'], materials: '3D printed and hand-painted, with optional LED lighting', description: 'A detailed scale model of the temple complex with gopurams, mandapams and surrounding hills, available with integrated lighting.' },
  { slug: 'kantara-legend-trophy', name: 'Kantara — A Legend Trophy', category: 'collectibles', images: ['/images/kantara-trophy-statue.jpg', '/images/kantara-trophy-nameplate.jpg'], sizes: ['Standard'], finishes: ['Gold & painted'], materials: 'Resin, hand-painted', description: 'A premiere trophy created for the film, sculpted and finished to studio-prop standard.' },
  { slug: 'field-hockey-legend', name: 'Field Hockey Legend', category: 'collectibles', images: ['/images/hockey-player-statue.jpg'], sizes: ['12 inch', '24 inch', 'Life-size'], finishes: ['Gold', 'Bronze'], materials: 'Resin, FRP or bronze', description: 'A dynamic sports statue — ideal for awards, academies and halls of fame.' },
  { slug: 'fantasy-warrior', name: 'Fantasy Warrior Figure', category: 'collectibles', badge: 'New', images: ['/images/scifi-warrior-figure.jpg'], sizes: ['12 inch', '18 inch'], finishes: ['Hand-painted'], materials: 'High-resolution resin, hand-painted', description: 'A collectible figure with armour detail printed in high-resolution resin and painted by hand.' },
  { slug: 'ornate-temple-bracket', name: 'Ornate Temple Bracket', category: 'murals', images: ['/images/wood-carving-bracket.jpg'], sizes: ['Custom size'], finishes: ['Natural wood', 'Gold', 'Painted'], materials: 'Carved wood or cast FRP', description: 'A traditional temple bracket with yali and floral carving, for temples, homes and interiors.' },
];

export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug);
export const productBySlug = (slug) => products.find((p) => p.slug === slug);
export const formatPrice = (n) => (n == null ? 'Price on request' : '₹' + n.toLocaleString('en-IN'));
