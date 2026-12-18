import Link from "next/link";
import Image from "next/image";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="dm-footer">
      <section className="top">
        <div className="logoImg">
          <Image
            src="/logo.png"
            alt="Billede af firmalogo"
            width={300}
            height={50}
          />
        </div>
        <div>
          <p>
            There are many variations of passages of Lorem Ipsum available, but
            the majority have <br />
            suffered alteration in some form, by injected humour, or randomised
            words.
          </p>
        </div>
      </section>

      <section className="middlepart">
        <div className="side1">
          <div className="telefonnummer">
            <Image
              src="/telefonror.png"
              alt="telefonikon"
              width={60}
              height={60}
            />
            <p>
              ring til os <br />
              +45 7070 4000
            </p>
          </div>
          <div className="papirflyver">
            <Image
              src="/papirflyver.png"
              alt="papirflyverikon"
              width={60}
              height={60}
            />
            <p>
              send en mail <br />
              4000@dinmaegler.com
            </p>
          </div>
          <div className="mapikon">
            <Image src="/mapikon.png" alt="kortikon" width={60} height={60} />
            <p>
              Butik <br />
              Strændertorvet 78, 4000 Roskilde
            </p>
          </div>
          <p>
            Din Mægler Roskilde, er din <br />
            boligibutik i lokalområdet.
          </p>
        </div>

        <div className="side2">
          <div className="Navigation">
            <h1>Quick Links</h1>

            <nav aria-label="footerNav">
              <ul>
                <li>
                  <Link href="/Boliger">Boligere til salg</Link>
                </li>
                <li>
                  <Link href="/Agenter">Mæglere</Link>
                </li>
                <li>
                  <Link href="/kontakt">Kontakt os</Link>
                </li>
                <li>
                  <Link href="/admin">Log ind / Bliv bruger</Link>
                </li>
              </ul>
            </nav>

            <div>
              <p>
                Medlem af
                <span className="dms-big">DMS</span>
                Dansk mægler sammenslutning
              </p>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
