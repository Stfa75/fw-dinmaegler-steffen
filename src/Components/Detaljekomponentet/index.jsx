
import Image from "next/image";


export default function BoligDetalje({ home }) {
  const firstImage = home.images?.[0];
  const restImages = home.images?.slice(1) ?? [];

  return (


    <article>
      <section>
        {firstImage && (
          <Image
            src={`https://dinmaegler.up.railway.app/file-bucket${firstImage.path}`}
            alt={`Billede af ${home.address1}`}
            width={firstImage.width}
            height={firstImage.height}
            className="homeImg"
          />
        )}
      </section>
        <section>
          
        </section>
      <p>
        {home.postalcode} {home.city}
      </p>
      <p>Pris: {home.price.toLocaleString("da-DK")} kr.</p>
      <p>{home.description}</p>

      {/* Resten af billederne længere nede på siden */}
      {restImages.length > 0 && (
        <section>
          {restImages.map((img) => (
            <Image
              key={img.path}
              src={`https://dinmaegler.up.railway.app/file-bucket${img.path}`}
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