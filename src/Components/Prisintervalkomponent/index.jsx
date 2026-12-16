"use client";

import "./prisinterval.css";

export default function PrisInterval({
  minPris = 0,
  maxPris = 12000000,
  trin = 250000,
  valgtMin,
  valgtMax,
  onPrisSkift,
}) {
  const handleMinChange = (e) => {
    const nyMin = Math.min(Number(e.target.value), valgtMax - trin);
    onPrisSkift({ min: nyMin, max: valgtMax });
  };

  const handleMaxChange = (e) => {
    const nyMax = Math.max(Number(e.target.value), valgtMin + trin);
    onPrisSkift({ min: valgtMin, max: nyMax });
  };

  const minProcent = ((valgtMin - minPris) / (maxPris - minPris)) * 100;
  const maxProcent = ((valgtMax - minPris) / (maxPris - minPris)) * 100;

  return (
    <div className="dm-pris-filter">
      <div className="dm-pris-top">
        <span>Prisinterval</span>
        <span>
          {valgtMin.toLocaleString("da-DK")} kr. –{" "}
          {valgtMax.toLocaleString("da-DK")} kr.
        </span>
      </div>

      <div className="dm-slider-box">
        <div className="dm-slider-spor" />
        <div
          className="dm-slider-aktiv"
          style={{
            left: `${minProcent}%`,
            width: `${maxProcent - minProcent}%`,
          }}
        />

        <input
          type="range"
          min={minPris}
          max={maxPris}
          step={trin}
          value={valgtMin}
          onChange={handleMinChange}
          aria-label="Minimumspris"
          className="dm-range-input"
        />

        <input
          type="range"
          min={minPris}
          max={maxPris}
          step={trin}
          value={valgtMax}
          onChange={handleMaxChange}
          aria-label="Maksimumspris"
          className="dm-range-input"
        />
      </div>
    </div>
  );
}
