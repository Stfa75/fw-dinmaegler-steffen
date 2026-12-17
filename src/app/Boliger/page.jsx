import Image from "next/image";
import All from "../../Components/Boliglistekomponent/index";
import Top from "../../Components/Top-bar/index";
import Nav from "../../Components/Navbar/index";
import Footer from "../../Components/Footerkomponent/index";
import Blue from "../../Components/bluelinekomponent/index";

export default function BoligListe() {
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
