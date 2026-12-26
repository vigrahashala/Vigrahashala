import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';
import { getService } from '../data/services.js';

const batches = [
  { n: '1,000', name: 'Vyasa Maharshi' },
  { n: '300', name: 'Ravanasura' },
  { n: '200', name: 'Dr. B. R. Ambedkar' },
  { n: '100+', name: 'Yogi Vemana' },
  { n: '100', name: 'Potti Sriramulu' },
  { n: '50', name: 'OG' },
];

const send = [
  'Photos of the piece, or the 3D file, or the original to copy',
  'The size of each copy',
  'How many copies you need',
  'The material: FRP, resin, POP, bronze, brass or aluminium',
  'Painted, gold or metal finish, and your deadline',
];

export default function MouldsPage() {
  return (
    <ServicePage
      eyebrow="Moulds & Casting"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Moulds & Casting', href: '/moulds' }]}
      titleLead="One master."
      titleAccent="As many copies as you need."
      lede={getService('moulds').lede}
      image="/images/work/ambedkar-batch.jpg"
      imageAlt="Batch of identical Ambedkar statues cast from a single silicone mould"
      imagePos="center 40%"
      enquireAs="Moulds or casting"
      stats={[
        { n: '1,000', label: 'copies from one master, our biggest batch' },
        { n: '6', label: 'casting materials in one workshop' },
        { n: 'In-house', label: 'master, mould, casting and finish' },
        { n: '2 to 1,000+', label: 'pieces per order' },
      ]}
      groups={[
        {
          id: 'moulds',
          title: 'Moulds and casting, under one roof.',
          items: getService('moulds').offers,
        },
      ]}
      reel={[
        { src: '/videos/work/brass-batch.mp4', title: 'Brass idols from one mould' },
        { src: '/videos/work/bronze-busts.mp4', title: 'Bronze busts' },
        { src: '/videos/work/grind-bronze.mp4', title: 'Finishing the metal' },
        { src: '/videos/work/patina-horse.mp4', title: 'Patina by hand' },
        { src: '/videos/work/relief-paint.mp4', title: 'Painting a cast relief' },
      ]}
      reelLede="From our workshop."
      galleryTitle="From the workshop"
      gallery={[
        { src: '/images/work/brass-batch.jpg', title: 'Brass idols, a batch from one mould' },
        { src: '/images/work/ambedkar-batch.jpg', title: 'Dr. B. R. Ambedkar statues, cast in a batch' },
        { src: '/images/work/trophies-gold.jpg', title: 'Gold finish trophies' },
        { src: '/images/work/brass-finish.jpg', title: 'Finishing a brass casting' },
        { src: '/images/bronze-nandi-shiva-parvati.jpg', title: 'Bronze casting, patinated' },
        { src: '/images/work/relief-paint.jpg', title: 'Cast relief being painted' },
        { src: '/images/gold-horse-minister-statue.jpg', title: 'Cast figure in gold finish' },
        { src: '/images/work/temple-gold-mini.jpg', title: 'Cast temple model' },
      ]}
      stepsTitle="How copies are made."
      steps={[
        { img: '/images/work/statue-white.jpg', pos: 'center 30%', title: 'Make the master', body: 'We print or sculpt the master and finish it smooth. You approve it.' },
        { img: '/images/work/goddess-face.jpg', pos: 'center 45%', title: 'Make the mould', body: 'Silicone is poured around the master, with a hard outer case to hold its shape.' },
        { img: '/images/work/brass-batch.jpg', pos: 'center 50%', title: 'Cast the copies', body: 'FRP, resin, POP or metal is cast into the mould, again and again.' },
        { img: '/images/work/brass-finish.jpg', pos: 'center 40%', title: 'Finish every piece', body: 'Seams removed, then painted, gilded or patinated, and checked one by one.' },
      ]}
      faqs={serviceFaqs['/moulds']}
      ctaTitle="Send us your requirement."
      endSlot={<QuoteBox items={send} service="Moulds or casting" title="Tell us what to copy." waText="Hello VigrahaShala, I'd like a quote for moulds and copies. I'll send photos and details here." />}
    >
      <section className="section on-night">
        <div className="wrap">
          <div className="section-head">
            <h2>Some batches we have made.</h2>
            <p>Every piece cast from one approved master, every piece the same.</p>
          </div>
          <ul className="batch">
            {batches.map((b) => <li key={b.name}><b>{b.n}</b><span>{b.name}</span></li>)}
          </ul>
        </div>
      </section>
    </ServicePage>
  );
}
