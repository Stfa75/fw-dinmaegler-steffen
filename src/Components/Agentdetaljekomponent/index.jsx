import Image from "next/image";
import "./agenter.css";

export default async function AgentDetalje({ slug }) {
  const res = await fetch(`https://dinmaegler.up.railway.app/agents`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Kunne ikke hente mægler (${res.status})`);
  }

  const result = await res.json();
  const agent = result.data.find((item) => item.slug === slug);

  if (!agent) {
    return <p className="agent-ikke-fundet">Mægleren blev ikke fundet.</p>;
  }

  return (
    <section className="agent-detalje-wrapper">
      {/* Venstre hovedkort */}
      <article className="agent-hovedkort">
        {/* Top: Billede + kontaktoplysninger */}
        <div className="agent-top">
          <div className="agent-billede-boks">
            <Image
              src={`https://dinmaegler.up.railway.app/file-bucket${agent.image.path}`}
              alt={agent.name}
              width={agent.image.width}
              height={agent.image.height}
              className="agent-billede"
            />
            <div className="agent-social-bar" aria-label="Sociale medier">
              <a href="#" aria-label="Instagram">
                {/* Udskift evt. med dit eget ikon */}
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="currentColor"
                >
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="currentColor"
                >
                  <path d="M6.94 8.5v9.56H3.75V8.5h3.19zm.21-3.11c0 .93-.7 1.67-1.81 1.67h-.02c-1.07 0-1.76-.74-1.76-1.67 0-.95.71-1.67 1.8-1.67s1.77.72 1.79 1.67zM20.25 12.57v5.49h-3.18v-5.12c0-1.29-.46-2.16-1.61-2.16-.88 0-1.4.59-1.63 1.16-.08.2-.1.49-.1.77v5.35h-3.18s.04-8.68 0-9.56h3.18v1.35c.42-.65 1.18-1.58 2.86-1.58 2.09 0 3.66 1.36 3.66 4.3z" />
                </svg>
              </a>
              <a href="#" aria-label="Skype">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="currentColor"
                >
                  <path d="M12.06 2C6.54 2 2.06 6.48 2.06 12c0 1.41.29 2.75.82 3.97-.06.35-.09.71-.09 1.08 0 3.31 2.69 6 6 6 .39 0 .77-.04 1.14-.11 1.24.57 2.62.89 4.07.89 5.52 0 10-4.48 10-10 0-1.41-.29-2.75-.82-3.97.06-.35.09-.71.09-1.08 0-3.31-2.69-6-6-6-.39 0-.77.04-1.14.11A9.93 9.93 0 0 0 12.06 2zm-.13 15.2c-2.36 0-3.44-1.18-3.44-2.16 0-.55.41-.91.95-.91 1.23 0 .91 1.72 2.49 1.72.92 0 1.47-.49 1.47-1.02 0-.31-.15-.65-.77-.81l-2.01-.51c-1.61-.41-1.91-1.31-1.91-2.15 0-1.74 1.63-2.42 3.16-2.42 1.41 0 3.07.78 3.07 1.83 0 .56-.48.88-.99.88-1.05 0-.86-1.42-2.21-1.42-.71 0-1.26.32-1.26.86 0 .53.62.7 1.15.83l1.48.34c1.61.37 2.02 1.33 2.02 2.24 0 1.41-1.08 2.69-3.2 2.69z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="agent-info">
            <div className="agent-navn-raekke">
              <div>
                <h1 className="agent-navn">{agent.name}</h1>
                <p className="agent-titel">{agent.title}</p>
                <div className="lille-streg" />
              </div>

              <button
                type="button"
                className="favorit-knap"
                aria-label="Tilføj som favorit"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 20.5s-7-4.5-9.2-8.7C1.2 8.6 3.1 5 6.7 5c2 0 3.5 1.1 5.3 3 1.8-1.9 3.3-3 5.3-3 3.6 0 5.5 3.6 3.9 6.8C19 16 12 20.5 12 20.5z" />
                </svg>
              </button>
            </div>

            <div className="agent-kontakt-liste">
              <a href={`tel:${agent.phone}`} className="agent-kontakt-linje">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
                </svg>
                <span>{agent.phone}</span>
              </a>

              <a href={`mailto:${agent.email}`} className="agent-kontakt-linje">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                >
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
                <span>{agent.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Om mægleren */}
        <section className="agent-om">
          <h2>Om {agent.name}</h2>
          <div className="mork-streg" />
          <p>{agent.description}</p>
        </section>

        {/* Kontaktformular */}
        <section className="agent-formular-boks">
          <h2>Kontakt {agent.name}</h2>
          <div className="mork-streg" />

          <form className="agent-formular">
            <div className="formular-raekke">
              <div className="formular-felt">
                <label htmlFor="kontakt-navn">Navn</label>
                <input
                  id="kontakt-navn"
                  type="text"
                  placeholder="Indtast navn"
                />
              </div>

              <div className="formular-felt">
                <label htmlFor="kontakt-email">Email</label>
                <input
                  id="kontakt-email"
                  type="email"
                  placeholder="Indtast email"
                />
              </div>
            </div>

            <div className="formular-felt">
              <label htmlFor="kontakt-emne">Emne</label>
              <input
                id="kontakt-emne"
                type="text"
                placeholder="Hvad drejer din henvendelse sig om?"
              />
            </div>

            <div className="formular-felt">
              <label htmlFor="kontakt-besked">Besked</label>
              <textarea
                id="kontakt-besked"
                rows={5}
                placeholder="Skriv din besked her..."
              />
            </div>

            <button type="submit" className="send-knap">
              Send besked
            </button>
          </form>
        </section>
      </article>

      {/* Højre sidebar */}
      <aside className="agent-sidebar">
        <div className="soeg-boks">
          <h3>Search Property</h3>
          <div className="soeg-input-wrapper">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search" />
          </div>
        </div>

        <div className="cta-boks">
          <p className="cta-overskrift">
            Find The Best
            <br />
            Property
            <br />
            For Rent Or Buy
          </p>
          <div className="cta-streg" />
          <span className="cta-label">Call Us Now</span>
          <a href="tel:+00123456789" className="cta-nummer">
            +00 123 456 789
          </a>
        </div>
      </aside>
    </section>
  );
}
