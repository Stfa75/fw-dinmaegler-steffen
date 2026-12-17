import { Suspense } from "react";
import { notFound } from "next/navigation";

async function hentBolig(slug) {
  "use cache";

  const svar = await fetch(`https://dinmaegler.up.railway.app/homes/${slug}`);

  if (svar.status === 404) {
    return null;
  }

  if (!svar.ok) {
    throw new Error(`Kunne ikke hente bolig (${svar.status})`);
  }

  return svar.json();
}

async function BoligIndhold({ params }) {
  const { slug } = await params;
  const data = await hentBolig(slug);

  if (!data) {
    notFound();
  }

  return <h1>{data.address1}</h1>;
}

export default function Detalje({ params }) {
  return (
    <Suspense fallback={<p>Indlæser bolig...</p>}>
      <BoligIndhold params={params} />
    </Suspense>
  );
}
