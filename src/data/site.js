// Business details, menu and page titles. Change them here and every page picks it up.
export const site = {
  name: 'VigrahaShala',
  url: 'https://www.vigrahashala.com',
  phone: '+91 63042 76311',
  tel: '+916304276311',
  whatsapp: '916304276311',
  email: 'sales@vigrahashala.com',
  address: ['Opp. Govt School, Manikonda Post-Office Road', 'Manikonda, Hyderabad', 'Telangana 500089'],
  map: 'https://maps.google.com/?q=Manikonda+Post+Office+Road+Manikonda+Hyderabad+500089',
  instagram: 'https://www.instagram.com/vigrahashala_services',
};

export const whatsapp = (text = 'Hello VigrahaShala, I have an enquiry.') => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const email = (subject, body) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

export const pages = [
  { path: '/', label: 'Home', title: 'VigrahaShala | Statues, idols and 3D printing in Hyderabad', about: 'We scan, sculpt, 3D print and cast statues, idols, film props and trophies in Hyderabad, from 6 inches to 100 ft.' },
  { path: '/about', label: 'About', title: 'About us | VigrahaShala, Hyderabad', about: 'A sculpture and 3D printing studio in Manikonda, Hyderabad: 100+ FDM printers, 15 resin printers and hand finishing.' },
  { path: '/services', label: 'Services', title: 'Services: statues, film props, 3D printing, scanning, moulds | VigrahaShala', about: 'Statues and idols, film props, 3D printing, 3D scanning, and moulds and casting. One studio, from idea to finished piece.' },
  { path: '/gallery', label: 'Gallery', title: 'Gallery of statues, prints and scans | VigrahaShala', about: 'Bronze monuments, printed statues, 3D scans, props and gifts made by VigrahaShala.' },
  { path: '/contact', label: 'Contact us', title: 'Contact VigrahaShala | Manikonda, Hyderabad', about: 'WhatsApp, call or visit us in Manikonda, Hyderabad. Send a photo and we will tell you how we would make it.' },
];

export const team = [
  { name: 'Kesava Rao Goli', role: 'Founder & Director', photo: '/images/founder-kesava.webp' },
  { name: 'Renuka Sela', role: 'Co-founder & Director' },
  { name: 'Saikumar Yadav', role: 'Production Coordinator' },
];

export const clients = ['Hombale Films', 'Mythri Movie Makers', 'Nizam Studios', 'Ravindrachari', 'Burra Prasad', 'Sampath Reddy', 'Ramana Reddy', 'Gangadhar Acharya', 'Satyanarayana Pendota'];
