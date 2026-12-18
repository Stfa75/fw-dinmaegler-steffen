import { getFavoritesAction } from "@/app/actions/favoritter";
import FavoritterListe from "../../Components/Favoritkomponentet/index";

export default async function FavoritterPage() {
  const favoritter = await getFavoritesAction();

  return (
    <main>
      <h1>Mine favoritboliger</h1>
      <FavoritterListe favoritter={favoritter} />
    </main>
  );
}