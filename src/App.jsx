import React from "react";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Nav from "./components/Nav";
import Feature from "./pages/Feature";
import Footer from "./pages/Footer";

const App = () => {
  return (
    <div className=" flex items-center justify-center  flex-col  ">
     <Nav/>
     <Hero/>
     <About/>
     <Feature/>
     <Footer/>
    </div>
  );
};

export default App;