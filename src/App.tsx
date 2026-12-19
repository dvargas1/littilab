import { useState } from "react";
import { PaperGrainOverlay } from "./components/BrandMark";
import { Navbar } from "./components/Navbar";
import { HeroEncontro } from "./components/HeroEncontro";
import { WorkbenchSection } from "./components/WorkbenchSection";
import { OriginScrollSection } from "./components/OriginScrollSection";
import { ShowcaseSection } from "./components/ShowcaseSection";
import { CreationStudioSection } from "./components/CreationStudioSection";
import { Footer } from "./components/Footer";
import type { ShowcaseCategory, ShowcaseProject } from "./data/littiData";

export function App() {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>("Tudo");
  const [prefillData, setPrefillData] = useState<{
    occasion: string;
    universe: string;
    mood: string;
    prompt: string;
    projectTitle?: string;
    timestamp: number;
  } | null>(null);

  const handlePrefillIdea = (
    prefill: ShowcaseProject["prefill"],
    projectTitle: string
  ) => {
    setPrefillData({
      ...prefill,
      projectTitle,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="relative min-h-screen bg-[#FFF8F2] text-[#48105B]">
      {/* Tactile SVG Paper Grain */}
      <PaperGrainOverlay />

      {/* Minimalist Floating Top Navigation */}
      <Navbar />

      <main>
        {/* 1. Kinetic Editorial Hero — "O Encontro" */}
        <HeroEncontro onSelectCategory={setActiveCategory} />

        {/* 2. Interactive Drag & Play Workbench — "Mesa de Ateliê" */}
        <WorkbenchSection />

        {/* 3. Living Scroll Story — "A Papelitti é a origem, não um molde" */}
        <OriginScrollSection />

        {/* 4. Editorial Showcase + Slide-over Drawer — "Universo de Possibilidades" */}
        <ShowcaseSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onPrefillIdea={handlePrefillIdea}
        />

        {/* 5. Live Creation Sheet — "Vamos dar uma forma só sua à ideia?" */}
        <CreationStudioSection prefillData={prefillData} />
      </main>

      {/* Editorial Footer */}
      <Footer onSelectCategory={setActiveCategory} />
    </div>
  );
}

export default App;
