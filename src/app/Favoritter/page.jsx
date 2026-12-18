import FavoritterClient from "../../Components/Favoritkomponentet/favoritterClient";


export default async function FavoritterPage() {
  const res = await fetch("https://dinmaegler.up.railway.app/homes", {
    next: { revalidate: 60 },
  });
  const json = res.ok ? await res.json() : [];

  // Sikrer at vi altid sender et array videre, uanset om API'et wrapper det
  const homes = Array.isArray(json)
    ? json
    : json.homes || json.data || json.results || [];

  return <FavoritterClient homes={homes} />;
}