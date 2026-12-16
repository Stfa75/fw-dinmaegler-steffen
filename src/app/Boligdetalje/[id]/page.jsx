

import Image from "next/image";

export default async function Detalje({ params }) {
  const { id } = await params;

  const svar = await fetch(`https://dinmaegler.up.railway.app/homes/${id}`);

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