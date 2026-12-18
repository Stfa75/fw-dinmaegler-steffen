"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import "./search.css";

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      router.push("/boliger");
      return;
    }

    router.push(`/boliger?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <section className="heroSection" aria-label="Boligsøgning">
      <div className="heroMedia">
        <Image
          src="/hero.jpg"
          alt="Murermestervilla med have i dagslys"
          width={1920}
          height={850}
          className="heroImage"
          priority
        />
        <div className="heroOverlay" aria-hidden="true" />
      </div>

      <div className="heroContent">
        <h1 className="heroTitle">Søg efter din drømmebolig</h1>

        <div className="formCard">
          <h2 className="formHeading">
            <span className="spanelement">Søg</span> blandt 158 boliger til salg
            i 74 butikker
          </h2>

          <form onSubmit={handleSubmit} className="searchForm">
            <label htmlFor="search-input" className="label">
              Hvad skal din bolig indeholde
            </label>

            <div className="inputfelt">
              <input
                type="search"
                id="search-input"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="searchInput"
                placeholder="Søg på f.eks. glaskeramisk komfur, bryggers, kælder eller lignende"
              />
              <button type="submit" className="searchButton">
                Søg
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}