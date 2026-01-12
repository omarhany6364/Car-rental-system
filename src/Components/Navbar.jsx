import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faXmark } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="bg-black flex justify-between items-center px-4 py-2">
        {/* Logo */}
        <div>
          <Link to= "/">
          <img  src="./src/assets/website photo.jpg" width={120} alt="Navbar photo"/>
           
            </Link>
         
       
        </div>

        {/* Desktop Menu */}
        <ul className="text-white hidden md:flex gap-4">
          <li><Link className="hover:text-red-600 transition-all" to="/Search">  Search</Link></li>
       
          <li><Link className="hover:text-red-600 transition-all" to="/Cars">    Cars</Link></li>
          <li><Link className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-all" to="/SignUp">Sign up</Link></li>
          <li><Link className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-all" to="/Login">Login</Link></li>
        </ul>

        {/* Menu Icon */}
        <button
          className="cursor-pointer text-white text-2xl md:hidden transition-transform duration-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon icon={isOpen ? faXmark : faList} />
        </button>
      </nav>

      {/* Mobile Menu with animation */}
      <div
        className={`md:hidden bg-black text-white overflow-hidden transition-all duration-500 ease-in-out
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="flex flex-col items-center gap-4 py-4">
          <li><Link className="hover:text-red-600"    to="/Search"> Search</Link></li>
      
          <li><Link className="hover:text-red-600"    to="/Cars">   Cars</Link></li>
          <li><Link className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-all "to="/SignUp ">  Sign up</Link></li>
          <li><Link className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-all"to="/Login">Login</Link></li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
