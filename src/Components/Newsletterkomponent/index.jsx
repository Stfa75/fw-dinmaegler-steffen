import Image from "next/image";
import "./letter.css";

export default function Letterform() {
  return (
    <>
      <article className="nyhedsbrev">
        <div>
          <Image
            src="/bygning.png"
            alt="en høj bygning"
            width={2009}
            height={1339}
            className="baggrundImg"
          />
        </div>
        <section className="tilmelding">
          <div>
            <p>
              Tilmeld dig vores nyhedsbrev <br />
              og hold dig opdateret på boligmarkedet
            </p>
          </div>
          <div>
            <form className="newsletterForm" action="/tak" method="post">
              <div className="formWrapper">
                <input
                  type="email"
                  name="email"
                  placeholder="Indtast din e-mail..."
                  aria-label="E-mailadresse"
                  required
                />
                <button type="submit" aria-label="Tilmeld">
                  {/* Et rent SVG-ikon af en pil */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </section>
      </article>
    </>
  );
}
