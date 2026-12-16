"use client";
import "./sortering.css";

export default function BoligFilter({
  valgtType = "alle",
  onTypeSkift = () => {},
  className = "",
}) {
  return (
    <>
      <article className="sortWrapper">
        <h1>
          <span className="understreg">Søg</span> efter dit drømmehus
        </h1>
        <div>
          <div className={className}>
            <label htmlFor="boligtype">Ejendomstype </label>
            <div>
              <select
                className="typeBox"
                id="boligtype"
                value={valgtType}
                onChange={(e) => onTypeSkift(e.target.value)}
              >
                <option value="alle">Alle boliger</option>
                <option value="Villa">Villa</option>
                <option value="Lejlighed">Lejlighed</option>
                <option value="Rækkehus">Rækkehus</option>
              </select>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
