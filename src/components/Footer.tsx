import logo from "/assets/logo.svg";
import SocialMediaIcons from "./SocialMediaIcons";

function Footer() {
  return (
    <footer 
      className="
        grow bg-teal-950 py-16 px-6 flex flex-col gap-6 items-center text-center font-semibold
        tablet:px-[39.5px] tablet:py-[53.5px] tablet:flex-row tablet:justify-between tablet:items-stretch tablet:text-start
      "
    >
      <div className="flex flex-col gap-6 items-center tablet:justify-between tablet:items-start">
        <img src={logo} alt="" className="h-6" />

        <div className="contents tablet:flex tablet:flex-col tablet:gap-7.5">
          <div className="flex gap-6 items-center lowercase">
            <a href="">Home</a>

            <a href="">About</a>
          </div>

          <SocialMediaIcons extraClasses="hidden tablet:grid" />
        </div>
      </div>

      <div className="flex flex-col gap-6 items-center tablet:items-end tablet:text-end">
        <p className="opacity-60">
          987  Hillcrest Lane<br />Irvine, CA<br />California 92714<br />Call Us : 949-833-7432
        </p>

        <div className="flex flex-col gap-4 items-center">
          <SocialMediaIcons extraClasses="tablet:hidden" />

          <p className="opacity-60">Copyright 2020. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;