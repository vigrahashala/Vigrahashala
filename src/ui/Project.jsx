import { useEffect, useRef, useState } from 'react';
import { email, site, whatsapp } from '../data/site.js';
import { custom, services } from '../data/services.js';
import { Icon } from './bits.jsx';
import { subject, useTopic } from './contact.jsx';

const choices = [...services, custom];
const blank = { name: '', phone: '', mail: '', place: '', idea: '' };

// What the visitor wants made. The WhatsApp and email links carry it as a message.
// need is the title of the chosen service.
export function useProject() {
  const [need, setNeed] = useState(services[0].title);
  const [about, setAbout] = useState(blank);
  const set = (e) => setAbout({ ...about, [e.target.name]: e.target.value });
  const picked = choices.find((s) => need === s.title);
  const v = Object.fromEntries(Object.entries(about).map(([k, t]) => [k, t.trim()]));
  const text = [`Hello VigrahaShala${v.name && `, I'm ${v.name}`}.`, `I need: ${need}`, v.idea, v.place && `Place: ${v.place}`, v.phone && `Phone: ${v.phone}`, v.mail && `Email: ${v.mail}`].filter(Boolean).join('\n');
  return { need, setNeed, picked, about, set, text, chat: whatsapp(text), mail: email(subject(need), text) };
}

// There is no server: the page writes the message and opens it in WhatsApp or email, where the visitor presses send.
export function ProjectForm({ project }) {
  const { need, setNeed, picked, about, set, chat, mail } = project;
  const [sent, setSent] = useState('');
  const send = (e) => {
    e.preventDefault();
    const by = e.nativeEvent.submitter?.value === 'email' ? 'email' : 'whatsapp';
    if (by === 'email') window.location.href = mail; else window.open(chat, '_blank', 'noopener,noreferrer');
    setSent(by);
  };
  return (
    <form onSubmit={send}>
      <fieldset><legend>What do you need?</legend>
        <div className="picks">{choices.map((s) => <label key={s.id}><input type="radio" name="service" value={s.title} checked={picked === s} onChange={() => setNeed(s.title)} /><img src={s.poster} alt="" /><span>{s.title}</span></label>)}</div>
      </fieldset>
      <div className="pair">
        <label>Your name<input name="name" autoComplete="name" required value={about.name} onChange={set} /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required pattern="[0-9+\(\)\-\s]{8,18}" title="A phone number with 8 or more digits" value={about.phone} onChange={set} /></label>
        <label>Email (optional)<input name="mail" type="email" autoComplete="email" value={about.mail} onChange={set} /></label>
        <label>Place (optional)<input name="place" autoComplete="address-level2" placeholder="City or area" value={about.place} onChange={set} /></label>
      </div>
      <label>Service
        <select name="kind" value={need} onChange={(e) => setNeed(e.target.value)}>
          {choices.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
        </select>
      </label>
      <label>Your idea<textarea name="idea" rows="3" required placeholder={picked === custom ? 'Tell us what you have in mind' : 'Who or what, how tall, and by when'} value={about.idea} onChange={set} /></label>
      <div className="send">
        <button className="btn red" type="submit" value="whatsapp"><Icon name="whatsapp" />Send on WhatsApp</button>
        <button className="btn line" type="submit" value="email"><Icon name="mail" />Send by email</button>
      </div>
      <p role="status">
        {sent === 'whatsapp' && <>Your message is ready in WhatsApp. Press send there. <a href={chat} target="_blank" rel="noopener noreferrer">Open it again</a></>}
        {sent === 'email' && <>Your message is ready in your email app. Press send there. If nothing opened, write to {site.email}.</>}
      </p>
    </form>
  );
}

const OPEN = 'start-project';
export const StartProject = () => <button type="button" className="btn red" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(OPEN))}>Start a project<Icon name="arrow" /></button>;

// The pop-up that "Start a project" opens. It is on every page, once.
export function ProjectPopup() {
  const box = useRef(null);
  const project = useProject();
  const topic = useTopic();
  const now = useRef(topic);
  now.current = topic;
  const { setNeed } = project;
  useEffect(() => {
    const open = () => { if (now.current) setNeed(now.current.title); if (!box.current.open) box.current.showModal(); };
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, [setNeed]);
  return (
    <dialog ref={box} className="popup" aria-labelledby="popup-title" onPointerDown={(e) => e.target === box.current && box.current.close()}>
      <div className="popup-in">
        <h2 id="popup-title" tabIndex={-1} autoFocus>Start a project</h2>
        <button type="button" className="round" aria-label="Close" onClick={() => box.current.close()}><Icon name="close" /></button>
        <ProjectForm project={project} />
      </div>
    </dialog>
  );
}
