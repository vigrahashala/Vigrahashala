import { Link } from 'react-router-dom';
import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';

const send = [
  'The deity, and a photo of the form or posture you follow',
  'The height, with or without the base and arch',
  'The material: bronze, brass, FRP, resin or wood',
  'For a temple or a home, and how many idols',
  'The date you need it and the delivery city',
];

export default function TempleIdolsPage() {
  return (
    <ServicePage
      eyebrow="Temple and home idols"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Temple & God Idols', href: '/temple-idols' }]}
      titleLead="Temple and God idols,"
      titleAccent="made to order."
      lede="Idols from 6 inch to 30 ft for temples and homes, sculpted to traditional proportions in our Hyderabad studio."
      image="/images/work/lakshmi-narayana.jpg"
      imageAlt="Lakshmi Narayana idols, printed masters with detailed crowns and ornaments, in our studio"
      imagePos="center 45%"
      enquireAs="Temple or home idol"
      groups={[
        {
          id: 'idols',
          title: 'Idols we make.',
          items: [
            { img: '/images/gold-kartikeya-statue.jpg', alt: 'Lord Kartikeya idol with peacock in gold finish', pos: 'center 55%', tag: '6 to 24 inch', title: 'Idols for the home', body: 'Ganesha, Kartikeya, Lakshmi, Shiva and your family deity, sized for your puja room.' },
            { img: '/images/monuments/ayyappa.jpg', alt: 'View of a seated Ayyappa statue in a temple courtyard', pos: 'center 30%', tag: 'Up to 30 ft', title: 'Temple statues', body: 'Large deities for temple grounds, entrances and gopurams.' },
            { img: '/images/work/brass-batch.jpg', alt: 'Rows of brass idols from one mould being finished', pos: 'center 60%', tag: 'Brass', title: 'Many idols from one mould', body: 'The same idol in quantity, for temple trusts, gifts and shops.' },
            { img: '/images/work/goddess-face.jpg', alt: 'Goddess face with a detailed crown, printed master', pos: 'center 45%', tag: 'Fine detail', title: 'Faces, crowns and ornaments', body: 'Goddess faces, crowns and ornaments with sharp, clear detail.' },
            { img: '/images/work/relief-paint.jpg', alt: 'Temple relief with an arch being painted by hand', pos: 'center 40%', tag: 'Wall panels', title: 'Reliefs and arches', body: 'Arches and wall panels with deities, painted or in gold finish.' },
            { img: '/images/wood-carving-bracket.jpg', alt: 'Carved temple bracket with yali and floral detail', pos: 'center 40%', tag: 'Wood or FRP', title: 'Brackets and temple pieces', body: 'Yali brackets, pillars and carved details for temples and homes.' },
          ],
        },
      ]}
      stepsTitle="How your idol is made."
      steps={[
        { img: '/videos/work/sculpt-screen.jpg', pos: 'center 12%', title: 'Tell us the form', body: 'Send a picture of the deity and tell us the posture, the hands and what they hold.' },
        { img: '/images/work/hand-mudra.jpg', pos: 'center 40%', title: 'Sculpt to proportion', body: 'We follow the traditional proportions (tala) for the face, body, hands and ornaments.' },
        { img: '/images/kartikeya-studio.jpg', pos: 'center 60%', title: 'You approve', body: 'You, or your priest or sthapati, check it from every side. We change it until it is right.' },
        { img: '/images/work/brass-batch.jpg', pos: 'center 60%', title: 'Cast or print', body: 'Made in the material you chose, one piece or many.' },
        { img: '/images/work/brass-finish.jpg', pos: 'center 40%', title: 'Finish by hand', body: 'Polished, given a patina, painted or finished in gold.' },
      ]}
      faqs={serviceFaqs['/temple-idols']}
      endSlot={<QuoteBox items={send} service="Temple or home idol" title="Ask for an idol quote." waText="Hello VigrahaShala, I'd like a quote for an idol. I'll send a picture of the deity and the size here." />}
    >
      <section className="section on-night">
        <div className="wrap tools-band">
          <div>
            <h2>Have an old idol to copy?</h2>
            <p>We 3D scan it with light, without touching it, and make an exact copy in the same size, smaller or larger.</p>
          </div>
          <Link className="btn btn-primary" to="/3d-scanning">See 3D scanning</Link>
        </div>
      </section>
    </ServicePage>
  );
}
