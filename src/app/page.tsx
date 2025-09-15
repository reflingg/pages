import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import GenerateSection from '@/components/GenerateSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-app-primary text-app-primary transition-all duration-300">
      <Navbar />

      <main className="bg-app-primary">
        <HeroCarousel />
        <GenerateSection />
        {/* Gallery heading below the Generate section, left-aligned like 'Generate' */}
        <section className="w-full py-4 px-4 sm:px-6 lg:px-8 bg-app-secondary text-app-primary">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-app-primary">Gallery</h2>
          </div>
        </section>
        <FooterSection />
      </main>
    </div>
  );
}