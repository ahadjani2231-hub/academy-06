import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Programs from '@/components/Programs';
import Teachers from '@/components/Teachers';
import Stats from '@/components/Stats';
import Results from '@/components/Results';
import AdmissionBanner from '@/components/AdmissionBanner';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <Teachers />
        <Stats />
        <Results />
        <AdmissionBanner />
      </main>
      <Footer />
    </div>
  );
}
