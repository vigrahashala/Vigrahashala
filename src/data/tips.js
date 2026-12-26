// One short tip per page, shown by PopMessage.jsx. Pages not listed here show none.
// Keep every line true and in step with the answers in serviceFaqs.js.
const tips = {
  '/': { title: 'Have a photo? That is enough to start.', body: 'Send it with the size you want. We reply within one business day.', action: 'Send a photo', wa: 'Hello VigrahaShala, I have a photo and would like a price.' },
  '/services': { title: 'Not sure which service you need?', body: 'Tell us what you want made and we will suggest the best way to make it.', action: 'Ask us', wa: 'Hello VigrahaShala, I am not sure which service I need. I want to make:' },
  '/custom': { title: 'A statue of someone in your family?', body: 'Send the clearest photos you have. You approve the likeness before we make it.', action: 'Send photos', wa: 'Hello VigrahaShala, I would like a statue made from photos.' },
  '/bronze-statues': { title: 'Bronze or FRP?', body: 'Tell us the height and where it will stand. We will suggest the right one.', action: 'Ask which suits', wa: 'Hello VigrahaShala, should I choose bronze or FRP? The height and place are:' },
  '/frp-statues': { title: 'Need more than one?', body: 'We cast many copies from one mould, so each piece costs less as the number grows.', action: 'Ask for a price', wa: 'Hello VigrahaShala, I need copies of an FRP statue. The height and number are:' },
  '/temple-idols': { title: "Want a copy of your temple's idol?", body: 'We can scan it at the temple with light, without touching it.', action: 'Ask about an idol', wa: 'Hello VigrahaShala, I would like to ask about an idol.' },
  '/film-props': { title: 'Have a shoot date?', body: 'Tell us the date first and we plan around it. One clear picture is enough to start.', action: 'Send the date', wa: 'Hello VigrahaShala, I need film props. The shoot date is:' },
  '/3d-printing': { title: 'No 3D file?', body: 'We can make one from your photos or drawings, and then print it.', action: 'Ask about a print', wa: 'Hello VigrahaShala, I need a 3D print but have no 3D file.' },
  '/3d-scanning': { title: 'Too big to move?', body: 'We can scan idols, statues and film sets where they stand.', action: 'Ask for a scan', wa: 'Hello VigrahaShala, I need a 3D scan on site. The place and size are:' },
  '/moulds': { title: 'Only need 2 copies?', body: 'Small orders are fine. Tell us the size and the material.', action: 'Ask for a price', wa: 'Hello VigrahaShala, I need copies made. The size, material and number are:' },
  '/products': { title: 'Want another size or finish?', body: 'Tell us which piece you like. We reply within one business day.', action: 'Ask on WhatsApp', wa: 'Hello VigrahaShala, I would like to ask about a piece on your products page.' },
  '/about': { title: 'Want to visit the studio?', body: 'We are in Manikonda, Hyderabad. Please message or call before you come.', action: 'Plan a visit', wa: 'Hello VigrahaShala, I would like to visit your studio.' },
};

export function tipFor(pathname) {
  const path = pathname.replace(/\/$/, '') || '/';
  return tips[path] || (path.startsWith('/products/') ? tips['/products'] : null);
}
