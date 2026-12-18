"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import "./favorit.css"

const STORAGE_KEY = "dinmaegler_favoritter";

export default function FavoritterClient({ homes = [] }) {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setFavoriteIds(parsed.map(String));
          }
        }
      } catch {
        setFavoriteIds([]);
      } finally {
        setIsLoaded(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const fjernFavorit = (id) => {
    const stringId = String(id);
    setFavoriteIds((prev) => {
      const next = prev.filter((item) => item !== stringId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  if (!isLoaded) {
    return <p>Indlæser favoritter...</p>;
  }

  const favoritBoliger = homes.filter((home) =>
    favoriteIds.includes(String(home.id))
  );

  if (favoritBoliger.length === 0) {
    return (
      <section className="wrapper">
        <h1>Mine favoritboliger</h1>
        <p>Du har ikke gemt nogen favoritter endnu.</p>
        <Link href="/Boliger">Se alle boliger</Link>
      </section>
    );
  }

  return (
    <section className="wrapper">
      <div className="bigText">
        <h1>Mine favoritboliger</h1></div>
      
      <div className="home-grid">
        {favoritBoliger.map((home) => (
          <article key={home.id} className="home-card">
            <Link href={`/Boligdetalje/${home.slug}`} className="card-link-billede">
              {home.thumbnail?.path && (
                <Image
                  src={`https://dinmaegler.up.railway.app/file-bucket${home.thumbnail.path}`}
                  alt={`Billede af ${home.address1}`}
                  width={home.thumbnail.width || 400}
                  height={home.thumbnail.height || 260}
                  className="homeImg"
                />
              )}
            </Link>

            <div className="card-content">
                <h3>{home.address1}</h3>
              
                <div className="detal">
                 <p className="postnr">
                  {home.postalcode} {home.city}
                  </p>
                </div> 
                <div className="pris">
                  <p>Kr. {home.price}</p></div>
                </div>

                <div className="knapper">
                    <Link href={`/Boligdetalje/${home.slug}`}>Se bolig</Link>{" "}
                    <button type="button" onClick={() => fjernFavorit(home.id)}>
                  Fjern favorit </button>
                </div>
                
          
          
          </article>
        ))}
      </div>
    </section>
  );
}