import Image from "next/image";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Herosection from "./components/Herosection/Herosection";
import ProductDemo from "./components/ProductDemo/ProductDemo";
import Features from "./components/Features/Features";
import Testimonials from "./components/Testimonials/Testimonials";
import FinalCTA from "./components/FinalCTA/FinalCTA";
import BentoGrid from "./components/BentoGrid/BentoGrid";

export default function Home() {
  return (

    <>
      <Navbar></Navbar>
      <Herosection></Herosection>
      <Features></Features>
      <BentoGrid></BentoGrid>
      <Testimonials></Testimonials>
      <FinalCTA></FinalCTA>
      <ProductDemo></ProductDemo>
      <Footer></Footer>
    </>

  );
}
