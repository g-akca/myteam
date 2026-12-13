import CTASection from "../components/CTASection";
import FeaturesSection from "../components/FeaturesSection";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import TestimonialsSection from "../components/TestimonialsSection";
import { useMenu } from "../context/useMenu";

function Home() {
  const { openMenu } = useMenu();

  return (
    <div className="flex flex-col">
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
    </div>
  )
}

export default Home;