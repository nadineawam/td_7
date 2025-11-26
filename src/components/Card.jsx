import Details from "./Details";

const Card = ({ id, nom, qualif, imageSrc, age, isActif }) => {
  return (
    <div className="col">
      <div className="card" style={{ width: "18rem", margin: "20px auto" }}>
        <img src={imageSrc} className="card-img-top" alt={nom} />

        <div className="card-body text-center">
          <h5 className="card-title">{nom}</h5>
          <p className="text-muted">{qualif}</p>

          <Details
            id={id}
            qualif={qualif}
            age={age}
            isActif={isActif}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
