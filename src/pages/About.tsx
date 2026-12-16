import ClientsSection from "../components/ClientsSection";
import CTASection from "../components/CTASection";
import DirectorsSection from "../components/DirectorsSection";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";

function About() {
  return (
    <>
      <div 
        className="
          flex justify-center px-6 pt-12 pb-27 bg-position-[right_-100px_bottom_-100px] 
          bg-no-repeat bg-[url('/public/assets/bg-pattern-about-1-mobile-nav-1.svg')]
        "
      >
        <div className="grow max-w-277.5 flex flex-col gap-20">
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