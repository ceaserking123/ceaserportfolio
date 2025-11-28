import Image from "next/image";
import Navigation from "./components/navigation";
import Hero from "./components/hero";
import About from "./components/about";
import NavBar from "./components/navbar";
import PreviewSection from "./components/preview";
import NavLinks from "./components/navlinks";

export default function Home() {
  return (
    <div className="">
      <div>
        
       
      </div>
      <NavBar />
      {/* <Navigation/> */}
     <div>
      <Hero/>
      {/* <About/> */}
      < PreviewSection />
      < NavLinks />
      
     </div>
    </div>
  );
}
