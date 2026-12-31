import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { site } from '../data/site.js';
import { services } from '../data/services.js';
import { Clip, Icon, Rise, Words } from '../ui/bits.jsx';
import { EmailLink } from '../ui/contact.jsx';
import { ProjectForm, useProject } from '../ui/Project.jsx';

export default function Contact() {
  const project = useProject();
  const { need, setNeed, picked, text, chat } = project;
  // "Get a quote" pressed on a service brings its name along: /contact?about=3d-printing
  const [params] = useSearchParams();
  const about = params.get('about');
  useEffect(() => { const s = services.find((x) => x.id === about); if (s) setNeed(s.title); }, [about, setNeed]);
  const film = picked.wide || { src: picked.video, poster: picked.poster, pos: picked.pos };
  return (
    <>
      <section className="talk-top">
        <div className="talk-film" key={picked.id} aria-hidden="true"><Clip src={film.src} poster={film.poster} pos={film.pos} /></div>
        <div className="wrap contact">
          <div>
            <h1><Words text="Tell us what to make" /></h1>
            <Rise className="chat" data-tilt aria-hidden="true">
              <p className="chat-who"><img src="/brand/logo-mark-240.png" alt="" width="240" height="219" /><b>VigrahaShala</b></p>
              <div className="bubble" key={picked.id}><img src={picked.poster} alt="" style={{ objectPosition: picked.pos }} />
                <p>{text.split('\n').map((l, i) => <span key={i}>{l}</span>)}{!project.about.idea.trim() && <i className="dots"><i /><i /><i /></i>}</p></div>
            </Rise>
            <Rise as="ul" className="ways">
              <li data-tilt><a href={`tel:${site.tel}`}><i className="tile"><Icon name="phone" size={24} /></i><span><strong>Call</strong>{site.phone}</span></a></li>
              <li data-tilt><EmailLink about={need} body={text}><i className="tile"><Icon name="mail" size={24} /></i><span><strong>Email</strong>{site.email}</span></EmailLink></li>
              <li data-tilt><a href={chat} target="_blank" rel="noopener noreferrer"><i className="tile"><Icon name="whatsapp" size={24} /></i><span><strong>WhatsApp</strong>Send photos and files</span></a></li>
              <li data-tilt><a href={site.instagram} target="_blank" rel="noopener noreferrer"><i className="tile"><Icon name="instagram" size={24} /></i><span><strong>Instagram</strong>See new work</span></a></li>
            </Rise>
          </div>
          <Rise className="panel-form"><ProjectForm project={project} /></Rise>
        </div>
      </section>
      <section className="wrap visit">
        <Rise className="visit-in" data-tilt>
          <Clip src="/videos/farm-studio.mp4" poster="/images/work/farm-wide.jpg" />
          <div><h2>Come and see it made</h2><address>{site.address.map((l) => <span key={l}>{l}</span>)}</address>
            <a className="btn red" href={site.map} target="_blank" rel="noopener noreferrer"><Icon name="pin" />Get directions</a></div>
        </Rise>
      </section>
    </>
  );
}
