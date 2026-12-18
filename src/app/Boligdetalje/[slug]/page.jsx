import Boligdetalje from "../../../Components/Detaljekomponentet/index";

export default async function BoligDetaljeSide({ params }) {
  const { slug } = await params;

  return (
    <main>
      <Boligdetalje slug={slug} />
    </main>
  );
}
