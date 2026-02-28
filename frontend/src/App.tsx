import { Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdminLogin } from './pages/AdminLogin';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AuthGuard } from './components/auth/AuthGuard';

// Landing Page assembled as a named component
const LandingPage = () => (
  <HelmetProvider>
    <Helmet>
      <title>Maulana Laundry | Jasa Laundry Premium Cepat &amp; Terpercaya</title>
      <meta name="description" content="Maulana Laundry — jasa laundry premium dengan layanan cuci, setrika, dan antar jemput. Bersih, wangi, rapi dalam 24 jam. Melayani Bogor dan sekitarnya." />
      <meta name="keywords" content="laundry bogor, cuci pakaian, jasa laundry, laundry murah, cuci kiloan, antar jemput laundry" />
      <meta property="og:title" content="Maulana Laundry | Jasa Laundry Premium" />
      <meta property="og:description" content="Laundry bersih, cepat, dan terpercaya. Selesai dalam 24 jam!" />
      <meta property="og:type" content="website" />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    </Helmet>

    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  </HelmetProvider>
);

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected admin routes */}
      <Route element={<AuthGuard />}>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminLayout />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
