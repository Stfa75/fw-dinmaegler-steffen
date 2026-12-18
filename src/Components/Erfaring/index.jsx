import Image from "next/image";
import "./erfaring.css";

export default function Erfaring() {
  return (
    <section className="experience" aria-labelledby="erfaring-titel">
      <div className="familieBillede">
        <Image
          src="/familie.png"
          alt="Familie foran deres bolig"
          width={470}
          height={500}
          className="billede1"
        />

        <Image
          src="/ramme.png"
          alt=""
          width={435}
          height={475}
          className="billede2"
        />

        <div className="erfaringsKort">
          <Image
            src="/blue.png"
            alt="en blaa baggrund"
            width={210}
            height={210}
            className="billede3"
          />
          <div className="erfaringsTekst">
            <span className="nummer">38+</span>
            <p className="erfaringsLabel">
              års mægler-
              <br />
              erfaring
            </p>
          </div>
        </div>
      </div>

      <div className="tekstKolonne">
        <div className="tekst">
          <h2 id="erfaring-titel">
            Vi har fulgt danskerne hjem
            <br />
            i snart 4 årtier
          </h2>
          <p className="underoverskrift">Det synes vi siger noget om os</p>
          <p>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has normal distribution.
          </p>
          <p>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>

        <div className="ikoner">
          <div className="statistikItem">
            <div className="ikonBoks">
              <Image
                src="/house.png"
                alt=""
                width={40}
                height={40}
                className="hus"
              />
            </div>
            <div className="statistikTekst">
              <strong>4829</strong>
              <span>boliger solgt</span>
            </div>
          </div>

          <div className="statistikItem">
            <div className="ikonBoks">
              <Image
                src="/home1.png"
                alt=""
                width={40}
                height={40}
                className="hjem"
              />
            </div>
            <div className="statistikTekst">
              <strong>158</strong>
              <span>boliger til salg</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}