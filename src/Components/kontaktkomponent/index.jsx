"use client";

import { useState } from "react";
import Image from "next/image";
import "./kontakt.css";

const API_URL = "/api/contact";

export default function Kontakt() {
  const [navn, setNavn] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [besked, setBesked] = useState("");
  const [nyhedsbrev, setNyhedsbrev] = useState(false);

  const [status, setStatus] = useState(null); // null | "sender" | "sendt" | "fejl"
  const [fejlTekst, setFejlTekst] = useState("");
  const [kvitteringNavn, setKvitteringNavn] = useState("");

  function nulstilStatusVedIndtastning() {
    if (status === "sendt" || status === "fejl") {
      setStatus(null);
      setFejlTekst("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sender");
    setFejlTekst("");

    const payload = {
      name: navn.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: besked.trim(),
      newsletter: nyhedsbrev,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        let serverBesked = "";
        try {
          const data = await res.json();
          serverBesked = data?.message || data?.error || "";
        } catch {
          // Ignorer hvis svaret ikke er JSON
        }
        throw new Error(serverBesked || `Serveren svarede med status ${res.status}`);
      }

      setKvitteringNavn(payload.name);
      setStatus("sendt");
      setNavn("");
      setEmail("");
      setSubject("");
      setBesked("");
      setNyhedsbrev(false);
    } catch (err) {
      setStatus("fejl");
      setFejlTekst(
        err instanceof Error && err.message
          ? err.message
          : "Der opstod en fejl ved afsendelse. Prøv igen om et øjeblik."
      );
    }
  }

  return (
    <article className="kontaktWrapper">
      <div className="sidenavn">
        <h1>Kontakt Os</h1>
      </div>

      <div className="kontaktIndhold">
        <div className="hilsen">
          <h2>
            <span className="vi">Vi</span> sidder klar til at besvare dine spørgsmål
          </h2>
          <p>
            Der kan opstå tvivl om mange ting, når man gerne vil eller er i gang med at sælge sin
            bolig.
            <br />
            Vores medarbejdere sidder klar alle ugens dage til at svare på dine spørgsmål.
          </p>
        </div>

        <div className="kontaktGrid">
          <form onSubmit={handleSubmit} className="letterform">
            <div className="formRow">
              <div className="feltGruppe">
                <label htmlFor="navn">Navn</label>
                <input
                  id="navn"
                  className="kasse"
                  type="text"
                  placeholder="Indtast dit navn"
                  value={navn}
                  onChange={(e) => {
                    setNavn(e.target.value);
                    nulstilStatusVedIndtastning();
                  }}
                  required
                />
              </div>

              <div className="feltGruppe">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  className="kasse"
                  type="email"
                  placeholder="Indtast din email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    nulstilStatusVedIndtastning();
                  }}
                  required
                />
              </div>
            </div>

            <div className="feltGruppe">
              <label htmlFor="subject">Emne</label>
              <input
                id="subject"
                className="kasse"
                type="text"
                placeholder="Indtast emne"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  nulstilStatusVedIndtastning();
                }}
                required
              />
            </div>

            <div className="feltGruppe">
              <label htmlFor="besked">Besked</label>
              <textarea
                id="besked"
                className="kasse"
                placeholder="Indtast din besked..."
                value={besked}
                onChange={(e) => {
                  setBesked(e.target.value);
                  nulstilStatusVedIndtastning();
                }}
                required
              />
            </div>

            <label className="nyhedsbrevLabel">
              <input
                type="checkbox"
                checked={nyhedsbrev}
                onChange={(e) => setNyhedsbrev(e.target.checked)}
              />
              <span>Ja tak, jeg vil gerne modtage Din Mæglers nyhedsbrev.</span>
            </label>

            <div className="knapRaekke">
              <button type="submit" className="sendbesked" disabled={status === "sender"}>
                {status === "sender" ? "Sender besked..." : "Send besked"}
              </button>
            </div>

            {status === "sendt" && (
              <div className="statusBesked statusOk" role="status" aria-live="polite">
                <strong>Tak for din besked{kvitteringNavn ? `, ${kvitteringNavn}` : ""}!</strong>
                <p>Vi har modtaget din henvendelse og vender tilbage hurtigst muligt.</p>
              </div>
            )}

            {status === "fejl" && (
              <div className="statusBesked statusFejl" role="alert">
                <strong>Beskeden kunne ikke sendes</strong>
                <p>{fejlTekst}</p>
              </div>
            )}
          </form>

          <aside className="højredel">
            <div className="kontaktPunkt">
              <Image src="/telefonror.png" alt="Telefonikon" width={48} height={48} />
              <h3>Ring til os</h3>
              <p>+45 7070 4000</p>
            </div>

            <div className="skillelinje" />

            <div className="kontaktPunkt">
              <Image src="/papirflyver.png" alt="Mailikon" width={48} height={48} />
              <h3>Send en mail</h3>
              <p>4000@dinmaegler.dk</p>
            </div>

            <div className="skillelinje" />

            <div className="kontaktPunkt">
              <Image src="/mapikon.png" alt="Kortikon" width={48} height={48} />
              <h3>Besøg butikken</h3>
              <p>
                Stændertorvet 78,
                <br />
                4000 Roskilde
              </p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}