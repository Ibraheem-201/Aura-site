
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import GallerySection from './components/GallerySection';
import SpecsSection from './components/SpecsSection';
import ConciergeSection from './components/ConciergeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-gray-300 font-sans antialiased">
      <Header />
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <div id="features">
          <FeaturesSection />
        </div>
        <div id="gallery">
          <GallerySection />
        </div>
        <div id="specs">
          <SpecsSection />
        </div>
        <div id="concierge">
          <ConciergeSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
