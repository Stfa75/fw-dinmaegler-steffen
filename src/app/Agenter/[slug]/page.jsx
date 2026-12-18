import Agenter from"../../../Components/Agentdetaljekomponent/index"



export default async function MaeglerDetaljeSide({ params }) {
  const { slug } = await params;

  return (
    <main>
      <Agenter slug={slug} />
    </main>
  );
}









