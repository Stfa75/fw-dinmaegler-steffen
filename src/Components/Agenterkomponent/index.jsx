import Image from "next/image";
import Link from "next/link";
import "./Agenter.css";

export default async function Maegler() {
  const agent = await fetch(`https://dinmaegler.up.railway.app/agents`, {
    next: { revalidate: 60 },
  });

  if (!agent.ok) {
    throw new Error(`Kunne ikke hente agenter (${agent.status})`);
  }

  const result = await agent.json();

  return (
    <>
      <article className="agent-kort">
        <div className="overskrift2">
          <h1>Medarbejdere i Roskilde</h1>
        </div>

        <section className="single-agent">
          {result.data.map((agent) => (
            <Link
              key={agent.id}
              href={`/Agenter/${agent.slug}`}
              className="agent-link"
            >
              <div>
                <Image
                  src={`https://dinmaegler.up.railway.app/file-bucket${agent.image.path}`}
                  alt={agent.name}
                  width={agent.image.width}
                  height={agent.image.height}
                />
                <section className="agent-info">
                  <h2>{agent.name}</h2>
                  <p>{agent.title}</p>

                  <div className="agent-icons">
                    <Image
                      src="/konvolut.png"
                      alt="skriv til agent"
                      width={24}
                      height={16}
                    />
                    <Image
                      src="/vector.png"
                      alt="instagram"
                      width={16}
                      height={16}
                      className="insta"
                    />
                  </div>
                </section>
              </div>
            </Link>
          ))}
        </section>
      </article>
    </>
  );
}