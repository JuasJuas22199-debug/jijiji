import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";
import Swal from "sweetalert2";

function Characters({ search, setCount }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

      Swal.fire({
    title: "Cargando personajes...",
    text: "Espera un momento.",
    allowOutsideClick: false,
    allowEscapeKey: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });

  
Promise.all([
  fetch("https://rickandmortyapi.com/api/character?page=1").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=2").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=3").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=4").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=5").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=6").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=7").then(res => res.json()),
  fetch("https://rickandmortyapi.com/api/character?page=8").then(res => res.json())
])
.then(([page1, page2, page3, page4, page5, page6, page7, page8]) => {

  const allCharacters = [
    ...page1.results,
    ...page2.results,
    ...page3.results,
    ...page4.results,
    ...page5.results,
    ...page6.results,
    ...page7.results,
    ...page8.results
  ];

  setCharacters(allCharacters);
  setLoading(false);

  Swal.close();

  Swal.fire({
    icon: "success",
    title: "¡Carga completada!",
    text: `Se cargaron ${allCharacters.length} personajes.`,
    timer: 1800,
    showConfirmButton: false
  });

})
.catch(() => {

  Swal.close();

  Swal.fire({
    icon: "error",
    title: "Error",
    text: "No fue posible cargar los personajes."
  });

});

  }, []);
  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {

  if (search !== "" && filteredCharacters.length === 0) {

    Swal.fire({
      icon: "error",
      title: "No encontrado",
      text: "No existe un personaje con ese nombre."
    });

  }

  }, [search]);

  useEffect(() => {
    setCount(filteredCharacters.length);
  }, [filteredCharacters, setCount]);

  if (loading) {
    return <h2>Cargando personajes...</h2>;
  }

  return (

    <div className="cards">

      {filteredCharacters.map((character) => (

        <CharacterCard

          key={character.id}

          name={character.name}

          image={character.image}

          status={character.status}

          species={character.species}

          gender={character.gender}

          origin={character.origin.name}

        />

      ))}

    </div>

  );

}

export default Characters;