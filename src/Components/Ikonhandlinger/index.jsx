"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./ikonhandlinger.module.css";

// Ændr kun disse 2 navne (og mappen hvis nødvendigt)
const IMAGE_FOLDER = "/images";
const IMAGE_NAMES = {
  plan: "plantegning.jpg",
  map: "googlemap.svg",
};

export default function PropertyOverlay({ billede, titel = "Bolig" }) {
  const [activeKey, setActiveKey] = useState(null); // "photo" | "plan" | "map" | null
  const [isFavorite, setIsFavorite] = useState(false);

  const overlayItems = {
    photo: billede
      ? {
          src: billede,
          alt: `Stort billede af ${titel}`,
        }
      : null,
    plan: {
      src: `${IMAGE_FOLDER}/${IMAGE_NAMES.plan}`,
      alt: `Plantegning over ${titel}`,
    },
    map: {
      src: `${IMAGE_FOLDER}/${IMAGE_NAMES.map}`,
      alt: `Kort over ${titel}`,
    },
  };

  const activeItem = activeKey ? overlayItems[activeKey] : null;

  useEffect(() => {
    if (!activeKey) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveKey(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeKey]);

  return (
    <>
      <div>
        <button type="button" onClick={() => setActiveKey("photo")}>
          Forstør
        </button>
        <button type="button" onClick={() => setActiveKey("plan")}>
          Plantegning
        </button>
        <button type="button" onClick={() => setActiveKey("map")}>
          Kort
        </button>
        <button type="button" onClick={() => setIsFavorite((prev) => !prev)}>
          {isFavorite ? "Gemt som favorit" : "Favorit"}
        </button>
      </div>

      {activeItem && activeItem.src && (
        <div
          className={styles.backdrop}
          onClick={() => setActiveKey(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setActiveKey(null)}
              aria-label="Luk vindue"
            >
              ✕
            </button>
            <div className={styles.imageWrap}>
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                className={styles.image}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}