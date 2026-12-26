import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';
import { getService } from '../data/services.js';

const materials = [
  { name: 'Bronze', sw: 'bronze', where: 'Outdoor', best: 'Statues and memorial busts meant to last for generations. Cast by lost-wax, then patinated.' },
  { name: 'Brass', sw: 'brass', where: 'Indoor & outdoor', best: 'Temple idols and gifts with a bright golden shine.' },
  { name: 'Aluminium', sw: 'alu', where: 'Outdoor', best: 'Large statues that must be light and never rust.' },
  { name: 'FRP / fibre', sw: 'frp', where: 'Indoor & outdoor', best: 'Big statues on a smaller budget. Painted, metallic or gold finish.' },
  { name: 'Composite', sw: 'stone', where: 'Indoor & outdoor', best: 'Marble, stone or bronze look at a lower cost and weight.' },
  { name: 'Resin', sw: 'resin', where: 'Indoor', best: 'Mini busts, trophies and collectibles with very fine detail.' },
  { name: 'Printed & painted', sw: 'paint', where: 'Indoor', best: 'Full-colour figures and quick one-offs, painted by hand.' },
  { name: 'Wood', sw: 'wood', where: 'Indoor', best: 'Carved panels, brackets and traditional temple pieces.' },
];

const batches = [
  { n: '1,000', name: 'Vyasa Maharshi' },
  { n: '300', name: 'Ravanasura' },
  { n: '200', name: 'Dr. B. R. Ambedkar' },
  { n: '100+', name: 'Yogi Vemana' },
  { n: '100', name: 'Potti Sriramulu' },
  { n: '30+', name: 'Telangana Talli' },
];

const send = [
  'Clear photos of the person or deity: front, side and back if you have them',
  'The size you want: mini bust, bust or full statue, and the height',
  'Material and finish, if you know them (we can suggest)',
  'Where it will stand, and how many pieces',
  'Your deadline and the city for delivery',
];

export default function CustomPage() {
  return (
    <ServicePage
      eyebrow="Sculptures & Statues"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Sculptures & Statues', href: '/custom' }]}
      heroVideo="/videos/shivaji-junction.mp4"
      titleLead="Your idea,"
      titleAccent="sculpted to scale."
      lede={getService('sculptures').lede}
      image="/images/monuments/shivaji-wide.jpg"
      imageAlt="Bronze equestrian statue of Chhatrapati Shivaji created by VigrahaShala"
      imagePos="center 20%"
      enquireAs="Sculpture or statue"
      groups={[
        {
          id: 'what-we-make',
          title: 'Choose what you need.',
          items: getService('sculptures').offers,
        },
      ]}
      reel={[
        { src: '/videos/work/sculpt-screen.mp4', title: 'Sculpted on screen' },
        { src: '/videos/work/print-white.mp4', title: 'Printed full size' },
        { src: '/videos/work/bronze-busts.mp4', title: 'Busts cast in bronze' },
        { src: '/videos/work/grind-bronze.mp4', title: 'Finishing the metal' },
        { src: '/videos/work/patina-horse.mp4', title: 'Patina by hand' },
      ]}
      reelLede="Short clips from our studio floor."
      galleryTitle="From our workshop"
      galleryLede="Pieces made and finished in our Hyderabad studio."
      gallery={[
        { src: '/images/work/goddess-face.jpg', title: 'Goddess face, printed master' },
        { src: '/images/work/shiva-green.jpg', title: 'Shiva head, fresh off the printer' },
        { src: '/images/bronze-nandi-shiva-parvati.jpg', title: 'Shiva and Parvathi on Nandi, bronze' },
        { src: '/images/work/relief-paint.jpg', title: 'Temple relief being painted' },
        { src: '/images/work/hand-mudra.jpg', title: 'Hand in gyana mudra' },
        { src: '/images/work/horse-white.jpg', title: 'Horse, printed master' },
        { src: '/images/work/cow-white.jpg', title: 'Life-size cow' },
        { src: '/images/ganesha-statue.jpg', title: 'Dancing Ganesha' },
      ]}
      stepsTitle="How we make a statue."
      stepsLede="Every statue goes the same careful way. You see it and approve it before anything is made."
      steps={[
        { img: '/videos/work/sculpt-screen.jpg', pos: 'center 12%', title: 'Your photos & brief', body: 'Send photos, drawings or measurements. For deities we follow the traditional proportions (tala).' },
        { img: '/images/explain/madhusudan-clay.webp', pos: 'center top', title: 'Digital sculpt', body: 'Our sculptors model the face, pose, hands, clothes and ornaments on the computer.' },
        { img: '/images/explain/nehru-clay.webp', pos: 'center top', title: 'Your approval', body: 'You see it from every side, with a turning video. We change it on screen until you say yes.' },
        { img: '/images/work/print-parts.jpg', pos: 'center 60%', title: 'Engineering for size', body: 'We scale it to its final height, make it hollow where needed and plan the parts, frame and base.' },
        { img: '/images/work/statue-suit.jpg', pos: 'center 30%', title: 'Printing the master', body: 'Our printer farm prints all the parts at once. They are joined and finished into a full-size master.' },
        { img: '/images/work/brass-batch.jpg', pos: 'center 60%', title: 'Mould & casting', body: 'From the master we make the mould and cast in bronze, brass, aluminium or FRP.' },
        { img: '/images/work/brass-finish.jpg', pos: 'center 40%', title: 'Finishing', body: 'Chasing, polishing and patina, gold or hand paint, checked against the approved sculpt.' },
        { img: '/images/monuments/madhusudan.jpg', pos: 'center 25%', title: 'Delivery & installation', body: 'Packed, transported and fixed on its pedestal, with photos and video at every stage.' },
      ]}
      faqs={serviceFaqs['/custom']}
      ctaTitle="Send us your requirement."
      endSlot={<QuoteBox items={send} service="Sculpture or statue" waText="Hello VigrahaShala, I'd like a quote for a sculpture. I'll send photos and details here." />}
    >
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Materials and finishes.</h2>
            <p>The same sculpt can be made in any of these. Tell us where it will stand and we will suggest the best one.</p>
          </div>
          <ul className="materials">
            {materials.map((m) => (
              <li key={m.name}>
                <span className={`sw sw-${m.sw}`} aria-hidden="true" />
                <div className="m-top"><h3>{m.name}</h3><span className="where">{m.where}</span></div>
                <p>{m.best}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section on-night">
        <div className="wrap">
          <div className="section-head">
            <h2>One master, many copies.</h2>
            <p>From one approved sculpt we make the mould and cast as many pieces as you need. Some batches we have made:</p>
          </div>
          <div className="batch-pics">
            <img src="/images/work/brass-batch.jpg" alt="Rows of brass idols from one mould, being finished" width="800" height="600" loading="lazy" decoding="async" />
            <img src="/images/work/ambedkar-batch.jpg" alt="White statues of Dr. B. R. Ambedkar cast from one master" width="800" height="600" loading="lazy" decoding="async" />
            <img src="/images/work/trophies-gold.jpg" alt="Gold finish trophies made in a batch" width="1200" height="600" loading="lazy" decoding="async" />
          </div>
          <ul className="batch">
            {batches.map((b) => <li key={b.name}><b>{b.n}</b><span>{b.name}</span></li>)}
          </ul>
        </div>
      </section>
    </ServicePage>
  );
}
