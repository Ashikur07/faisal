import { Expand } from "lucide-react";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skill from "../components/Skill";
import Project from "../components/Project";
import Footer from "../components/Footer";
import Achievements from "../components/Achievements";

const Home = () => {
    return (
        <div className=""> 
        <Navbar />
        <div className="pt-20 space-y-20">
            <Hero />
            <About />
            <Skill />
            <Experience />
            <Project />
            <Achievements />
            <Contact />
            <Footer />
        </div>
        </div>
    );
};

export default Home;