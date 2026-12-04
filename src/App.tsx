import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { TechSafetySection } from './components/TechSafetySection';
import { InteractiveLabSection } from './components/InteractiveLabSection';
import { BlogSeoSection } from './components/BlogSeoSection';
import { ComparisonAndFaqSection } from './components/ComparisonAndFaqSection';
import { FooterAndModals } from './components/FooterAndModals';

export default function App() {
  const [selectedColors, setSelectedColors] = useState<Record<'premium' | 'exclusive', string>>({
    premium: 'hitam',
    exclusive: 'burgundy',
  });

  const handleSelectColor = (seriesId: 'premium' | 'exclusive', colorId: string) => {
    setSelectedColors((prev) => ({
      ...prev,
      [seriesId]: colorId,
    }));
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F1F5F9]">
      <Navbar />
      <main>
        <HeroSection />
        <ProductCatalogSection
          selectedColors={selectedColors}
          onSelectColor={handleSelectColor}
        />
        <TechSafetySection />
        <InteractiveLabSection />
        <BlogSeoSection />
        <ComparisonAndFaqSection />
      </main>
      <FooterAndModals />
    </div>
  );
}
