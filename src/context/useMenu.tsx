import { createContext, useContext } from "react";

type MenuContextValue = {
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
};

export const MenuContext = createContext<MenuContextValue | undefined>(undefined);

export function useMenu() {
  const context = useContext(MenuContext);
  
  if (!context) {
    throw new Error("useMenu must be used within MenuProvider");
  }

  return context;
}