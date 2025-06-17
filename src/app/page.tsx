import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import FinalSection from './components/FinalSection';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';

export default function Home() {
  return (
    <div className="snap-y snap-mandatory h-screen w-screen overflow-scroll scroll-smooth">
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ContactSection />
      <FinalSection />
    </div>
  );
}
