import Image from "next/image";
import Link from "next/link";
import "./agenter.css";

export default async function Maegler() {
  const agent = await fetch(
    `https://dinmaegler.up.railway.app/agents?limit=3&offset=0`,
    {
      cache: "no-store",
    }
  );

  if (!agent.ok) {
    throw new Error(`Kunne ikke hente agenter (${agent.status})`);
  }

  const result = await agent.json();

  return (
    <>
      <article className="agent-kort">
        <h1>Mød vores engagerede medarbejdere</h1>

        <p>
          Din mægler er garant for altid veluddannet assistance i dit boligsalg
        </p>
        <p>Kontakt en af vores medarbejdere</p>

        <section className="single-agent">
          {result.data.map((agent) => (
            <div key={agent.id}>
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
                    alt="skriv til egent"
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
          ))}
        </section>
        <div className="knap2">
          <Link href="/Agents" className="seAlle">
            Se alle agenter
          </Link>
        </div>
      </article>
    </>
  );
}
