import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import NewsSection from './components/NewsSection';
import RecruitmentSection from './components/RecruitmentSection';
import ContactSection from './components/ContactSection';
import QuoteSection from './components/QuoteSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <NewsSection />
      <RecruitmentSection />
      <ContactSection />
      <QuoteSection />
      <Footer />
    </div>
  );
}

export default App;