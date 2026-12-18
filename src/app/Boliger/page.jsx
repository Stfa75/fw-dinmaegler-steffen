
import All from "../../Components/Boliglistekomponent/index";
import Top from "../../Components/Top-bar/index";
import Nav from "../../Components/Navbar/index";
import Footer from "../../Components/Footerkomponent/index";
import Blue from "../../Components/bluelinekomponent/index";


export const instant = false;

export default async function BoligListe() {
  // ... din eksisterende kode til at hente boliger / favoritter ...

  return (
    <>
    <Top />
    <Nav />
    <All />
    <Footer />
    <Blue />
    
    
   
    </>
  );
}