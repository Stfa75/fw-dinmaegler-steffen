import Boligdetalje from "../../../Components/Detaljekomponentet/index";
import Top from "../../../Components/Top-bar/index";
import Nav from "../../../Components/Navbar/index";
import Footer from "../../../Components/Footerkomponent/index";
import Blue from "../../../Components/bluelinekomponent/index";

export const instant = false;

export default async function BoligDetaljeSide({ params }) {
  const { slug } = await params;

  return (
    <>
      <Top />
      <Nav />
      <main>
        <Boligdetalje slug={slug} />
      </main>
      <Footer />
      <Blue />
    </>
  );
}
