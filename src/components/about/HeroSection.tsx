function HeroSection() {
  return (
    <section 
      className="
        w-full flex flex-col gap-4 items-center text-center max-w-114.25 self-center
        tablet:gap-6
      "
    >
      <h1 className="font-bold text-[40px] leading-[100%] tablet:text-[64px] tablet:leading-[115%]">
        About
      </h1>

      <p className="font-semibold">
        We help companies build dynamic teams made up of top global talent. 
        Using our network of passionate professionals we drive innovation and deliver incredible outcomes. 
        Talented, diverse teams shape the best products and experiences. We’ll bring those teams to you.
      </p>
    </section>
  )
}

export default HeroSection;