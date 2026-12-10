import Image from "next/image";
import Top from "./Components/Top-bar/index"
import Nav from "./Components/Navbar/index"
import Srcform from"./Components/Searchform/index"
import Boliger from"./Components/Forside-boliger/index"

export default function Home() {
  return (
    <>
    <Top />
    <Nav />
    <Srcform />
    <Boliger />
    
    </>
  );
}
