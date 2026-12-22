import logo from "/assets/logo.svg";
import SocialMediaIcons from "../shared/SocialMediaIcons";
import { NavLink } from "react-router";

function Footer() {
  return (
    <footer 
      className="
        grow bg-teal-950 py-16 px-6 flex justify-center text-center font-semibold
        tablet:px-[39.5px] tablet:py-[53.5px] tablet:text-start desktop:py-10.5
      "
    >
      <div 
        className="
          grow flex flex-col gap-6 items-center tablet:flex-row tablet:justify-between tablet:items-stretch desktop:max-w-277.5
          desktop:grid desktop:grid-cols-[160px_445px_255px] desktop:items-center
        "
      >
        <div className="flex flex-col gap-6 items-center tablet:justify-between tablet:items-start">
          <img src={logo} alt="" className="h-6 desktop:h-10" />

          <div className="contents tablet:flex tablet:flex-col tablet:gap-7.5">
            <div className="flex gap-6 items-center lowercase desktop:gap-10 desktop:text-[18px] desktop:leading-[155%]">
              <NavLink to="/">Home</NavLink>

              <NavLink to="/about">About</NavLink>
            </div>

            <SocialMediaIcons extraClasses="hidden tablet:grid desktop:hidden" />
          </div>
        </div>

        <p className="hidden opacity-60 desktop:block">
          987  Hillcrest Lane<br />Irvine, CA<br />California 92714<br />Call Us : 949-833-7432
        </p>

        <div className="flex flex-col gap-6 items-center tablet:items-end tablet:text-end desktop:gap-12">
          <p className="opacity-60 desktop:hidden">
            987  Hillcrest Lane<br />Irvine, CA<br />California 92714<br />Call Us : 949-833-7432
          </p>

          <SocialMediaIcons extraClasses="hidden desktop:grid" />

          <div className="flex flex-col gap-4 items-center">
            <SocialMediaIcons extraClasses="tablet:hidden" />

            <p className="opacity-60">Copyright 2020. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;