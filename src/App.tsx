import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CursorGlow } from './components/CursorGlow';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { Home } from './pages/Home';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsAndConditions } from './pages/TermsAndConditions';
import { ToolsPage } from './pages/ToolsPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
      <div className="app flex flex-col min-h-screen w-full overflow-x-clip">
        <CursorGlow />

        {/* Architectural Grid & Radial Mesh Background */}
        <div className="bg-animation fixed inset-0 -z-20 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-linear-to-b from-slate-50 via-white to-slate-100 dark:from-[#060913] dark:via-[#0a0f1e] dark:to-[#060913] transition-colors duration-300" />
          <div
            className="absolute inset-0 opacity-60 dark:opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.16), transparent), radial-gradient(ellipse 60% 40% at 85% 20%, rgba(14,165,233,0.09), transparent)',
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.045)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

          {/* Subtle ambient nodes (desktop only for peak mobile FPS) */}
          <div className="floating-shapes absolute inset-0 opacity-30 dark:opacity-15 max-md:hidden">
            <div className="shape-float absolute w-[360px] h-[360px] bg-primary/15 rounded-full blur-3xl top-1/5 left-1/5" />
            <div className="shape-float shape-delay-2 absolute w-[320px] h-[320px] bg-secondary/15 rounded-full blur-3xl top-1/2 right-1/5" />
          </div>
        </div>

        <Header scrolled={scrolled} />
        <ScrollToTop />

        <main className="relative z-10 flex flex-col flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
            <Route path="/proyectos" element={<ProjectsPage />} />
            <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
            <Route path="/nosotros" element={<AboutPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/preguntas-frecuentes" element={<FaqPage />} />
            <Route path="/recursos" element={<ResourcesPage />} />
            <Route path="/recursos/:slug" element={<GuideDetailPage />} />
            <Route path="/herramientas" element={<ToolsPage />} />
            <Route path="/privacidad" element={<PrivacyPolicy />} />
            <Route path="/terminos" element={<TermsAndConditions />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingActions />
      </div>
  );
};

export default App;
