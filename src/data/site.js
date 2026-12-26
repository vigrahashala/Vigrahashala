// Single source of truth for VigrahaShala business details.
// Change a phone number, email, or feature flag here and every page picks it up.

export const site = {
  name: 'VigrahaShala',
  legalName: 'Vigrahashala Private Limited',
  url: 'https://www.vigrahashala.com',
  tagline: 'Where Tradition Takes Form',
  motto: 'Sculpting Tradition. Engineering the Future.',
  description:
    'VigrahaShala is a Hyderabad sculpture design and advanced manufacturing studio. Devotional idols, temple sculpture, monuments, murals, collectibles and film props — made with digital sculpting, industrial 3D printing, FRP fabrication and bronze casting.',
  phones: [
    { label: '+91 63042 76311', tel: '+916304276311' },
  ],
  whatsapp: '916304276311',
  emails: ['sales@vigrahashala.com', 'vigrahashala@gmail.com'],
  address: {
    street: 'Opp. Govt School, Manikonda Post-Office Road, Manikonda',
    city: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500089',
    country: 'IN',
    lines: ['Opp. Govt School, Manikonda Post-Office Road', 'Manikonda, Hyderabad', 'Telangana 500089'],
    mapUrl: 'https://maps.google.com/?q=Manikonda+Post+Office+Road+Manikonda+Hyderabad+500089',
  },
  instagram: 'https://www.instagram.com/vigrahashala_services',
};

// Products catalogue & enquiry bag: /products, /products/:category, /product/:slug, /enquiry & sitemap entries.
// The items in products.js are still SAMPLES. Replace them before going live, or set this to false to hide them.
export const showProducts = true;
// Keep the sample products out of Google (noindex, and not in sitemap.xml). Set to true once they are real.
export const indexProducts = false;

// Main menu, in order.
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  ...(showProducts ? [{ href: '/products', label: 'Products' }] : []),
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact us' },
];

export const capabilities = [
  { id: 'design', title: '3D Sculpting & Design', short: 'Digital sculpts in ZBrush and Maya, built to proportion before anything is made.' },
  { id: 'scanning', title: '3D Scanning & Reconstruction', short: 'Capture an existing idol, face or artefact and rebuild it digitally.' },
  { id: 'printing', title: 'Large-Format & Resin 3D Printing', short: 'A multi-printer farm for life-size FDM parts and fine resin detail.' },
  { id: 'cnc', title: 'CNC Foam & Thermocol Fabrication', short: 'Fast, light, oversized forms for events, sets and moulds.' },
  { id: 'frp', title: 'FRP, POP & Composite Sculpture', short: 'Durable fibreglass and composite statues for indoors and outdoors.' },
  { id: 'bronze', title: 'Bronze & Brass Casting', short: 'Lost-wax casting for idols, busts and collectible bronzes.' },
  { id: 'moulds', title: 'Silicone Moulds & Reproduction', short: 'Repeatable castings for temples, retailers and editions.' },
  { id: 'murals', title: 'Murals, Reliefs & Architectural Elements', short: 'Relief panels, temple elements, brackets and façades.' },
  { id: 'collectibles', title: 'Miniatures, Collectibles & Film Props', short: 'Trophies, figures, scale models and props for film and events.' },
  { id: 'finishing', title: 'Painting, Patina & Finishing', short: 'Gold leaf, metallic patinas and detail painting.' },
];

export const team = [
  { name: 'Kesava Rao Goli', role: 'Founder & Director', photo: '/images/founder-kesava.webp' },
  { name: 'Renuka Sela', role: 'Co-founder & Director' },
  { name: 'Saikumar Yadav', role: 'Production Coordinator' },
];

export const audiences = [
  'Temples & religious trusts',
  'Government & public institutions',
  'Architects & interior designers',
  'Film, OTT & event productions',
  'Corporate & sports awards',
  'Museums & heritage projects',
  'Artists & collectors',
  'Retailers & brands',
];

