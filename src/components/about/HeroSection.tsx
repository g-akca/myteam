function HeroSection() {
  return (
    <section 
      className="
        w-full flex flex-col gap-4 items-center text-center max-w-114.25 self-center tablet:gap-6 
        desktop:max-w-none desktop:gap-7.5 desktop:text-start desktop:grid desktop:grid-cols-[350px_auto] 
        desktop:items-stretch desktop:min-h-39
      "
    >
      <h1 className="font-bold text-[40px] leading-[100%] tablet:text-[64px] tablet:leading-[115%]">
        About
      </h1>

      <div className="contents desktop:flex desktop:flex-col desktop:justify-between">
        <div 
          aria-hidden="true" 
          className="hidden desktop:block bg-rose-500 h-1 max-w-12.5" 
        />

        <p className="font-semibold desktop:text-[18px] desktop:leading-[155%]">
          We help companies build dynamic teams made up of top global talent. 
          Using our network of passionate professionals we drive innovation and deliver incredible outcomes. 
          Talented, diverse teams shape the best products and experiences. We’ll bring those teams to you.
        </p>
      </div>
    </section>
  )
}

export default HeroSection;