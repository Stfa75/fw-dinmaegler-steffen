import Image from "next/image";
import { notFound } from "next/navigation";
import"./detalje.css"

const API = "https://dinmaegler.up.railway.app";

export default async function BoligDetalje({ slug }) {
  "use cache";

  const svar = await fetch(`${API}/homes/${slug}`);
  if (svar.status === 404) notFound();
  if (!svar.ok) throw new Error(`Kunne ikke hente bolig (${svar.status})`);

  const json = await svar.json();
  const home = json.data;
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

      <section className="topInfo">
        <div>
          <h1>{home.address1}</h1>
          <p>
            {home.postalcode} {home.city}
          </p>
        </div>
        <section className="ikonKasse">
          <div className="ikoner">
          <Image
            src="/Group54.png"
            alt="se billeder af hus"
            width={42}
            height={35}
          />
        </div>
        <div className="ikoner">
          <Image
            src="/Group55.png"
            alt="se tegning af hus"
            width={37}
            height={37}
          />
        </div>
        <div className="ikoner">
          <Image
            src="/Group56.png"
            alt="se på kort"
            width={37}
            height={37}
          />
        </div>
        <div className="ikoner">
          <Image
            src="/Group57.png"
            alt="føj til favoritter"
            width={37}
            height={37}
          />
          </div>
          </section>
          
        <div className="penge">
          <p>kr {home.price.toLocaleString("da-DK")} </p></div>
      </section>

      <section>
        <div>
          <ul>
            <li>Sagsnummer: {home.id}</li>
            <li>Bolig areal: {home.livingspace} m²</li>
            <li>Grund areal: {home.lotsize} m²</li>
            <li>Rum/Værelser: {home.rooms}</li>
            <li>Type: {home.type}</li>
          </ul>
        </div>
        <div>
          <ul>
            <li>Kælder: {home.basementsize ?? "Ingen"}</li>
            <li>Byggeår: {home.built}</li>
            <li>Ombygget: {home.remodel}</li>
            <li>Energimærke: {home.energylabel}</li>
          </ul>
        </div>

        <section>
          <div>{home.description}</div>
          {home.agent && (
            <div>
              <p>Ansvarlig mægler</p>
              <div>
                <Image
                  src={`${API}/file-bucket${home.agent.image.path}`}
                  alt={`Mægler ${home.agent.name}`}
                  width={home.agent.image.width}
                  height={home.agent.image.height}
                />
              </div>
              <div>
                {home.agent.name} <br />
                {home.agent.title}
              </div>
              <div>
                {home.agent.phone} <br />
                {home.agent.email}
              </div>
            </div>
          )}
        </section>
      </section>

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