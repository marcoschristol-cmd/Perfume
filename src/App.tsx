import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CollectionSection } from './components/CollectionSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { TestimonialsAndCtaSection } from './components/TestimonialsAndCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#171614]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CollectionSection />
        <CraftsmanshipSection />
        <TestimonialsAndCtaSection />
      </main>
      <Footer />
    </div>
  );
}
