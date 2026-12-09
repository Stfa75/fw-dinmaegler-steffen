import Image from "next/image";
import Link from "next/link";
import "./topbar.css";

export default function bluebar() {
  return (
    <>
      <article className="infoBox">
        <section className="sektion1">
          <div className="mail">
            <Image
              src="/papirikon.png"
              alt="billede af papirflyver"
              width={20}
              height={20}
            />
            <p>4000@dinmaegler.dk</p>
          </div>
          <div className="telefon">
            <Image
              src="/telefonikon.png"
              alt="billede af telefonrør"
              width={20}
              height={20}
            />
            <p>+45 70 70 4000</p>
          </div>
        </section>
        <section className="sektion2">
          <Link href="/login" className="loginLink">
            <Image
              src="/brugerikon.png"
              alt="brugerikon"
              width={20}
              height={20}
            />
            <span>Log ind</span>
          </Link>
        </section>
      </article>
    </>
  );
}