export const clients = [
  { name: 'Ravindrachari', what: 'Sculptor · temple and monument work' },
  { name: 'Burra Prasad', what: 'Sculptor · statues and busts' },
  { name: 'Sampath Reddy', what: 'Statues and monuments' },
  { name: 'Ramana Reddy', what: 'Statues and monuments' },
  { name: 'Gangadhar Acharya', what: 'Statues and monuments' },
  { name: 'Satyanarayana Pendota', what: 'Sculptor · statues and monuments' },
  { name: 'Hombale Films', what: 'Film props and trophies' },
  { name: 'Mythri Movie Makers', what: 'Film props' },
  { name: 'Nizam Studios', what: 'Film work' },
];

export const batches = [
  { n: '1,000', name: 'Vyasa Maharshi' },
  { n: '300', name: 'Ravanasura' },
  { n: '200', name: 'Dr. B. R. Ambedkar' },
  { n: '100+', name: 'Yogi Vemana' },
  { n: '100', name: 'Potti Sriramulu' },
  { n: '50', name: 'OG' },
  { n: '30+', name: 'Telangana Talli' },
];

export const monuments = [
  { img: '/images/monuments/shivaji-wide.jpg', name: 'Chhatrapati Shivaji', place: '12 ft on horse · road junction', alt: 'Bronze statue of Chhatrapati Shivaji on horseback with a raised sword, on a granite pedestal at a road junction', w: 1600, h: 960 },
  { img: '/images/monuments/rajiv.jpg', name: 'Rajiv Gandhi', place: '9 ft · road circle', alt: 'Bronze statue of Rajiv Gandhi waving, on a round granite pedestal in a road circle', w: 1200, h: 1490 },
  { img: '/images/monuments/buddha.jpg', name: 'Standing Buddha', place: '16 ft · in a lake', alt: 'Bronze standing Buddha on a lotus base in the middle of a lake', w: 1200, h: 1490 },
  { img: '/images/monuments/ekalavya.jpg', name: 'Ekalavya', place: '10 ft · road junction', alt: 'Bronze statue of Ekalavya drawing his bow at a road junction', w: 1200, h: 1490 },
  { img: '/images/monuments/nehru.jpg', name: 'Jawaharlal Nehru', place: '9 ft · public park', alt: 'Bronze statue of Jawaharlal Nehru with a raised hand, in a park', w: 1200, h: 1490 },
  { img: '/images/monuments/dhyanchand.jpg', name: 'Dhyan Chand', place: 'Life size · sports park', alt: 'Bronze statue of hockey player Dhyan Chand on a granite base with flowers', w: 1200, h: 1490 },
  { img: '/images/monuments/madhusudan.jpg', name: 'Madhusudan Reddy', place: 'Road junction', alt: 'Bronze statue of a leader with joined hands, at a road junction', w: 1200, h: 1490 },
  { img: '/images/monuments/thoranam.jpg', name: 'Kakatiya Thoranam', place: '12 ft · park, with the national flag', alt: 'Carved Kakatiya Thoranam arch with four pillars in a park, with the Indian flag behind it', w: 1200, h: 1490 },
  { img: '/images/monuments/ayyappa.jpg', name: 'Lord Ayyappa', place: '16 ft · temple courtyard', alt: 'Gold seated Ayyappa on a carved granite pedestal in a Kerala-style temple courtyard', w: 1200, h: 1490 },
  { img: '/images/monuments/ambedkar.jpg', name: 'Dr. B. R. Ambedkar', place: '8 ft · road circle', alt: 'Bronze statue of Dr. B. R. Ambedkar pointing forward, holding a book, at a road circle', w: 1200, h: 1490 },
  { img: '/images/monuments/alluri.jpg', name: 'Alluri Sitarama Raju', place: 'Public park', alt: 'Bronze statue of Alluri Sitarama Raju raising an arrow and holding a bow, in a park below green hills', w: 1200, h: 1490 },
];
