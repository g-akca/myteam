import { NavLink } from "react-router";

function CTASection() {
  return (
    <section 
      className="
        py-21.25 px-6 bg-rose-500 bg-[url('/assets/bg-pattern-home-6-about-5.svg')] bg-no-repeat 
        bg-position-[left_bottom_-22px] text-teal-900 tablet:py-10 tablet:min-h-50 tablet:flex tablet:justify-center
      "
    >
      <div className="flex flex-col items-center gap-6 text-center tablet:flex-row tablet:gap-21 desktop:grow desktop:justify-between desktop:max-w-229.25">
        <h2 className="text-[32px] leading-[100%] font-bold desktop:text-[48px]">Ready to get started?</h2>

        <NavLink 
          to="/contact" 
          className="px-8 py-1.5 border-2 border-teal-900 rounded-full lowercase text-[18px] leading-[155%] font-semibold"
        >
          Contact us
        </NavLink>
      </div>
    </section>
  )
}

export default CTASection;