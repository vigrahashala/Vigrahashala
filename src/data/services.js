// The five services: used by the main Services page, the detail pages, the footer and the menu.
// Edit a card here and it changes on both the Services page and its detail page.

export const services = [
  {
    id: 'sculptures',
    href: '/custom',
    label: 'Sculptures',
    icon: 'sculpture',
    title: 'Sculptures & Statues',
    enquireAs: 'Sculpture or statue',
    lede: "Busts, statues and idols of leaders, deities and your own family, made from your photos in bronze, brass, aluminium, FRP, resin or wood.",
    offers: [
      { img: '/images/work/ambedkar-gold-mini.jpg', alt: 'Gold-finish miniature Ambedkar statue', pos: 'center 40%', tag: '12 to 18 inch', title: 'Mini statue', body: 'A full figure for desks, offices and gifts. In gold finish, metal, resin or full colour.' },
      { img: '/images/gold-sage-bust.jpg', alt: 'Gilded miniature sage bust', pos: 'center 30%', tag: '12 to 14 inch', title: 'Mini bust', body: 'Head and shoulders for memorial corners, gifts and award shelves.' },
      { img: '/images/ysr-bust.jpg', alt: 'Memorial portrait bust', pos: 'center 25%', tag: '24 to 30 inch', title: 'Bust', body: 'For homes, schools, offices and memorials, on a pedestal. Larger than life if you need.' },
      { img: '/images/monuments/rajiv.jpg', alt: 'Full-scale bronze monument statue', pos: 'center 25%', tag: '6 ft to 100 ft', title: 'Full statue', body: 'Standing, sitting or on horseback, for road circles, parks, campuses and temples.', link: { href: '/bronze-statues', label: 'Bronze statues', enquireAs: 'Bronze statue' } },
      { img: '/images/work/lakshmi-narayana.jpg', alt: 'Lakshmi Narayana temple deity idols', pos: 'center 40%', tag: '6 inch to 30 ft', title: 'Deity idols', body: 'Temple and home idols made true to traditional proportions and iconography.', link: { href: '/temple-idols', label: 'Temple and God idols' } },
      { img: '/videos/work/bronze-busts.jpg', alt: 'Two bronze portrait busts being finished by hand', pos: 'center 45%', tag: 'From your photos', title: 'Your family and gurus', body: 'Parents, grandparents, gurus and founders. A true likeness from your photos, in metal or natural colour.' },
    ],
  },
  {
    id: 'film-props',
    href: '/film-props',
    label: 'Film & Props',
    icon: 'film',
    title: 'Film & Props',
    enquireAs: 'Film prop or miniature',
    lede: "Weapons, lockets, boxes, set statues, trophies and miniatures for films and OTT. Send us one picture; we model it, print it, paint it by hand and deliver as many copies as the shoot needs.",
    offers: [
      { img: '/images/work/prop-gun.jpg', alt: '3D printed hero firearm prop', pos: 'center 50%', title: 'Guns & weapons', body: 'Guns, swords, axes, spears and knives, light enough to handle and detailed enough for close-ups.' },
      { img: '/images/work/goddess-face.jpg', alt: 'Goddess face with detailed crown, earrings and necklace', pos: 'center 72%', title: 'Lockets & jewellery', body: 'Lockets, crowns, ornaments and relics, finished in gold, silver or aged metal.' },
      { img: '/images/work/temple-gold-mini.jpg', alt: 'Small gold temple piece held in the hand', pos: 'center 48%', title: 'Boxes & caskets', body: 'Treasure boxes, caskets and story objects, with working lids where the scene needs them.' },
      { img: '/images/work/prop-katana.jpg', alt: 'Custom film sword and katana prop', pos: 'center 50%', title: 'Swords & blades', body: 'Swords, katanas, daggers and spears with engraving and ornament, in metal finish.' },
      { img: '/images/work/head-print.jpg', alt: 'Life-size printed head with a yellow turban', pos: 'center 50%', title: 'Armour & costume pieces', body: 'Armour, belts, masks and headgear, sculpted to the actor and printed to fit.' },
      { img: '/images/work/statue-green.jpg', alt: 'Full-scale printed set statue', pos: 'center 6%', title: 'Statues & idols for sets', body: 'Temple idols, statues and monuments at full size, built light enough to move.' },
      { img: '/images/kantara-trophy-statue.jpg', alt: 'Kantara premiere trophy statue', pos: 'center 30%', title: 'Trophies & merchandise', body: 'Premiere trophies, collectible figures and official merchandise for releases.' },
      { img: '/images/work/mini-temple.jpg', alt: 'Illuminated temple scale miniature', pos: 'center 40%', title: 'Miniatures', body: 'Temples, forts, streets and landscapes at the scale your camera needs, with lights if required.' },
      { img: '/images/work/scan-hanuman.jpg', alt: '3D scanning a statue for VFX and film doubles', pos: 'center 50%', title: 'Scanning actors & objects', body: 'Scans of faces, bodies and props for VFX, doubles and exact copies.' },
    ],
  },
  {
    id: '3d-printing',
    href: '/3d-printing',
    label: '3D Printing',
    icon: 'printer',
    title: '3D Printing',
    enquireAs: '3D printing',
    lede: "100+ FDM and 15 resin printers in our own print farm. Large statues to small ornaments, printed fast and finished by hand.",
    offers: [
      { img: '/images/work/print-tower.jpg', alt: 'Large monumental tower print in sections', pos: 'center 40%', tag: '10 ft to 100 ft', title: 'Monuments', body: 'Printed in hundreds of parts that fit together like a puzzle, then joined into one statue.' },
      { img: '/images/work/print-dragon.jpg', alt: 'Life-size 3D printed dragon figure', pos: 'center 30%', tag: '4 ft to 10 ft', title: 'Life-size figures', body: 'People, animals, props and set pieces, printed in sections and joined.' },
      { img: '/images/work/print-busts.jpg', alt: '3D printed busts, idols and figures', pos: 'center 50%', tag: '6 inch to 3 ft', title: 'Busts, idols & figures', body: 'Masters for casting, or finished pieces painted by hand.' },
      { img: '/images/work/printer-purple.jpg', alt: 'Small precision parts printing in parallel', pos: 'center 45%', tag: 'Small parts', title: 'Props, trophies & models', body: 'Awards, props, temple and architectural models in any colour.' },
      { img: '/images/scifi-warrior-figure.jpg', alt: 'High-resolution resin warrior collectible figure', pos: 'center 30%', tag: 'Fine detail', title: 'Resin printing', body: 'Jewellery-level detail for ornaments, faces, miniatures and collectibles.' },
      { img: '/images/work/model-file.jpg', alt: 'Checking and repairing STL and OBJ 3D model files', pos: 'center 40%', tag: 'STL / OBJ', title: 'Print your own file', body: 'Send your file. We check it, repair it if needed and print it at the size you want.', link: { href: '/contact?service=3D%20printing', label: 'Send your file' } },
    ],
  },
  {
    id: '3d-scanning',
    href: '/3d-scanning',
    label: '3D Scanning',
    icon: 'scan',
    title: '3D Scanning',
    enquireAs: '3D scanning',
    lede: "We 3D scan idols, temple carvings, people, props and whole monuments, at our studio or on site. Then we align, clean and rebuild the data, ready to restore, resize, archive or reproduce.",
    offers: [
      { img: '/images/work/scan-narasimha.jpg', alt: '3D scan capture of a Narasimha sculpture', pos: 'center 30%', title: 'Idols & sculptures', body: 'Digitise existing idols and statues to copy, enlarge or make smaller, exactly.' },
      { img: '/images/work/scan-yali.jpg', alt: '3D scan of carved temple yali pillar detail', pos: 'center 45%', title: 'Temple carvings & pillars', body: 'Pillars, arches, yalis and panels recorded for restoration and new temple work.' },
      { img: '/videos/work/scan-clay-bust.jpg', alt: 'Clay portrait bust captured by 3D scan', pos: 'center 35%', title: 'People & portraits', body: 'Scan a person for busts, statues, figurines or film doubles.' },
      { img: '/images/work/scan-lion.jpg', alt: '3D scan of a carved lion medallion', pos: 'center 50%', title: 'Props & objects', body: 'Film props, products and parts scanned for copies, VFX or redesign.' },
      { img: '/images/work/scan-hanuman.jpg', alt: 'On-site large-scale 3D scanning of a Hanuman monument', pos: 'center 50%', title: 'Large-scale scanning', body: 'Monuments, big statues and sets scanned on site, in sections, and joined into one model.' },
      { img: '/images/work/scan-prop.jpg', alt: '3D scan of carved border panels', pos: 'center 50%', title: 'Your scans, aligned', body: 'Have scans from another scanner? We align, clean and review them for you.' },
    ],
  },
  {
    id: 'moulds',
    href: '/moulds',
    label: 'Moulds',
    icon: 'mould',
    title: 'Moulds & Casting',
    enquireAs: 'Moulds or casting',
    lede: "We make silicone and FRP moulds from a printed or sculpted master, then cast identical copies in FRP, resin, POP, bronze, brass or aluminium. From 2 pieces to 1,000.",
    offers: [
      { img: '/images/work/horse-white.jpg', alt: 'White 3D printed horse master', pos: 'center 50%', tag: 'Step 1', title: 'The master', body: 'A 3D printed or hand sculpted master, finished perfectly smooth. Every copy will look exactly like it.' },
      { img: '/images/work/ambedkar-batch.jpg', alt: 'Identical statues of Dr. B. R. Ambedkar, cast in a batch', pos: 'center 45%', tag: 'Most used', title: 'Silicone moulds', body: 'Soft, flexible moulds that pick up every fine detail and give many clean copies.' },
      { img: '/images/ganesha-statue.jpg', alt: 'Large white dancing Ganesha statue outdoors', pos: 'center 30%', tag: 'Large & strong', title: 'FRP / fibreglass', body: 'Light, strong copies for big statues, outdoor pieces and set props. Painted or metal finish.', link: { href: '/frp-statues', label: 'FRP and fibre statues' } },
      { img: '/images/work/trophies-gold.jpg', alt: 'Rows of gold finish trophies', pos: 'center 50%', tag: 'Fine detail', title: 'Resin & PU casting', body: 'Crisp, hard copies for mini busts, trophies, idols and collectibles.' },
      { img: '/images/work/relief-paint.jpg', alt: 'Cast temple relief being painted by hand', pos: 'center 40%', tag: 'Low cost', title: 'POP & plaster', body: 'Quick, low-cost copies for murals, panels and models that will be painted.' },
      { img: '/images/bronze-nandi-shiva-parvati.jpg', alt: 'Shiva and Parvathi on Nandi in patinated bronze', pos: 'center 50%', tag: 'Lasts for ever', title: 'Bronze, brass & aluminium', body: 'Metal casting from the same master, then chased, polished and given a patina.', link: { href: '/bronze-statues', label: 'Bronze statues', enquireAs: 'Bronze statue' } },
    ],
  },
];

// Pages about one kind of statue, linked from the footer and from the cards above.
export const statuePages = [
  { href: '/bronze-statues', label: 'Bronze statues', enquireAs: 'Bronze statue' },
  { href: '/frp-statues', label: 'FRP & fibre statues', enquireAs: 'FRP statue' },
  { href: '/temple-idols', label: 'Temple & God idols', enquireAs: 'Temple or home idol' },
];

export const getService = (id) => services.find((s) => s.id === id);
