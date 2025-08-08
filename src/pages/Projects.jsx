import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import weatherImg from "../assets/weatherproject.jpg";
import todoImg from "../assets/todoproject.jpeg";
import zairzestImg from "../assets/zairzest.png";
import eventImg from "../assets/event.jpg";
import translatorImg from "../assets/languagetranslator.png";
import portfolioImg from "../assets/portfolio.png";

const projects = [
  {
    title: "Weather Web Server",
    techStack: ["Node.js", "HTTP Module", "Weather API"],
    intro: "A basic Node.js web server that fetches and displays real-time weather data.",
    features: [
      "Uses built-in HTTP module",
      "Connects to a weather API",
      "Displays temperature, condition, location",
      "Minimalistic UI for easy access"
    ],
    github: "https://github.com/yourusername/weather-web-server",
    image: weatherImg,
  },
  {
    title: "Todolist Server",
    techStack: ["Node.js", "Express", "MongoDB"],
    intro: "A backend server for managing personal to-do lists with Node.js and Express.",
    features: [
      "CRUD operations",
      "Uses Express.js",
      "Data stored in-memory or MongoDB",
      "REST API for integration with any frontend"
    ],
    github: "https://github.com/yourusername/todolist-server",
    image: todoImg,
  },
  {
    title: "Zairzest Clone",
    techStack: ["HTML", "CSS", "JavaScript"],
    intro: "A pixel-perfect static clone of the Zairzest website using HTML, CSS, and JavaScript.",
    features: [
      "Fully responsive design",
      "CSS animations and effects",
      "Mobile-friendly",
      "Pure HTML/CSS/JS only"
    ],
    github: "https://github.com/yourusername/zairzest-clone",
    image: zairzestImg,
  },
  {
    title: "Event Booking Server",
    techStack: ["Node.js", "Express", "MongoDB", "JWT"],
    intro: "A RESTful API server that supports user registration, event creation, and bookings.",
    features: [
      "JWT Authentication",
      "User/Admin roles",
      "MongoDB for data storage",
      "Secure endpoints"
    ],
    github: "https://github.com/yourusername/event-booking-server",
    image: eventImg,
  },
  {
    title: "Language Translator",
    techStack: ["HTML", "CSS","JavaScript", "Translation API"],
    intro: "Translate text to multiple languages using external translation APIs.",
    features: [
      "Speech synthesis support",
      "Select language and speak result",
      "Works with any language code",
      "Easy-to-use interface"
    ],
    github: "https://github.com/yourusername/language-translator",
    image: translatorImg,
  },
  {
    title: "Portfolio Website",
    techStack: ["React", "Vite", "Tailwind CSS"],
    intro: "My personal portfolio made using React, Vite, Tailwind, and responsive design.",
    features: [
      "Light/Dark theme toggle",
      "TailwindCSS v4 setup",
      "Modern, clean layout"
    ],
    github: "https://github.com/yourusername/portfolio",
    image: portfolioImg,
  }
];

const Portfolio = () => {
  const { darkMode } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="min-h-screen px-10 py-16 bg-gray-100 dark:bg-black text-gray-800 dark:text-white">
      <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-600">
        Projects
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div key={index} data-aos="flip-left" className="p-2 bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="mt-2 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-400">
                {project.title}
              </h3>
              <div className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                <strong>Tech Stack:</strong>
                <ul className="list-disc list-inside mt-1">
                  {project.techStack.map((tech, idx) => (
                    <li key={idx}>⚙ {tech}</li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => setSelectedProject(project)}
                className="mt-2 bg-gradient-to-r from-blue-600 to-green-500 text-white px-4 py-2 rounded hover:scale-105 transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-[90%] max-w-xl relative max-h-[90vh] overflow-y-auto shadow-xl">
            <button
              className="absolute top-2 right-2 text-xl text-green-500 hover:text-green-700"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
            <p className="mb-4">{selectedProject.intro}</p>
            <h4 className="text-xl font-semibold mb-2">Features:</h4>
            <ul className="list-disc list-inside space-y-1 mb-4">
              {selectedProject.features.map((feature, idx) => (
                <li key={idx}>✅ {feature}</li>
              ))}
            </ul>
            <a
              href={selectedProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 dark:text-blue-400 hover:underline"
            >
              🔗 View on GitHub
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;

