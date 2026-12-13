import { useState } from "react";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="text-base leading-base text-white min-h-screen bg-teal-800 flex flex-col">
      <Routes>
        <Route index element={<Home />} />
      </Routes>

      <Footer />

      {isMenuOpen && (
        <>
          <div className="z-30 fixed inset-0 bg-neutral-950 opacity-50 tablet:hidden" onClick={closeMenu} />

          <Menu closeMenu={closeMenu} />
        </>
      )}
    </div>
  )
}

export default App;