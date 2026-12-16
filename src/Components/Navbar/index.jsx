import Image from "next/image";
import Link from "next/link";
import "./Navbar.css";

export default function NavBar() {
  return (
    <header className="navigation">
      <div className="navigation__inner">
        <Link href="/" className="logoImg">
          <Image
            src="/logo.png"
            alt="Din Mægler logo"
            width={175}
            height={50}
            priority
          />
        </Link>

        <nav aria-label="Hovednavigation">
          <ul className="links">
            <li>
              <Link href="/Boliger">Boliger</Link>
            </li>
            <li>
              <Link href="/Agenter">Mæglere</Link>
            </li>
            <li>
              <Link href="/favoritter">Favoritter</Link>
            </li>
            <li>
              <Link href="/kontakt">Kontakt Os</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
