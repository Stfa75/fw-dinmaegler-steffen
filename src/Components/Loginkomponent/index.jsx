"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    console.log("handleSubmit blev kaldt med:", { email, password });

    try {
      const res = await fetch("https://dinmaegler.up.railway.app/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: email, // eller `email` afhængigt af hvad API'et forventer
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(
          data.message ||
            data.error ||
            "Forkert email eller password. Prøv igen.",
        );
        return;
      }

      // Hvis API'et returnerer en token (f.eks. data.jwt eller data.token),
      // kan du gemme den her, så du kan sende den med i Authorization-header på andre kald
      if (data.jwt || data.token) {
        document.cookie = `token=${data.jwt || data.token}; path=/; max-age=86400; SameSite=Lax`;
      }

      // Skift "/dashboard" til den side, brugeren skal lande på efter login
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Kunne ikke forbinde til login-serveren. Prøv igen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="loginWrapper">
      <div className="login-card">
        <h1>Log ind på din konto</h1>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Logger ind..." : "Log ind"}
          </button>
        </form>

        <div className="social-login">
          <p className="social-label">Log ind med</p>
          <div className="social-buttons">
            <button type="button" className="btn-social btn-google">
              Google
            </button>
            <button type="button" className="btn-social btn-facebook">
              Facebook
            </button>
            <button type="button" className="btn-social btn-twitter">
              Twitter
            </button>
          </div>
        </div>

        <p className="register-text">
          Har du ikke en konto? <Link href="/Nybruger">Opret bruger.</Link>
        </p>
      </div>
    </article>
  );
}
