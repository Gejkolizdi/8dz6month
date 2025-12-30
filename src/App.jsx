import { useEffect } from "react";
import useCharactersStore from "./store";
import './App.css'

function App() {
  const { characters, getCharacters } = useCharactersStore();

  useEffect(() => {
    getCharacters();
  }, []);

  return (
<div>
  <h1 className="header">The Rick and Morty API</h1>

  <div className="characters">
    {characters.map((char) => (
      <div key={char.id} className="card">
        <img src={char.image} alt={char.name} />
        <div>
        <h3 >{char.name}</h3>
        <p>Status: {char.status}</p>
        <p>Species: {char.species}</p>
        <p>Gender: {char.gender}</p>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}

export default App;
