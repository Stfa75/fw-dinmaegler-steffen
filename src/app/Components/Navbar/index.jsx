import Image from "next/image";
import Link from "next/link";
import "./Navbar.css";

export default function navBar() {
  return (
    <>
      <article className="navigation">
        <div className="logoImg">
          <Image
            src="/logo.png"
            alt="din mægler Logo"
            width={175}
            height={50}
          />
        </div>
        <div className="navBar">
          <nav>
            <ul className="links">
              <li>
                <Link href="boliger">Boliger</Link>
              </li>
              <li>
                <Link href="maegler">Mæglere</Link>
              </li>
              <li>
                <Link href="favoritter">Favoritter</Link>
              </li>
              <li>
                <Link href="kontakt">Kontakt Os</Link>
              </li>
            </ul>
          </nav>
        </div>
      </article>
    </>
  );
}
