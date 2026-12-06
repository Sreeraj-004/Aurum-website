import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Technology from "./components/Technology";
import Industries from "./components/Industry"
import Features from "./components/Features";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import OurProducts from "./components/OurProducts";



export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <OurProducts />
      {/* <Stats /> */}
      <Technology />
      <Features />
      <Industries />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}