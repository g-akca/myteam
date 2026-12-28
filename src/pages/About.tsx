import ClientsSection from "../components/about/ClientsSection";
import CTASection from "../components/shared/CTASection";
import DirectorsSection from "../components/about/DirectorsSection";
import Header from "../components/layout/Header";
import HeroSection from "../components/about/HeroSection";

function About() {
  return (
    <>
      <div 
        className="
          flex justify-center px-6 pt-12 pb-27 bg-position-[right_-100px_bottom_-100px] 
          bg-no-repeat bg-[url('/public/assets/bg-pattern-about-1-mobile-nav-1.svg')] 
          tablet:px-10 tablet:pt-16.25 tablet:pb-23.5 tablet:bg-position-[right_-100px_bottom]
          desktop:pt-18.25 desktop:pb-30
        "
      >
        <div className="grow max-w-277.5 flex flex-col gap-20 tablet:gap-28.75 desktop:gap-31">
          <Header />
          <HeroSection />
        </div>
      </div>

      <main className="flex flex-col">
        <DirectorsSection />
        <ClientsSection />
      </main>
      
      <CTASection />
    </>
  )
}

export default About;