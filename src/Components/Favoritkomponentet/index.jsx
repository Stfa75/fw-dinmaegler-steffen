"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { toggleFavoriteAction } from "@/actions/favorites";
import "./favorit.css"

export default function FavoritesList({ initialFavorites = [] }) {
  const [favorites, setFavorites] = useState(initialFavorites);
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  function handleRemove(homeId) {
    setError(null);
    const previous = favorites;
    setFavorites((prev) => prev.filter((item) => item.id !== homeId));

    startTransition(async () => {
      const result = await toggleFavoriteAction(homeId, true);
      if (!result.ok) {
        setFavorites(previous);
        setError(result.error ?? "Kunne ikke fjerne favorit");
        return;
      }
      if (Array.isArray(result.favorites) && result.favorites.length > 0) {
        setFavorites(result.favorites);
      }
    });
  }

  if (favorites.length === 0) {
    return (
      <section className={styles.empty}>
        <h1>Mine favoritter</h1>
        {error && <p role="alert">{error}</p>}
        <p>Du har ingen gemte boliger endnu.</p>
        <Link href="/boliger">Gå til boliger</Link>
      </section>
    );
  }

  return (
    <section className={styles.wrapper}>
      <h1>Mine favoritter</h1>
      {error && <p role="alert">{error}</p>}
      <div className={styles.grid}>
        {favorites.map((home) => (
          <article key={home.id} className={styles.card}>
            <h2>
              <Link href={home.slug ? `/boliger/${home.slug}` : "/boliger"}>
                {home.address}
              </Link>
            </h2>
            {home.city && <p>{home.city}</p>}
            {typeof home.price === "number" && (
              <p>{home.price.toLocaleString("da-DK")} kr.</p>
            )}
            <button
              type="button"
              className={styles.removeButton}
              disabled={isPending}
              onClick={() => handleRemove(home.id)}
            >
              Fjern favorit
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}