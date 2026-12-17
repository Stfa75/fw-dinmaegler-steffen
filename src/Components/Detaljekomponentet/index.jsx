import Image from "next/image";
import { notFound } from "next/navigation";

const API = "https://dinmaegler.up.railway.app";

export default async function BoligDetalje({ slug }) {
  "use cache";

  const svar = await fetch(`${API}/homes/${slug}`);
  if (svar.status === 404) notFound();
  if (!svar.ok) throw new Error(`Kunne ikke hente bolig (${svar.status})`);

  const home = await svar.json();
  const [firstImage, ...restImages] = home.images ?? [];

  return (
    <article className="detaljeWrapper">
      {firstImage && (
        <section className="imgContainer">
          <Image
            src={`${API}/file-bucket${firstImage.path}`}
            alt={`Billede af ${home.address1}`}
            width={firstImage.width}
            height={firstImage.height}
            className="homeImg"
          />
        </section>
      )}

      <section>
        <div>
          <h1>{home.data.address1}</h1>
        </div>
        <div>
          <Image
            sec="/group54.png"
            alt="se billeder af hus"
            width={42}
            height={35}
          />
        </div>
        <div>
          <Image
            sec="/group55.png"
            alt="se tegning af hus"
            width={37}
            height={37}
          />
        </div>
        <div>
          <Image sec="/group56.png" alt="se på kort" width={37} height={37} />
        </div>
        <div>
          <Image sec="/group56.png" alt="se på kort" width={37} height={37} />
        </div>
        <div>
          <Image
            sec="/group57.png"
            alt="føj til favoritter"
            width={37}
            height={37}
          />
        </div>
        <div>{home.data.price.toLocaleString("da-DK")} kr.</div>
      </section>

      <section>
        <div>
          <ul>
            <li>Sagsnummer:{home.data.id}</li>
            <li>Bolig areal{home.data.livingspace}</li>
            <li>Grund areal{home.data.lotsize}</li>
            <li>Rum/Værelser:{home.data.rooms}</li>
            <li>Antal/plan{home.data.basementsize}</li>
          </ul>
        </div>
        <div>
          <ul>
            <li>Kælder: {home.data.basementsize}</li>
            <li>{home.data.built}</li>
            <li>{home.data.remodel}</li>
            <li>{home.data.rooms}</li>
            <li>{home.data.energilabel}</li>
          </ul>
        </div>
        <section>
          <div>{home.data.description}</div>
          <div>
            <p>Ansvarlig mægler</p>
            <div>
              <Image
              src="https://dinmaegler.up.railway.app/file-bucket/karina.jpg"
              alt="navn på mægler Karina"
              width={280}
              height={280}
              />
            </div>
            <div>{home.data.agent.name} <br />
            {home.data.agent.title}</div>
            <div>{home.data.agent.phone} <br />
            {home.data.agent.email}</div>
        </section>
      </section>

      <p>
        {home.postalcode} {home.city}
      </p>
      <p>Pris: {home.price.toLocaleString("da-DK")} kr.</p>
      <p>{home.description}</p>

      {restImages.length > 0 && (
        <section>
          {restImages.map((img) => (
            <Image
              key={img.path}
              src={`${API}/file-bucket${img.path}`}
              alt={`Billede af ${home.address1}`}
              width={img.width}
              height={img.height}
              className="homeImg"
            />
          ))}
        </section>
      )}
    </article>
  );
}
