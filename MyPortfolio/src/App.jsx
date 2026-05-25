import PortfolioLayout from "./layouts/PortfolioLayout.jsx";
import About from "./components/About.jsx";
import BackgroundAnimation from "./components/BackgroundAnimation.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import "./App.css";

const App = () => {
  return (
    <PortfolioLayout>
      <BackgroundAnimation />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </PortfolioLayout>
  );
};

export default App;
