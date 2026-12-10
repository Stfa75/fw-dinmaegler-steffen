import Image from "next/image";
import "./search.css";

export default function Hero() {
  return (
    <>
      <div className="frontImg">
        <Image
          src="/hero.jpg"
          alt="Murermestervilla med have i dagslys"
          width={1920}
          height={850}
          className="heroImage"
        />
      </div>

      <article className="box">
        <h1>Søg efter din drømmebolig</h1>
        <section className="form">
          <h2>
            <span className="spanelement">Søg</span> blandt 158 boliger til salg
            i 74 butikker
          </h2>
          <form action="">
            <label htmlFor=" soeg" className="label">
              Hvad skal din bolig indeholde
            </label>
            <div className="inputfelt">
              <input
                type="search"
                id="search-input"
                placeholder="...Søg på f.eks glaskeramisk komfur, bryggers, kælder eller lignende"
              />
              <button type="submit">Søg</button>
            </div>
          </form>
        </section>
      </article>
    </>
  );
}
