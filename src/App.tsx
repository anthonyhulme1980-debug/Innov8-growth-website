import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Services from '@/components/Services';
import AiAutomation from '@/components/AiAutomation';
import Reviews from '@/components/Reviews';
import AuditForm from '@/components/AuditForm';
import TrustStrip from '@/components/TrustStrip';
import Faq from '@/components/Faq';
import CtaBanner from '@/components/CtaBanner';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <AiAutomation />
        <Reviews />
        <AuditForm />
        <TrustStrip />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;