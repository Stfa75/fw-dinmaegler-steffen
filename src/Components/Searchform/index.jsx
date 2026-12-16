import Image from "next/image";
import "./search.css";

export default function Hero() {
  return (
    <section className="heroSection" aria-label="Boligsøgning">
      <div className="heroMedia">
        <Image
          src="/hero.jpg"
          alt="Murermestervilla med have i dagslys"
          width={1920}
          height={850}
          className="heroImage"
          priority
        />
        <div className="heroOverlay" aria-hidden="true" />
      </div>

      <div className="heroContent">
        <h1 className="heroTitle">Søg efter din drømmebolig</h1>

        <div className="formCard">
          <h2 className="formHeading">
            <span className="spanelement">Søg</span> blandt 158 boliger til salg
            i 74 butikker
          </h2>

          <form action="" className="searchForm">
            <label htmlFor="search-input" className="label">
              Hvad skal din bolig indeholde
            </label>

            <div className="inputfelt">
              <input
                type="search"
                id="search-input"
                className="searchInput"
                placeholder="Søg på f.eks. glaskeramisk komfur, bryggers, kælder eller lignende"
              />
              <button type="submit" className="searchButton">
                Søg
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}