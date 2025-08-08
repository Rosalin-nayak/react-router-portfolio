import { useTheme } from "../context/ThemeContext";
import image from "../assets/mypic.jpg";
import {Typewriter} from 'react-simple-typewriter';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const user = {
  name: "Rosalin Nayak",
  welcomeMessage: "Welcome to my Portfolio!",
};

const Home = () => {
  const { darkMode } = useTheme();
  return (
    <div className="min-h-screen py-16 bg-gray-100 text-center text-xl dark:bg-black dark:text-white text-gray-800">
      <div className="container mt-4 mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-center gap-12">
        
        <div className="text-center md:text-left md:w-1/2 md:ml-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400 dark:from-green-400 dark:to-blue-300">
            {user.welcomeMessage}
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400 dark:from-green-400 dark:to-blue-300">
            I'm {user.name}
          </h2>

          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400 dark:from-green-400 dark:to-blue-300">
            {''}
            <span>
              <Typewriter
              words={['Software Developer','Web Developer','Tech Enthusiast']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
              />
            </span>
          </h2>

          <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-md">
            A passionate developer crafting visually stunning and user-friendly web experiences.
          </p>

          <a
            href="#projects"
            className="inline-block bg-gradient-to-r from-green-500 to-yellow-800 hover:from-green-600 hover:to-yellow-900 text-white px-6 py-3 rounded-full text-lg transition-all duration-300 shadow-lg"
          >
            Download Resume
          </a>
        </div>

        <div data-aos="zoom-out" className="md:w-1/2 flex justify-center">
          <img
          data-aos="zoom-out"
            src={image}
            alt="Profile"
            className="w-60 h-60 md:w-72 md:h-72 object-cover rounded-full border-4 border-green-400 shadow-[0_0_100px_rgba(34,197,94,0.8)] transition duration-500 hover:scale-105"
          />
        </div>
      </div>

      <footer className="py-4 mt-16 text-sm bg-gray-100 dark:bg-black text-gray-800 dark:text-gray-200 transition-colors duration-500">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
         
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <FaEnvelope /> rosalinnayak063@gmail.com
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <FaMapMarkerAlt /> Bhubaneswar, India
            </p>
          </div>

          
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  Skills
                </a>
              </li>

              <li>
                <a
                  href="#service"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#project"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-purple-500 dark:hover:text-purple-300 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          
          <div>
            <h2 className="text-xl font-semibold mb-4">Follow Me</h2>
            <div className="flex justify-center md:justify-start gap-4 text-2xl">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700 transition"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:rosalinnayak063@gmail.com"
                className="hover:text-red-500 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-6 border-gray-300 dark:border-gray-700" />

        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Rosalin Nayak. All rights reserved.
        </p>
      </div>
    </footer>
    </div>
  );
};

export default Home;