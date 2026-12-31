// The five services. "offers" are the kinds of work shown under each one on the Services page.
export const services = [
  {
    id: "sculptures", title: "Statues & idols", line: "Bronze, brass, FRP or resin. 6 inches to 100 ft.",
    video: "/videos/ekalavya-junction.mp4", poster: "/images/monuments/ekalavya.jpg", pos: "center",
    offers: [
      { img: "/images/work/ambedkar-gold-mini.jpg", alt: "Gold-finish miniature Ambedkar statue", pos: "center 40%", title: "Mini statue", tag: "12 to 18 inch" },
      { img: "/images/gold-sage-bust.jpg", alt: "Gilded miniature sage bust", pos: "center 30%", title: "Mini bust", tag: "12 to 14 inch" },
      { img: "/images/ysr-bust.jpg", alt: "Memorial portrait bust", pos: "center 25%", title: "Bust", tag: "24 to 30 inch" },
      { img: "/images/monuments/shivaji.jpg", alt: "Bronze statue of Chhatrapati Shivaji on horseback", pos: "center 30%", title: "Statue on horse", tag: "Shivaji, 12 ft" },
      { img: "/images/monuments/rajiv.jpg", alt: "Full-scale bronze monument statue", pos: "center 25%", title: "Full statue", tag: "6 ft to 100 ft" },
      { img: "/images/work/lakshmi-narayana.jpg", alt: "Lakshmi Narayana temple deity idols", pos: "center 40%", title: "Deity idols", tag: "6 inch to 30 ft" },
      { img: "/videos/work/bronze-busts.jpg", alt: "Two bronze portrait busts being finished by hand", pos: "center 45%", title: "Your family and gurus", tag: "From your photos" },
    ],
  },
  {
    id: "film-props", title: "Film & props", line: "Weapons, crowns, trophies and miniatures.",
    video: "/videos/kantara-wide.mp4", poster: "/images/kantara-trophy-statue.jpg", pos: "82% 35%",
    offers: [
      { img: "/images/work/prop-gun.jpg", alt: "3D printed hero firearm prop", pos: "center 50%", title: "Guns & weapons" },
      { img: "/images/work/goddess-face.jpg", alt: "Goddess face with detailed crown, earrings and necklace", pos: "center 72%", title: "Lockets & jewellery" },
      { img: "/images/work/temple-gold-mini.jpg", alt: "Small gold temple piece held in the hand", pos: "center 48%", title: "Boxes & caskets" },
      { img: "/images/work/prop-katana.jpg", alt: "Custom film sword and katana prop", pos: "center 50%", title: "Swords & blades" },
      { img: "/images/work/head-print.jpg", alt: "Life-size printed head with a yellow turban", pos: "center 50%", title: "Armour & costume pieces" },
      { img: "/images/hockey-player-statue.jpg", alt: "Life-size 3D printed hockey player statue", pos: "center 30%", title: "Statues & idols for sets" },
      { img: "/images/kantara-trophy-statue.jpg", alt: "Kantara premiere trophy statue", pos: "center 30%", title: "Trophies & merchandise" },
      { img: "/images/work/mini-temple.jpg", alt: "Illuminated temple scale miniature", pos: "center 40%", title: "Miniatures" },
      { img: "/images/work/scan-hanuman.jpg", alt: "3D scanning a statue for VFX and film doubles", pos: "center 50%", title: "Scanning actors & objects" },
    ],
  },
  {
    id: "3d-printing", title: "3D printing", line: "100+ FDM and 15 resin printers in one farm.",
    video: "/videos/work/print-purple.mp4", poster: "/videos/work/print-purple.jpg", pos: "center",
    offers: [
      { img: "/images/work/print-tower.jpg", alt: "Large monumental tower print in sections", pos: "center 40%", title: "Monuments", tag: "10 ft to 100 ft" },
      { img: "/images/work/print-dragon.jpg", alt: "Life-size 3D printed dragon figure", pos: "center 30%", title: "Life-size figures", tag: "4 ft to 10 ft" },
      { img: "/images/work/print-busts.jpg", alt: "3D printed busts, idols and figures", pos: "center 50%", title: "Busts, idols & figures", tag: "6 inch to 3 ft" },
      { img: "/images/work/printer-purple.jpg", alt: "Small precision parts printing in parallel", pos: "center 45%", title: "Props, trophies & models", tag: "Small parts" },
      { img: "/images/scifi-warrior-figure.jpg", alt: "High-resolution resin warrior collectible figure", pos: "center 30%", title: "Resin printing", tag: "Fine detail" },
      { img: "/images/work/model-file.jpg", alt: "Checking and repairing STL and OBJ 3D model files", pos: "center 40%", title: "Print your own file", tag: "STL / OBJ" },
    ],
  },
  {
    id: "3d-scanning", title: "3D scanning", line: "Idols, carvings and people, here or on site.",
    video: "/videos/scan-ekalavya.mp4", poster: "/images/turn/ekalavya/0.webp", pos: "center",
    wide: { src: "/videos/scan-hanuman.mp4", poster: "/images/work/scan-hanuman.jpg", pos: "center" }, // for the wide film on the Services page
    offers: [
      { img: "/images/work/scan-narasimha.jpg", alt: "3D scan capture of a Narasimha sculpture", pos: "center 30%", title: "Idols & sculptures" },
      { img: "/images/work/scan-yali.jpg", alt: "3D scan of carved temple yali pillar detail", pos: "center 45%", title: "Temple carvings & pillars" },
      { img: "/videos/work/scan-clay-bust.jpg", alt: "Clay portrait bust captured by 3D scan", pos: "center 35%", title: "People & portraits" },
      { img: "/images/work/scan-lion.jpg", alt: "3D scan of a carved lion medallion", pos: "center 50%", title: "Props & objects" },
      { img: "/images/work/scan-hanuman.jpg", alt: "On-site large-scale 3D scanning of a Hanuman monument", pos: "center 50%", title: "Large-scale scanning" },
      { img: "/images/work/scan-prop.jpg", alt: "3D scan of carved border panels", pos: "center 50%", title: "Your scans, aligned" },
    ],
  },
  {
    id: "moulds", title: "Moulds & casting", line: "One master. As many as 1,000 copies.",
    video: "/videos/work/brass-batch.mp4", poster: "/videos/work/brass-batch.jpg", pos: "center",
    offers: [
      { img: "/images/work/horse-white.jpg", alt: "White 3D printed horse master", pos: "center 50%", title: "The master" },
      { img: "/images/work/ambedkar-batch.jpg", alt: "Identical statues of Dr. B. R. Ambedkar, cast in a batch", pos: "center 45%", title: "Silicone moulds" },
      { img: "/images/ganesha-statue.jpg", alt: "Large white dancing Ganesha statue outdoors", pos: "center 30%", title: "FRP / fibreglass", tag: "Large & strong" },
      { img: "/images/work/trophies-gold.jpg", alt: "Rows of gold finish trophies", pos: "center 50%", title: "Resin & PU casting", tag: "Fine detail" },
      { img: "/images/work/relief-paint.jpg", alt: "Cast temple relief being painted by hand", pos: "center 40%", title: "POP & plaster", tag: "Low cost" },
      { img: "/images/bronze-nandi-shiva-parvati.jpg", alt: "Shiva and Parvathi on Nandi in patinated bronze", pos: "center 50%", title: "Bronze, brass & aluminium", tag: "Lasts for ever" },
    ],
  },
];

// For work that fits none of the five. It is only a choice in the project form.
export const custom = { id: "custom", title: "Custom service", video: "/videos/farm-studio.mp4", poster: "/images/work/farm-wide.jpg", pos: "center" };
