import { NavLink } from "react-router";
import closeIcon from "/assets/icon-close.svg";

type MenuProps = {
  closeMenu: () => void;
};

function Menu({ closeMenu }: MenuProps) {
  return (
    <div 
      className="
        z-40 fixed inset-y-0 right-0 w-full max-w-63.75 bg-teal-700 bg-[url('/assets/bg-pattern-about-1-mobile-nav-1.svg')] 
        bg-no-repeat bg-position-[right_-100px_bottom] px-6.25 py-14 flex flex-col gap-10 tablet:hidden
      "
    >
      <button onClick={closeMenu} aria-label="Close menu" className="self-end">
        <img src={closeIcon} alt="" />
      </button>

      <nav className="flex flex-col gap-8 lowercase text-[18px] leading-[155%] font-semibold">
        <ul className="flex flex-col gap-6">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/about">About</NavLink>
          </li>
        </ul>

        <button className="lowercase border-2 border-white rounded-full px-8 py-2">
          Contact us
        </button>
      </nav>
    </div>
  )
}

export default Menu;