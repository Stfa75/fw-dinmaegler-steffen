"use cache";

import BoligListeClient from "./BoligListeClient";
import "../Forside-boliger/boliger.css";

export default async function HouseCard() {
  const svar = await fetch(`https://dinmaegler.up.railway.app/homes`);
  const data = await svar.json();

  return <BoligListeClient homes={data?.data ?? []} />;
}
