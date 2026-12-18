"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Sortering from "../Sorteringskomponent/index";
import Pris from "../Prisintervalkomponent/index";
import HjerteKnap from "../Hjerteknapkomponent/index";
import { toggleFavoriteAction } from "../../app/actions/favoritter";
import "./boligliste.css";

const MIN_PRIS = 0;
const MAX_PRIS = 15000000;
const EMPTY_FAVORITE_IDS = [];

export default function BoligListeClient({
  homes = [],
  favoriteIds = EMPTY_FAVORITE_IDS,
}) {
  const router = useRouter();
  const [valgtType, setValgtType] = useState("alle");
  const [prisInterval, setPrisInterval] = useState({
    min: MIN_PRIS,
    max: MAX_PRIS,
  });
  const [favoritOverrides, setFavoritOverrides] = useState({});
  const [pendingIds, setPendingIds] = useState(() => new Set());
  const [fejlBesked, setFejlBesked] = useState(null);
  const [, startTransition] = useTransition();

  const serverFavoriteSet = new Set(Array.isArray(favoriteIds) ? favoriteIds : []);

  const erBoligFavorit = (id) => {
    if (Object.prototype.hasOwnProperty.call(favoritOverrides, id)) {
      return Boolean(favoritOverrides[id]);
    }
    return serverFavoriteSet.has(id);
  };

  const toggleFavorit = (id) => {
    if (pendingIds.has(id)) return;

    const nuværende = erBoligFavorit(id);
    const næste = !nuværende;

    setFejlBesked(null);
    setPendingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setFavoritOverrides((prev) => ({
      ...prev,
      [id]: næste,
    }));

    startTransition(async () => {
      try {
        const result = await toggleFavoriteAction(id, nuværende);

        if (!result?.ok) {
          setFavoritOverrides((prev) => ({
            ...prev,
            [id]: nuværende,
          }));

          if (result?.status === 401) {
            router.push("/login");
            return;
          }

          setFejlBesked(result?.error ?? "Kunne ikke opdatere favorit");
          return;
        }

        const bekræftet =
          typeof result.erFavorit === "boolean" ? result.erFavorit : næste;

        setFavoritOverrides((prev) => ({
          ...prev,
          [id]: bekræftet,
        }));
      } finally {
        setPendingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
      }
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
      {fejlBesked && (
        <p role="alert" className="favorit-fejl">
          {fejlBesked}
        </p>
      )}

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
            const erIGang = pendingIds.has(home.id);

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
                      disabled={erIGang}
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