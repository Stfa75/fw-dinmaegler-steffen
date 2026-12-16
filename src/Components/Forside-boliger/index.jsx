"use cache";

import Image from "next/image";
import Link from "next/link";
import "./boliger.css";

export default async function HouseCard() {
  const svar = await fetch(
    `https://dinmaegler.up.railway.app/homes?limit=4&offset=0`,
  );
  const data = await svar.json();

  return (
    <>
      <div className="wrapper">
        <section className="text">
          <h1>Udvalgte Boliger</h1>
          <p>
            There are many variations of passages of Lorem Ipsum available but
            the this in majority <br /> have suffered alteration in some
          </p>
        </section>

        <div className="home-grid">
          {data.data.map((home) => (
            <Link
              key={home.id}
              href={`/Boligdetalje/${home.id}`}
              className="home-card-link"
            >
              <article className="home-card">
                <Image
                  src={`https://dinmaegler.up.railway.app/file-bucket${home.thumbnail.path}`}
                  alt={`Billede af ${home.address1}`}
                  width={home.thumbnail.width}
                  height={home.thumbnail.width}
                  className="homeImg"
                />

                <div className="card-content">
                  <h3>{home.address1}</h3>
                  <p className="postnr">
                    {home.postalcode} {home.city}
                  </p>

                  <div className="ejerudgift">
                    <div className="ejendom">
                      <p className="fed">{home.type}</p>
                      <p>- Ejerudgift {home.cost} Kr</p>
                    </div>
                  </div>

                  <section className="BottomInfo">
                    <div className="info1">
                      <p className="energyBox">{home.energylabel}</p>
                    </div>
                    <div>
                      <p>
                        Værelser {home.rooms} - {home.livingspace} m2
                      </p>
                    </div>
                    <div>
                      <p> Kr. {home.price}</p>
                    </div>
                  </section>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="knap1">
          <button type="submit" className="seMere">
            Se alle boliger
          </button>
        </div>
      </div>
    </>
  );
}