import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import GenerateSection from '@/components/GenerateSection';
import GalleryFooter from '@/components/GalleryFooter';

export default function Home() {
    return (
        <div className="min-h-screen bg-app-primary text-app-primary">
            <Navbar />

            <main className="bg-app-primary">
                <HeroCarousel />
                <GenerateSection />
            </main>

            <GalleryFooter />
        </div>
    );
}