import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import PopMessage from './components/PopMessage.jsx';
import BackToTop from './components/BackToTop.jsx';
import ContactChooser from './components/ContactChooser.jsx';
import SeoHead from './components/SeoHead.jsx';
import { showProducts } from './data/site.js';
import { getSeoForPath } from './data/seo.js';
import { useMotion } from './utils/motion.js';

import HomePage from './pages/HomePage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import CustomPage from './pages/CustomPage.jsx';
import FilmPropsPage from './pages/FilmPropsPage.jsx';
import PrintingPage from './pages/PrintingPage.jsx';
import ScanningPage from './pages/ScanningPage.jsx';
import MouldsPage from './pages/MouldsPage.jsx';
import BronzeStatuesPage from './pages/BronzeStatuesPage.jsx';
import FrpStatuesPage from './pages/FrpStatuesPage.jsx';
import TempleIdolsPage from './pages/TempleIdolsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import TermsPage from './pages/TermsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import EnquiryPage from './pages/EnquiryPage.jsx';

export default function App() {
  const { pathname } = useLocation();
  const seo = getSeoForPath(pathname);

  useEffect(() => {
    // Links such as /services#moulds open at that section; everything else opens at the top.
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  useMotion(pathname);

  return (
    <>
      <SeoHead
        title={seo.title}
        description={seo.description}
        path={seo.path}
        image={seo.image}
        noindex={Boolean(seo.noindex)}
      />
      <TopBar />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/custom" element={<CustomPage />} />
          <Route path="/film-props" element={<FilmPropsPage />} />
          <Route path="/3d-printing" element={<PrintingPage />} />
          <Route path="/3d-scanning" element={<ScanningPage />} />
          <Route path="/moulds" element={<MouldsPage />} />
          <Route path="/bronze-statues" element={<BronzeStatuesPage />} />
          <Route path="/frp-statues" element={<FrpStatuesPage />} />
          <Route path="/temple-idols" element={<TempleIdolsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {showProducts && (
            <>
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:category" element={<ProductsPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/enquiry" element={<EnquiryPage />} />
            </>
          )}

          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <PopMessage />
      <BackToTop />
      <WhatsAppFloat />
      <ContactChooser />
    </>
  );
}
