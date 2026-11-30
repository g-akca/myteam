import logoImg from "/assets/logo.svg";
import menuIcon from "/assets/icon-hamburger.svg";

type HeaderProps = {
  openMenu: () => void;
};

function Header({ openMenu }: HeaderProps) {
  return (
    <header className="flex justify-between items-center">
      <img src={logoImg} alt="" className="h-8" />

      <button onClick={openMenu} aria-label="Open menu">
        <img src={menuIcon} alt="" className="h-5" />
      </button>
    </header>
  )
}

export default Header;