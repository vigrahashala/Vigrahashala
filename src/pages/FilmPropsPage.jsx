import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';
import { getService } from '../data/services.js';

const films = ['Kantara: Chapter 1', 'Salaar', 'OG', 'Good Bad Ugly', 'Vishwambhara', 'Ranabali', 'Maa Inti Bangaram', 'Adarsha Kutumbam', 'Korivi', 'Swayambhu', 'The India House', 'Nagabandham'];

const send = [
  'A picture, sketch or concept art of the prop',
  'The size, and whether it is held, worn or only seen on set',
  'How many copies, and if you need light stunt versions',
  'Your shoot date and the delivery location',
  'Your NDA, if the design is not yet public',
];

export default function FilmPropsPage() {
  return (
    <ServicePage
      eyebrow="Film Props & Miniatures"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Film & Props', href: '/film-props' }]}
      heroVideo="/videos/kantara-wide.mp4"
      titleLead="Built for the camera,"
      titleAccent="on your schedule."
      lede={getService('film-props').lede}
      image="/images/work/kantara-wide.jpg"
      imageAlt="Kantara legend trophy and film prop showcase by VigrahaShala"
      imagePos="78% 50%"
      enquireAs="Film prop or miniature"
      groups={[
        {
          id: 'props',
          title: 'What we make for films.',
          items: getService('film-props').offers,
        },
      ]}
      reel={[
        { src: '/videos/work/mini-temple.mp4', title: 'Temple miniature' },
        { src: '/videos/work/mini-terrain.mp4', title: 'Landscape miniature' },
        { src: '/videos/work/mini-grey.mp4', title: 'Terrain before painting' },
        { src: '/videos/work/print-purple.mp4', title: 'Award pieces printing' },
        { src: '/videos/work/farm-2.mp4', title: 'Props printing in parallel' },
      ]}
      reelLede="From our studio floor."
      galleryTitle="From the workshop"
      gallery={[
        { src: '/images/kantara-trophy-statue.jpg', title: 'Kantara trophy' },
        { src: '/images/work/mini-temple.jpg', title: 'Temple miniature, lit' },
        { src: '/images/work/mini-terrain.jpg', title: 'Hill landscape miniature' },
        { src: '/images/work/mini-terrain-work.jpg', title: 'Painting a large miniature' },
        { src: '/images/work/trophy-purple.jpg', title: 'Award piece, painted' },
        { src: '/images/work/temple-gold-mini.jpg', title: 'Gold temple model' },
        { src: '/images/temple-model-night-1.jpg', title: 'Lit temple model' },
        { src: '/images/kantara-trophy-nameplate.jpg', title: 'Trophy base detail' },
      ]}
      stepsTitle="How a prop is made."
      stepsLede="From one picture to a box of finished copies."
      steps={[
        { img: '/images/work/prop-sketch.jpg', pos: 'center 30%', title: 'You send a picture', body: 'A photo, sketch or concept art is enough. We sign your NDA first if the design is secret.' },
        { img: '/images/work/kantara-model.jpg', pos: 'center 40%', title: 'We make the 3D model', body: 'Our artists model the prop on the computer. The director approves it on screen.' },
        { img: '/images/work/printer-enclosed.jpg', pos: 'center 40%', title: '3D printing', body: 'Our printer farm prints all parts and all copies at once, so the shoot date holds.' },
        { img: '/images/work/trophy-purple.jpg', pos: 'center 40%', title: 'Painted by hand', body: 'Metal, wood, gold or aged finish, painted and weathered by hand.' },
        { img: '/images/work/trophies-gold.jpg', pos: 'center 40%', title: 'Copies delivered', body: 'As many copies as you need, plus spares and light stunt versions, delivered to the set.' },
      ]}
      faqs={serviceFaqs['/film-props']}
      ctaTitle="Send us your requirement."
      endSlot={<QuoteBox items={send} service="Film prop or miniature" title="Send us your prop." waText="Hello VigrahaShala, I'd like a quote for film props or miniatures. I'll send the references here." />}
    >
      <section className="section-tight films-band">
        <div className="wrap">
          <h2>Films we have worked on.</h2>
          <ul className="films">{films.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="films-note">And many more films, ads and events.</p>
        </div>
      </section>
    </ServicePage>
  );
}
