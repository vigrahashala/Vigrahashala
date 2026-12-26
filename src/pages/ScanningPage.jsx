import ServicePage from '../components/ServicePage.jsx';
import QuoteBox from '../components/QuoteBox.jsx';
import { serviceFaqs } from '../data/serviceFaqs.js';
import { getService } from '../data/services.js';

const scales = [
  { name: 'Small pieces', where: 'At our studio', body: 'Idols, figurines, jewellery, carvings and artefacts you can bring to us.' },
  { name: 'People & busts', where: 'At our studio', body: 'Faces, heads and full figures for busts, statues, figurines and film doubles.' },
  { name: 'Temple idols & pillars', where: 'On site', body: 'Idols, carved pillars and panels in temples that cannot be moved. We come to you.' },
  { name: 'Large-scale scanning', where: 'On site', body: 'Monuments, statues, façades and whole sets, captured in sections and joined into one model.' },
];

const align = [
  { title: 'Many scans, one model', body: 'A statue is captured in many overlapping scans: front, back, top and under the arms, each close enough for fine detail.' },
  { title: 'Our own auto-align tool', body: 'Our in-house tool fits all the scans together in one step, matching shape and colour, so seams do not drift or double.' },
  { title: 'Checked against the real piece', body: 'We measure the real piece at fixed points and check the model against those numbers before it is used.' },
  { title: 'Already have scans?', body: 'Send scans made by anyone, with any scanner. We align them, review them and tell you what is missing.' },
];

const outputs = [
  { name: 'Clean 3D file', body: 'Aligned, cleaned and made watertight. STL or OBJ, ready for your designer, VFX artist or printer.' },
  { name: 'Repaired model', body: 'Broken, worn or missing parts rebuilt digitally by sculptors who know the iconography.' },
  { name: 'Resized & ready', body: 'Scaled to any size, split into printable parts, with base and fixings added.' },
  { name: 'Made for you', body: 'Printed, moulded or cast in bronze, brass or FRP in our own workshop, then finished by hand.' },
];

const send = [
  'What the object is, with a few photos',
  'Its rough size',
  'Where it is (our studio, or the address for on-site work)',
  'What you want to do with the scan',
  'When you need it',
];

export default function ScanningPage() {
  return (
    <ServicePage
      eyebrow="3D Scanning"
      breadcrumb={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: '3D Scanning', href: '/3d-scanning' }]}
      heroVideo="/videos/scan-hanuman.mp4"
      titleLead="Capture it once."
      titleAccent="Recreate it at any size."
      lede={getService('3d-scanning').lede}
      image="/images/work/scan-hanuman.jpg"
      imageAlt="3D scanning a temple Hanuman idol with EinScan Pro HD"
      imagePos="center 40%"
      enquireAs="3D scanning"
      stats={[
        { n: 'HD', label: 'EinScan Pro HD handheld scanner, with colour' },
        { n: '5 years', label: 'of scanning idols, people and props' },
        { n: '100s', label: 'of models made from our scan data' },
        { n: 'Auto-align', label: 'our own tool joins scans exactly' },
      ]}
      groups={[
        {
          id: 'services',
          title: "Scanning with a sculptor's eye.",
          items: getService('3d-scanning').offers,
        },
      ]}
      reel={[
        { src: '/videos/work/scan-hand.mp4', title: 'Scanning a temple Hanuman' },
        { src: '/videos/work/scan-arm.mp4', title: 'Close passes for fine detail' },
        { src: '/videos/work/scan-mace.mp4', title: 'The mace, scanned on site' },
        { src: '/videos/work/scan-clay-man.mp4', title: 'A clay statue, captured' },
        { src: '/videos/work/scan-clay-bust.mp4', title: 'A clay bust, captured' },
      ]}
      reelTitle="Scanning on site."
      reelLede="Real scanning work: a temple Hanuman and clay statues."
      galleryTitle="From our scan library"
      galleryLede="Raw scans of temple work, before clean-up."
      gallery={[
        { src: '/images/work/scan-krishna.jpg', title: 'Krishna idol, scanned' },
        { src: '/images/work/scan-lion.jpg', title: 'Lion medallion, scanned' },
        { src: '/images/work/scan-buddha.jpg', title: 'Seated Buddha panel, scanned' },
        { src: '/images/work/scan-prop.jpg', title: 'Carved border panels, scanned' },
      ]}
      explainer={{ kind: 'scanning', title: 'How 3D scanning works.', img: '/images/explain/buddha.webp' }}
      stepsTitle="How we work."
      steps={[
        { img: '/videos/work/scan-clay-man.jpg', pos: 'center top', title: 'Tell us the object', body: 'Size, location and what you want to do with the scan.' },
        { img: '/images/work/scan-hanuman.jpg', pos: 'center 50%', title: 'Scan', body: 'At our studio, or on site for large or immovable pieces.' },
        { img: '/videos/work/sculpt-screen.jpg', pos: 'center 55%', title: 'Align & clean', body: 'Our auto-align tool joins the scans; our sculptors clean and rebuild the model.' },
        { img: '/images/kartikeya-studio.jpg', pos: 'center 45%', title: 'Deliver or produce', body: 'Receive the files, or let us print, mould or cast the reproduction.' },
      ]}
      faqs={serviceFaqs['/3d-scanning']}
      ctaTitle="Send us what you want scanned."
      endSlot={<QuoteBox items={send} service="3D scanning" title="Send us what you want scanned." waText="Hello VigrahaShala, I'd like a quote for 3D scanning. I'll send photos here." />}
    >
      <section className="section on-paper">
        <div className="wrap">
          <div className="section-head">
            <h2>Why our scans line up exactly.</h2>
            <p>A scan is only useful if every part fits. Five years and hundreds of scanned models taught us how.</p>
          </div>
          <ol className="align-grid">
            {align.map((a, i) => <li key={a.title}><span className="n">{i + 1}</span><h3>{a.title}</h3><p>{a.body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>From a pendant to a monument.</h2></div>
          <ul className="scales-grid">
            {scales.map((s, i) => (
              <li key={s.name}>
                <span className="size-mark" aria-hidden="true"><i style={{ '--s': 0.35 + i * 0.2 }} /></span>
                <span className={`where${s.where === 'On site' ? ' site' : ''}`}>{s.where}</span>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section on-paper">
        <div className="wrap">
          <div className="section-head"><h2>Just the file, or the finished piece.</h2></div>
          <ol className="outputs-grid">
            {outputs.map((o, i) => (
              <li key={o.name}>
                <span className="step">{String(i + 1).padStart(2, '0')}</span>
                <h3>{o.name}</h3>
                <p>{o.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </ServicePage>
  );
}
