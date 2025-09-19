
function NavbarMenu() {
    return ( 
        <>        
        <nav className="hidden md:flex space-x-6 text-white font-bold">
          <a href="#hero">Home</a>
          <a href="#classes">Classes</a>
          <a href="#trainers">Trainers</a>
          <a href="#review">Review</a>
          <a href="#contact">Contact</a>
          <a href="#" className="bg-yellow-500 px-3 py-1 rounded-lg">JOIN US</a>
        </nav>
        </>
     );
}

export default NavbarMenu;