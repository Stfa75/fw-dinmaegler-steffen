"use client";

import { useState } from "react";
import "./bruger.css";

const API_BASE = "https://dinmaegler.up.railway.app";

export default function NewUser() {
  const [navn, setNavn] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (navn.trim().length < 2) {
      setErrorMessage("Indtast venligst dit fulde navn.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Adgangskoden skal være på mindst 6 tegn.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("De to adgangskoder er ikke ens.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: navn.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrorMessage(
          data?.message ||
            data?.error?.message ||
            "Kunne ikke oprette brugeren. Tjek oplysningerne og prøv igen."
        );
        return;
      }

      setSuccessMessage("Brugeren er oprettet. Du kan nu logge ind.");
      setNavn("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setErrorMessage("Der opstod en netværksfejl. Prøv igen.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <article className="formWrapper">
      <div className="titel">
        <h1>Opret bruger</h1>
      </div>

      <article className="kasseWrap">
        <section className="formKasse">
          <h2>Opret bruger hos Din mægler</h2>

          <form onSubmit={handleSubmit} className="Opret-Bruger">
            <div className="flexKasse">
              <label htmlFor="navn" className="ord">
                Fulde Navn:
              </label>
              <input
                id="navn"
                name="navn"
                type="text"
                placeholder="Fulde Navn"
                value={navn}
                onChange={(e) => setNavn(e.target.value)}
                required
                className="textFelt"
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
                placeholder="Mindst 6 tegn"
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

            <div className="form-status" aria-live="polite">
              {errorMessage && (
                <p role="alert" className="form-error">
                  {errorMessage}
                </p>
              )}
              {successMessage && <p className="form-success">{successMessage}</p>}
            </div>

            <div className="textFelt opret-knap">
              <button type="submit" disabled={isSubmitting} className="btn-login">
                {isSubmitting ? "Opretter bruger..." : "Opret bruger"}
              </button>
            </div>
          </form>
        </section>
      </article>
    </article>
  );
}