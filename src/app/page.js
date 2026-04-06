import Image from "next/image";
import Hero from "./component/Hero";
import About from "./component/About";
import Testonomial from "./component/Testonomial";
import Service from "./component/Service";
import Faq from "./component/Faq";

export default function Home() {
  return (
    <>
    <Hero/>
    <About />
    <Testonomial />
    <Service/>
    <Faq/>
    </>
    
  );
}
