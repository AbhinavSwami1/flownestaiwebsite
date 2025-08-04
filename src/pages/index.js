import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import AuroraBackground from '../components/AuroraBackground';
import HeroSection from '../components/HeroSection';
import ServicesGrid from '../components/ServicesGrid';
import Pricing from '../components/Pricing';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import ChatBubble from '../components/ChatBubble';

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, []);

  return (
    <>
      <Navbar />
      <AuroraBackground />
      <HeroSection />

      {/* ❌ Remove the duplicate dashboard button here */}
      {/* 
      {isLoggedIn && (
        <div style={{ textAlign: 'center', margin: '20px' }}>
          <a href="/dashboard" style={{
            padding: '12px 24px',
            borderRadius: '10px',
            background: '#64FFDA',
            color: '#0a192f',
            textDecoration: 'none',
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(0, 255, 200, 0.3)'
          }}>
            🚀 Go to Your Dashboard
          </a>
        </div>
      )}
      */}

      <ServicesGrid />
      <Pricing />
      <HowItWorks />
      <Testimonials />
      <ContactForm />
      <Footer />
      <ChatBubble />
    </>
  );
}