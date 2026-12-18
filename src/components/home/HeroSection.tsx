function HeroSection() {
  return (
    <section 
      className="
        flex flex-col gap-4 items-center text-center tablet:gap-6 tablet:px-14.5 desktop:px-0 
        desktop:gap-8 desktop:text-start desktop:grid desktop:grid-cols-[635px_auto] desktop:items-stretch
      "
    >
      <h1 className="font-bold text-[40px] leading-[100%] tablet:text-[64px] tablet:leading-[115%] desktop:text-[100px] desktop:leading-[100%]">
        Find the<br/> best <span className="text-rose-500">talent</span>
      </h1>
      
      <div className="contents desktop:flex desktop:flex-col desktop:justify-between">
        <div 
          aria-hidden="true" 
          className="hidden desktop:block bg-cyan-100 h-1 max-w-12.5" 
        />

        <p className="font-semibold desktop:text-[18px] desktop:leading-[155%]">
          Finding the right people and building high performing teams can be hard. 
          Most companies aren’t tapping into the abundance of global talent. We’re about to change that.
        </p>
      </div>
    </section>
  )
}

export default HeroSection;