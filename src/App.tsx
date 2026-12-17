import Menu from "./components/layout/Menu";
import Home from "./pages/Home";
import Footer from "./components/layout/Footer";
import { Route, Routes } from "react-router";
import { useMenu } from "./context/useMenu";
import About from "./pages/About";

function App() {
  const { isMenuOpen, closeMenu } = useMenu();

  return (
    <div className="text-base leading-base text-white min-h-screen bg-teal-800 flex flex-col">
      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/*" element={<Home />} />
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