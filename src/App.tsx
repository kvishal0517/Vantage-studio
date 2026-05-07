import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <Navbar />
      <main>
        <Hero />
        <div className="divider-line" />
        <Services />
        <div className="divider-line" />
        <Process />
        <div className="divider-line" />
        <Portfolio />
        <div className="divider-line" />
        <Industries />
        <div className="divider-line" />
        <Testimonials />
        <div className="divider-line" />
        <Pricing />
        <div className="divider-line" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
