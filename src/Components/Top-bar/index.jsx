import Image from "next/image";
import Link from "next/link";
import "./topbar.css";

export default function TopBar() {
  return (
    <div className="infoBox">
      <div className="infoBox__inner">
        <div className="sektion1">
          <a href="mailto:4000@dinmaegler.dk" className="mail">
            <Image
              src="/papirikon.png"
              alt=""
              width={18}
              height={18}
              className="topbarIcon"
            />
            <span>4000@dinmaegler.dk</span>
          </a>

          <a href="tel:+4570704000" className="telefon">
            <Image
              src="/telefonikon.png"
              alt=""
              width={18}
              height={18}
              className="topbarIcon"
            />
            <span>+45 70 70 4000</span>
          </a>
        </div>

        <div className="sektion2">
          <Link href="/Login" className="loginLink">
            <Image
              src="/brugerikon.png"
              alt=""
              width={18}
              height={18}
              className="topbarIcon"
            />
            <span>Log ind</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
