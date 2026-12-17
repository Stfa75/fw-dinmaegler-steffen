import { notFound } from "next/navigation";

export default async function Detalje({ params }) {
  const { slug } = await params;

  const svar = await fetch(`https://dinmaegler.up.railway.app/homes/${slug}`, {
    cache: "no-store",
  });

  if (svar.status === 404) {
    notFound();
  }

  if (!svar.ok) {
    throw new Error(`Kunne ikke hente bolig (${svar.status})`);
  }

  const data = await svar.json();

  return (
    <>
      <h1>{data.address1}</h1>
    </>
  );
}
