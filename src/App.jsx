import { useState } from "react";
import Header from "./componentes/Header";
import SearchBar from "./componentes/SearchBar";
import Characters from "./componentes/Characters";
import Stats from "./componentes/Stats";
import Footer from "./componentes/Footer";
import "./App.css";
import Swal from "sweetalert2";

function App() {

  const [search, setSearch] = useState("");
  const [showCharacters, setShowCharacters] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div className={darkMode ? "dark" : "light"}>

      <Header />

      <div className="buttons">

        <button
          onClick={() => {
            setDarkMode(!darkMode);

            Swal.fire({
              title: darkMode
                ? "Modo Claro Activado ☀️"
                : "Modo Oscuro Activado 🌙",
              icon: "info",
              timer: 1200,
              showConfirmButton: false
            });
          }}
        >
          {darkMode ? "Modo Claro" : "Modo Oscuro"}
        </button>

        <button onClick={() => setShowCharacters(!showCharacters)}>
          {showCharacters ? "Ocultar Personajes" : "Mostrar Personajes"}
        </button>

      </div>

      <SearchBar search={search} setSearch={setSearch}/>

      <Stats count={count}/>

      {showCharacters && (
        <Characters
          search={search}
          setCount={setCount}
        />
      )}

      <Footer />

    </div>
  );
}

export default App;