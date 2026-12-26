import CircuitBackground from './components/CircuitBackground';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SmoothScroll from './components/SmoothScroll';
import WhyUs from './components/WhyUs';
import Team from './components/Team';
import CaseStudies from './components/CaseStudies';
import TeamPhoto from './components/TeamPhoto';
import Footer from './components/Footer';

export default function App() {
  return (
    <SmoothScroll>
      <IntroOverlay>
        <CircuitBackground />
      </IntroOverlay>
      <div className="relative z-10 min-w-0">
        <Navbar />
        <main>
          <Hero />
          <WhyUs />
          <Team />
          <CaseStudies />
          <TeamPhoto />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
