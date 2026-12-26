import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import Compare from '../components/Compare.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';

const send = [
  'Photos or a drawing of the statue you want',
  'The height, and where it will stand: indoors, outdoors or on a set',
  'The finish: natural colour, bronze look, gold or marble look',
  'How many pieces, your deadline and the delivery city',
];

export default function FrpStatuesPage() {
  return (
    <ServicePage
      eyebrow="FRP and fibre statues"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: 'FRP & Fibre Statues', href: '/frp-statues' }]}
      titleLead="FRP and fibre statues,"
      titleAccent="made in Hyderabad."
      lede="FRP (fibreglass) gives you a big statue that is light, strong and costs less than bronze. Painted, gold, marble or bronze look."
      image="/images/ganesha-statue.jpg"
      imageAlt="Large white dancing Ganesha statue standing outdoors"
      imagePos="center"
      enquireAs="FRP statue"
      groups={[
        {
          id: 'frp',
          title: 'Where fibre works best.',
          items: [
            { img: '/images/monuments/ayyappa.jpg', alt: 'View of a gold finish Ayyappa statue in a temple courtyard', pos: 'center 30%', title: 'Large deity statues', body: 'Big idols for temple grounds and entrances, in full colour or gold finish.' },
            { img: '/images/royal-figure-finished.jpg', alt: 'Life-size royal figure with detailed ornaments', pos: 'center 20%', title: 'Life-size figures', body: 'Leaders, historic figures and family members for halls, showrooms and campuses.' },
            { img: '/images/work/cow-white.jpg', alt: 'Life-size white cow figure', pos: 'center 50%', title: 'Animals', body: 'Cows, horses, lions and elephants for parks, resorts and temples.' },
            { img: '/images/work/statue-green.jpg', alt: 'Full-size statue printed for a mould', pos: 'center 6%', title: 'Film and event sets', body: 'Full-size statues that a small team can carry and fix quickly.' },
            { img: '/images/work/relief-paint.jpg', alt: 'Temple relief panel being painted by hand', pos: 'center 40%', title: 'Murals and wall panels', body: 'Relief panels and arches, light enough to hang on a wall.' },
            { img: '/images/work/ambedkar-batch.jpg', alt: 'White statues of Dr. B. R. Ambedkar cast from one master', pos: 'center 45%', title: 'Many copies', body: 'One mould, as many equal copies as you need, for villages, schools or branches.' },
          ],
        },
      ]}
      stepsTitle="How an FRP statue is made."
      steps={[
        { img: '/images/explain/madhusudan-clay.webp', pos: 'center top', title: 'Sculpt and approve', body: 'We sculpt it on the computer. You see every side and approve it.' },
        { img: '/images/work/print-parts.jpg', pos: 'center 60%', title: 'Print the master', body: 'Our printers make a full-size master in parts, which we join and smooth.' },
        { img: '/images/work/goddess-face.jpg', pos: 'center 45%', title: 'Mould and lay the fibre', body: 'We take a mould from the master and build up layers of glass fibre and resin inside it.' },
        { img: '/images/hockey-player-statue.jpg', pos: 'center 30%', title: 'Join on a steel frame', body: 'Large statues are joined around an inner steel frame, with a base made for fixing.' },
        { img: '/videos/work/relief-paint.jpg', pos: 'center 40%', title: 'Paint and protect', body: 'Natural colour, gold, marble or bronze look, then a protective coat.' },
      ]}
      faqs={serviceFaqs['/frp-statues']}
      endSlot={<QuoteBox items={send} service="FRP statue" title="Ask for an FRP quote." waText="Hello VigrahaShala, I'd like a quote for an FRP / fibre statue. I'll send photos and the size here." />}
    >
      <Compare
        title="FRP or bronze?"
        lede="Both can be made from the same sculpt, so you can choose by budget and place."
        head={['FRP / fibre', 'Bronze']}
        rows={[
          ['Cost', 'Lower', 'Higher'],
          ['Weight', 'Light, easier to move and fix', 'Heavy, needs a strong base'],
          ['Look', 'Any colour, or a metal look', 'Real metal with a patina'],
          ['Outdoors', 'Good, repaint when the coat wears', 'Best, lasts for generations'],
          ['Choose it for', 'Big size on a budget, sets, many copies', 'Permanent monuments and memorials'],
        ]}
      />
    </ServicePage>
  );
}
