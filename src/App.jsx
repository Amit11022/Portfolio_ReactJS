import React from "react";
import Header from "./Componants/Header";
import Slider from "./Componants/Slider";
import Work from "./Componants/Work";
import Contact from "./Componants/Contact";
import Footer from "./Componants/Footer";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Slider />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;