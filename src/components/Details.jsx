import React, { useState } from "react";
import { Info } from "./Info";

export default function Details({ id, qualif, age, isActif }) {
  const [visible, setVisible] = useState(false);

  const handleCareerClick = (e) => {
    e.preventDefault();
    const champ = Info.find((c) => c.id === id);
    if (champ) {
      const url = `https://fr.wikipedia.org/wiki/${encodeURIComponent(champ.nom)}`;
      window.open(url, "_blank");
    }
  };

  return (
    <div>
      <button
        onClick={() => setVisible(!visible)}
        className="btn btn-secondary mb-2"
      >
        {visible ? "Cacher les détails" : "Afficher les détails"}
      </button>

      {visible && (
        <div className="mt-3">
          <table className="table table-bordered text-start">
            <tbody>
              <tr>
                <td><strong>Spécialité :</strong> {qualif}</td>
              </tr>
              <tr>
                <td><strong>Âge :</strong> {age}</td>
              </tr>
              <tr>
                <td><strong>Encore actif :</strong> {isActif ? "Oui" : "Non"}</td>
              </tr>
            </tbody>
          </table>

          <button className="btn btn-primary mt-2" onClick={handleCareerClick}>
            Carrière professionnelle
          </button>
        </div>
      )}
    </div>
  );
}
