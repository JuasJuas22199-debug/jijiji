function CharacterCard({

  name,

  image,

  status,

  species,

  gender,

  origin

}) {

  return (

    <div className="card">

      <img src={image} alt={name} />

      <h2>{name}</h2>

      <p><strong>Estado:</strong> {status}</p>

      <p><strong>Especie:</strong> {species}</p>

      <p><strong>Género:</strong> {gender}</p>

      <p><strong>Origen:</strong> {origin}</p>

    </div>

  );

}

export default CharacterCard;