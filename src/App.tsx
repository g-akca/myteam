import { useState } from "react";
import CTASection from "./components/CTASection";
import FeaturesSection from "./components/FeaturesSection";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Menu from "./components/Menu";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="text-base leading-base text-white min-h-screen bg-teal-800 flex flex-col">
      <div 
        className="
          flex justify-center px-6 pt-12 pb-50 bg-bottom bg-no-repeat bg-[url('/public/assets/bg-pattern-home-2.svg')] 
          tablet:px-10 tablet:pt-16.25 tablet:pb-55 tablet:min-h-175 tablet:items-start desktop:py-18.25
          desktop:bg-[url('/assets/bg-pattern-home-1.svg'),url('/assets/bg-pattern-home-2.svg')]
          desktop:bg-position-[left_-100px_center,right_165px_bottom]
        "
      >
        <div className="grow max-w-277.5 flex flex-col gap-20 tablet:gap-28.75 desktop:gap-33.25">
          <Header openMenu={openMenu} />
          <HeroSection />
        </div>
      </div>

      <main className="flex flex-col">
        <FeaturesSection />
        <TestimonialsSection />
      </main>
      
      <CTASection />
      <Footer />

      {isMenuOpen && (
        <>
          <div className="z-30 fixed inset-0 bg-neutral-950 opacity-50 tablet:hidden" onClick={closeMenu} />

          <Menu closeMenu={closeMenu} />
        </>
      )}
    </div>
  )
}

export default App;