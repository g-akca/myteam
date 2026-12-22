import logoImg from "/assets/logo.svg";
import menuIcon from "/assets/icon-hamburger.svg";
import { useMenu } from "../../context/useMenu";
import { NavLink } from "react-router";

function Header() {
  const { openMenu } = useMenu();

  return (
    <header className="flex justify-between items-center gap-3">
      <nav className="flex tablet:gap-12 desktop:gap-20">
        <img src={logoImg} alt="" className="h-8 tablet:h-10" />

        <ul className="hidden tablet:flex gap-10 items-center lowercase text-[18px] leading-[155%] font-semibold">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>
      </nav>

      <button onClick={openMenu} aria-label="Open menu" className="tablet:hidden">
        <img src={menuIcon} alt="" className="h-5" />
      </button>

      <button className="hidden tablet:block lowercase text-[18px] leading-[155%] font-semibold border-2 border-white rounded-full px-8 py-1.5">
        Contact us
      </button>
    </header>
  )
}

export default Header;