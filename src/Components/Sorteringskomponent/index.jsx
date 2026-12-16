"use client";

export default function BoligFilter({ valgtType, onTypeSkift }) {
  return (
    <div>
      <label htmlFor="boligtype">Vælg boligtype: </label>
      <select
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
  );
}