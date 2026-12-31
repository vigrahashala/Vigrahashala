import { Link, Route, Routes } from 'react-router-dom';
import Frame from './ui/Frame.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';

const Lost = () => <div className="wrap page-top lost"><h1>This page isn't here</h1><Link className="btn red" to="/">Go to the home page</Link></div>;

export default function App() {
  return (
    <Routes><Route element={<Frame />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="services" element={<Services />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<Lost />} />
    </Route></Routes>
  );
}
