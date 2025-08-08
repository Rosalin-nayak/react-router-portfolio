import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Skills from "./pages/Skills.jsx";
import Portfolio from "./pages/Projects.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      {/* <div className="p-4"> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skills" element={<Skills />} />
         <Route path="/projects" element={<Portfolio />} />
          <Route path="/Services" element={<Services />} />
        </Routes>
      {/* </div> */}
    </Router>
  );
}

export default App;