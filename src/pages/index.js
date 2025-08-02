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
  return (
    <>
      <Navbar />
      <AuroraBackground />
      <HeroSection />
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