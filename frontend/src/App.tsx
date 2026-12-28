import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { About } from './components/About';
import { Products } from './components/Products';
import { PackedPouches } from './components/PackedPouches';
import { Wholesale } from './components/Wholesale';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-charcoal overflow-x-clip">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <MarqueeStrip />
          <About />
          <Products />
          <PackedPouches />
          <Wholesale />
          <WhyChooseUs />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
};

export default App;
