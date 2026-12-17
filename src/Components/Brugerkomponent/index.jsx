"use client";
import { useState } from "react";
import "./bruger.css";
export default function NewUser() {
  const [navn, setNavn] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  return (
    <>
      <article className="formWrapper">
        <div className="titel">
          <h1>Opret bruger</h1>
        </div>

        <article className="kasseWrap">
          <section className="formKasse">
            <h2>Opret bruger hos Din mægler</h2>

            <form action="" className="Opret-Bruger">
              <div className="flexKasse">
                <label htmlFor="email" className="ord">
                  Fulde Navn:
                </label>
                <input
                  id="navn"
                  type="text"
                  placeholder="Fulde Navn"
                  value={navn}
                  onChange={(e) => setNavn(e.target.value)}
                  required
                  className="textFelt"
                  s
                />
              </div>

              <div className="flexKasse">
                <label htmlFor="email" className="ord">
                  E-mail:
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="navn@eksempel.dk"
                  required
                  className="textFelt"
                />
              </div>
              <div className="flexKasse">
                <label htmlFor="password" className="ord">
                  Adgangskode:
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mindst 8 tegn"
                  autoComplete="new-password"
                  required
                  className="textFelt"
                />
              </div>

              <div className="flexKasse">
                <label htmlFor="confirmPassword" className="ord">
                  Bekræft adgangskode:
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Gentag adgangskode"
                  autoComplete="new-password"
                  required
                  className="textFelt"
                />
              </div>
            </form>
            <div className="textFelt opret-knap">
              <button type="submit" className="btn-login">
                Opret bruger
              </button>
            </div>
          </section>
        </article>
      </article>
    </>
  );
}
