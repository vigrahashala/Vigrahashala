import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import FarmExplainer from '../components/FarmExplainer.jsx';
import Testimonials from '../components/Testimonials.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';
import { getService } from '../data/services.js';

const finishes = [
  { img: '/images/royal-figure-wip.jpg', alt: 'Raw 3D printed royal figure assembled from sections', name: 'Raw print', body: 'Parts as they come off the printers, supports removed. For your own team to finish, or to test fit and scale.' },
  { img: '/images/work/statue-white.jpg', alt: 'Sanded and primed white statue ready to paint', name: 'Ready to paint', body: 'Joined, sanded, filled and primed, with seams and print lines removed.' },
  { img: '/images/royal-figure-finished.jpg', alt: 'Fully hand-painted and finished monumental royal figure', name: 'Fully finished', body: 'Painted by hand, with patina, metallic or gold finishes and a protective coat.' },
];

const send = [
  'Your 3D file (STL or OBJ), or photos and drawings if you have no file',
  'The height or size you want',
  'How many pieces',
  'Raw, ready to paint or fully finished',
  'When you need it, and the delivery city',
];

export default function PrintingPage() {
  return (
    <ServicePage
      eyebrow="3D Printing"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: '3D Printing', href: '/3d-printing' }]}
      heroVideo="/videos/farm-studio.mp4"
      titleLead="From a file to a finished piece,"
      titleAccent="at any size."
      lede={getService('3d-printing').lede}
      image="/images/work/farm-wide.jpg"
      imageAlt="VigrahaShala 100+ printer FDM and resin 3D printing farm in Hyderabad"
      imagePos="center 40%"
      enquireAs="3D printing"
      stats={[
        { n: '100+', label: 'FDM printers in our own farm' },
        { n: '15', label: 'resin printers for fine detail' },
        { n: '4+ years', label: 'of daily production printing' },
        { n: 'Day & night', label: 'the farm prints round the clock' },
      ]}
      groups={[
        {
          id: 'sizes',
          title: 'Large to small, we print it all.',
          items: getService('3d-printing').offers,
        },
      ]}
      reel={[
        { src: '/videos/work/farm-1.mp4', title: 'Printers at work' },
        { src: '/videos/work/farm-3.mp4', title: 'A large part printing' },
        { src: '/videos/work/farm-2.mp4', title: 'Many parts at once' },
        { src: '/videos/work/print-purple.mp4', title: 'Small pieces, in colour' },
        { src: '/videos/work/print-assembly.mp4', title: 'Joining a big statue' },
      ]}
      reelLede="From our print farm in Hyderabad."
      galleryTitle="From the print farm"
      gallery={[
        { src: '/images/work/print-parts.jpg', title: 'Parts of two statues, ready to join' },
        { src: '/images/adi-shankaracharya-3d-print.jpg', title: 'Adi Shankaracharya, straight off the printers' },
        { src: '/images/hockey-player-statue.jpg', title: 'Life-size sports statue, printed and joined' },
        { src: '/images/work/bust-print.jpg', title: 'Bust parts, printed and test-fitted' },
      ]}
      stepsTitle="How we work."
      stepsLede="Simple steps, and you know where your job is at every stage."
      steps={[
        { img: '/images/work/model-file.jpg', pos: 'center 40%', title: 'Send your file or idea', body: 'A 3D file, a photo or a sketch, with the size and finish you want. No file? We make the 3D model for you.' },
        { img: '/images/work/print-colour-tall.jpg', pos: 'center 35%', title: 'Check, plan & quote', body: 'We repair the file and plan every part to fit our printers. Each colour here is one printed part.' },
        { img: '/images/work/farm-bench.jpg', pos: 'center 50%', title: 'Print', body: 'Every part goes to the right printer, and all of them print at the same time.' },
        { img: '/images/work/ambedkar-gold-mini.jpg', pos: 'center 40%', title: 'Finish & deliver', body: 'Parts are glued and pinned, seams filled and sanded, then primed and painted. Packed in foam and wooden crates and delivered by our own team.' },
      ]}
      faqs={serviceFaqs['/3d-printing']}
      ctaTitle="Send us your file."
      endSlot={<QuoteBox items={send} service="3D printing" title="Send us your file." waText="Hello VigrahaShala, I'd like a quote for 3D printing. I'll send my file / photos here." />}
    >
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What is a print farm?</h2>
            <p>A room full of 3D printers working together. We cut a big statue into parts, and every printer prints its own part at the same time. Our own software plans the parts, sends them to free printers and watches every print on camera.</p>
          </div>
          <FarmExplainer />
        </div>
      </section>

      <section className="section on-paper">
        <div className="wrap two-col">
          <div>
            <h2>Why we are fast.</h2>
            <ul className="points">
              <li><b>100+ printers at once.</b> Your parts print side by side, not one after another.</li>
              <li><b>Parts planned to fit.</b> Our own tools cut the model to suit each printer, so nothing waits.</li>
              <li><b>Day and night.</b> The farm keeps printing after hours and on holidays.</li>
              <li><b>Finishing in the same building.</b> Parts go straight from the printer to our finishing team.</li>
            </ul>
          </div>
          <div>
            <h2>How we make sure of quality.</h2>
            <ul className="points">
              <li><b>File check first.</b> Holes, thin walls and errors are fixed before printing.</li>
              <li><b>The right printer for each part.</b> FDM for size and strength, resin for faces and fine detail.</li>
              <li><b>Every print watched.</b> Each printer has a camera; a failed print is caught and printed again.</li>
              <li><b>Test-fitted and checked.</b> Parts are fitted, joined and checked against your model before delivery.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Take it raw, or ready to display.</h2></div>
          <ol className="finishes">
            {finishes.map((f) => (
              <li key={f.name}>
                <figure className="frame"><img src={f.img} alt={f.alt} width="800" height="600" loading="lazy" decoding="async" /></figure>
                <h3>{f.name}</h3>
                <p>{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />

      <section className="section-tight on-paper">
        <div className="wrap tools-band">
          <div>
            <h2>Tools for 3D printing</h2>
            <p>Scale, cut and prepare models, make moulds and convert CAD files with the tools we use in our own print farm.</p>
          </div>
          <a className="btn btn-ghost" href="https://printfarmlink.com" target="_blank" rel="noopener noreferrer">
            Open PrintFarmLink
          </a>
        </div>
      </section>
    </ServicePage>
  );
}
