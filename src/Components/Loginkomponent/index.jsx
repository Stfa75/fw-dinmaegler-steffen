"use client";

import { useState } from "react";
import Link from "next/link";
import "./login.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Her kobler du din login-logik / fetch til API på
    console.log({ email, password });
  };

  return (
    <article className="loginWrapper">
      <div className="login-card">
        <h1>Log ind på din konto</h1>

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

          <button type="submit" className="btn-login">
            Log ind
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
