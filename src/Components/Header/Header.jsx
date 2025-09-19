import NavbarMenu from "./NavbarMenu"
import Logo from "./Logo"
import { useState, useEffect } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

  // Scroll event
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors ${
        scrolled ? "bg-[#355592]/85" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Logo/>
        {/* Desktop Menu */}
        <NavbarMenu/>
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        ><i className="fa-solid fa-bars text-white text-4xl"></i></button>
      {menuOpen && (
        <div className="md:hidden bg-black/80 text-white flex flex-col items-center space-y-3 p-4">
          <a href="#hero" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#classes" onClick={() => setMenuOpen(false)}>Classes</a>
          <a href="#trainers" onClick={() => setMenuOpen(false)}>Trainers</a>
          <a href="#review" onClick={() => setMenuOpen(false)}>Review</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      )}               
      </div>   
    </header>
  );
}
