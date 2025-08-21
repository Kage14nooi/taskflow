// components/Navbar.js
import Image from "next/image";
import logo from "@/public/profil.png"; // Place ton image dans /public

export default function NavBar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <Image src={logo} alt="Logo" width={40} height={40} />
        <span className="font-bold text-xl text-blue-600 dark:text-blue-400">
          Tsilavina
        </span>
      </div>
      <ul className="flex space-x-6 text-gray-700 font-medium">
        <li>
          <a href="#home" className="hover:text-blue-500">
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="hover:text-blue-500">
            About
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-blue-500">
            Projects
          </a>
        </li>
        <li>
          <a href="#skillsSection" className="hover:text-blue-500">
            Skills
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-500">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
