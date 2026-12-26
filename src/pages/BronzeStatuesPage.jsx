import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import Compare from '../components/Compare.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';

const send = [
  'Clear photos of the person or deity, from as many sides as you have',
  'The height you want, and whether it is a bust or a full statue',
  'Where it will stand: road circle, park, campus, temple or home',
  'How many pieces, your deadline and the delivery city',
];

export default function BronzeStatuesPage() {
  return (
    <ServicePage
      eyebrow="Bronze statues"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'Bronze Statues', href: '/bronze-statues' }]}
      titleLead="Bronze statue makers"
      titleAccent="in Hyderabad."
      lede="Memorial busts, leaders, deities and road circle monuments, sculpted from your photos, cast in bronze and finished by hand."
      image="/videos/work/bronze-busts.jpg"
      imageAlt="Two bronze portrait busts being finished by hand by a craftsman"
      imagePos="center 45%"
      enquireAs="Bronze statue"
      groups={[
        {
          id: 'bronze',
          title: 'What we make in bronze.',
          items: [
            { img: '/images/ysr-bust.jpg', alt: 'Portrait bust, the master for a memorial bust', pos: 'center 25%', tag: '24 to 30 inch', title: 'Memorial busts', body: 'Parents, founders, gurus and leaders, for homes, schools, offices and memorials.' },
            { img: '/images/monuments/rajiv.jpg', alt: 'View of a standing leader in bronze on a pedestal in a road circle', pos: 'center 25%', tag: '6 ft and above', title: 'Leaders and public statues', body: 'Standing, sitting or on horseback, for road circles, parks and campuses. The inner frame and base are planned first, so the weight stands safely.' },
            { img: '/images/bronze-nandi-shiva-parvati.jpg', alt: 'Shiva and Parvathi on Nandi in patinated bronze', pos: 'center 50%', tag: 'Tabletop', title: 'Art bronzes', body: 'Small signature pieces, such as our Shiva and Parvathi on Nandi, with a green and gold patina.' },
          ],
        },
      ]}
      reel={[
        { src: '/videos/work/sculpt-screen.mp4', title: 'Sculpted on screen' },
        { src: '/videos/work/print-white.mp4', title: 'Master printed full size' },
        { src: '/videos/work/bronze-busts.mp4', title: 'Busts cast in bronze' },
        { src: '/videos/work/grind-bronze.mp4', title: 'Finishing the metal' },
        { src: '/videos/work/patina-horse.mp4', title: 'Patina by hand' },
      ]}
      reelTitle="Bronze, from our workshop."
      stepsTitle="How a bronze statue is made."
      stepsLede="We use lost-wax casting, with a 3D printed master in place of a clay one. The finished statue is packed, transported and fixed on its pedestal."
      steps={[
        { img: '/images/explain/nehru-clay.webp', pos: 'center top', title: 'Sculpt and approve', body: 'We sculpt it on the computer from your photos. You check it from every side and approve it.' },
        { img: '/images/work/statue-suit.jpg', pos: 'center 30%', title: 'Print the master', body: 'The approved sculpt is 3D printed at full size, joined and made smooth.' },
        { img: '/videos/work/grind-bronze.jpg', pos: 'center 55%', title: 'Wax, then bronze', body: 'A wax copy is made from the master and covered in a heat-proof shell. The wax is melted out and bronze is poured in.' },
        { img: '/images/work/brass-finish.jpg', pos: 'center 40%', title: 'Join and finish', body: 'Cast parts are joined, then ground and chased by hand until the joints disappear.' },
        { img: '/videos/work/patina-horse.jpg', pos: 'center 55%', title: 'Patina', body: 'The colour is brought out on the metal itself, from light gold brown to dark bronze or green.' },
      ]}
      faqs={serviceFaqs['/bronze-statues']}
      endSlot={<QuoteBox items={send} service="Bronze statue" title="Ask for a bronze quote." waText="Hello VigrahaShala, I'd like a quote for a bronze statue. I'll send photos and the size here." />}
    >
      <Compare
        title="Bronze, brass or aluminium?"
        lede="All three can be cast from the same approved sculpt."
        head={['Bronze', 'Brass', 'Aluminium']}
        rows={[
          ['Best for', 'Outdoor statues and memorial busts', 'Temple idols and gifts', 'Large statues that must be light'],
          ['Colour', 'Brown, dark or green patina', 'Bright gold shine', 'Silver, or painted'],
          ['Weight', 'Heavy', 'Heavy', 'Light'],
          ['Outdoors', 'Best choice, does not rust', 'Needs polishing to stay bright', 'Does not rust'],
        ]}
      />
    </ServicePage>
  );
}
