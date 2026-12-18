"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Sortering from "../Sorteringskomponent/index";
import Pris from "../Prisintervalkomponent/index";
import HjerteKnap from "../Hjerteknapkomponent/index";
import "./boligliste.css";

const MIN_PRIS = 0;
const MAX_PRIS = 15000000;
const STORAGE_KEY = "dinmaegler_favoritter";

export default function BoligListeClient({ homes = [] }) {
  const [valgtType, setValgtType] = useState("alle");
  const [prisInterval, setPrisInterval] = useState({
    min: MIN_PRIS,
    max: MAX_PRIS,
  });
  const [favoriteIds, setFavoriteIds] = useState([]);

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
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const erBoligFavorit = (id) => favoriteIds.includes(String(id));

  const toggleFavorit = (id) => {
    const stringId = String(id);

    setFavoriteIds((prev) => {
      const next = prev.includes(stringId)
        ? prev.filter((item) => item !== stringId)
        : [...prev, stringId];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const filtreredeBoliger = homes.filter((home) => {
    const matcherType =
      valgtType === "alle" ||
      String(home.type || "").toLowerCase() === valgtType.toLowerCase();

    const pris = Number(home.price) || 0;
    const matcherPris = pris >= prisInterval.min && pris <= prisInterval.max;

    return matcherType && matcherPris;
  });

  const nulstilFiltre = () => {
    setValgtType("alle");
    setPrisInterval({ min: MIN_PRIS, max: MAX_PRIS });
  };

  return (
    <div className="wrapper">
      <div className="filter-bar">
        <div className="filter-item filter-type">
          <Sortering valgtType={valgtType} onTypeSkift={setValgtType} />
        </div>

        <div className="filter-item filter-price">
          <Pris
            minPris={MIN_PRIS}
            maxPris={MAX_PRIS}
            trin={250000}
            valgtMin={prisInterval.min}
            valgtMax={prisInterval.max}
            onPrisSkift={setPrisInterval}
          />
        </div>
      </div>

      <div className="home-grid">
        {filtreredeBoliger.length > 0 ? (
          filtreredeBoliger.map((home) => {
            const boligUrl = `/Boligdetalje/${home.slug}`;
            const erGemt = erBoligFavorit(home.id);

            return (
              <article key={home.id} className="home-card">
                <div className="billede-boks">
                  <Link href={boligUrl} className="card-link-billede">
                    <Image
                      src={`https://dinmaegler.up.railway.app/file-bucket${home.thumbnail.path}`}
                      alt={`Billede af ${home.address1}`}
                      width={home.thumbnail.width}
                      height={home.thumbnail.width}
                      className="homeImg"
                    />
                  </Link>

                  <div
                    className="hjerte-wrapper"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <HjerteKnap
                      erFavorit={erGemt}
                      onToggle={() => toggleFavorit(home.id)}
                      adresse={home.address1}
                    />
                  </div>
                </div>

                <Link href={boligUrl} className="card-link-indhold">
                  <div className="card-content">
                    <h3>{home.address1}</h3>
                    <p className="postnr">
                      {home.postalcode} {home.city}
                    </p>

                    <div className="ejerudgift">
                      <div className="ejendom">
                        <p className="fed">{home.type}</p>
                        <p>- Ejerudgift {home.cost} Kr</p>
                      </div>
                    </div>

                    <section className="BottomInfo">
                      <div className="info1">
                        <p className="energyBox">{home.energylabel}</p>
                      </div>
                      <div>
                        <p>
                          Værelser {home.rooms} - {home.livingspace} m2
                        </p>
                      </div>
                      <div>
                        <p> Kr. {home.price}</p>
                      </div>
                    </section>
                  </div>
                </Link>
              </article>
            );
          })
        ) : (
          <p>Ingen boliger fundet med det valgte filter.</p>
        )}
      </div>
    </div>
  );
}