import React from "react";
import { Info } from "./Info";
import Card from "./Card";

export default function ListChampions() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">Champions Tunisiens</h1>

      <div className="row g-4">
        {Info.map((champ) => (
          <div key={champ.id} className="col-12 col-md-6 col-lg-4">
            <Card
              id={champ.id}
              nom={champ.nom}
              qualif={champ.qualif}
              imageSrc={champ.imageSrc}
              age={champ.age}
              isActif={champ.isActif}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
