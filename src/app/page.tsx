import Image from "next/image";
import Top from "../Components/Top-bar/index"
import Nav from "../Components/Navbar/index"
import Srcform from"../Components/Searchform/index"
import Boliger from"../Components/Forside-boliger/index"
import Erfaring from"../Components/Erfaring/index"
import Agent from"../Components/Agentkomponent/index"
import Reklame from "../Components/Appreklamekomponent/index"
import Footer from "../Components/Footerkomponent/index"
import Det from "../Components/Detaljekomponentet/index"


export default function Home() {
  return (
    <>
    <Top />
    <Nav />
    <Srcform />
    <Erfaring />
    <Boliger />
    <Agent />    
    <Reklame />
    <Footer />
    
    
    
    </>
  );
}
