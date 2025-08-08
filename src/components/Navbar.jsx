import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

const Navbar = () => {
  const { darkMode, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const str = "<MyPortfolio/>";
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white dark:bg-black dark:text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-2xl font-extrabold text-green-500">{str}</div>

          <div className="hidden md:flex gap-6 items-center">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/about" className="hover:underline">
              About
            </Link>
            <Link to="/skills" className="hover:underline">
              Skills
            </Link>
            <Link to="/services" className="hover:underline">
              Services
            </Link>
            <Link to="/projects" className="hover:underline">
              Portfolio
            </Link>
            <Link to="/contact" className="hover:underline">
              Contact me
            </Link>

            <button
              onClick={toggleTheme}
              className="ml-4 px-3 py-1 bg-white text-black rounded dark:bg-black dark:text-white"
            >
              {darkMode ? "🌙" : "☀"}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="px-2 py-1 bg-gray-200 text-black rounded dark:bg-black dark:text-white"
            >
              {darkMode ? "🌙" : "☀"}
            </button>
            <button
              onClick={toggleMenu}
              className="focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden flex flex-col gap-3 py-4">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              About
            </Link>
            <Link
              to="/skills"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              Skills
            </Link>
            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              Services
            </Link>
            <Link
              to="/projects"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              Portfolio
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="hover:underline"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
