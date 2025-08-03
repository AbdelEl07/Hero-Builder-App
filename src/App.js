import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [superPower, setSuperPower] = useState("");
  const [heroes, setHeroes] = useState([]);

  const handleSubmit = () => {
    if (!name || !age || !height || !superPower) {
      alert("Please fill in all fields.");
      return;
    }

    const newHero = {
      name,
      age,
      height: `${height} cm`,
      superPower,
    };

    setHeroes([...heroes, newHero]);

    // Reset the form
    setName("");
    setAge("");
    setHeight("");
    setSuperPower("");
  };

  const handleDelete = (indexToDelete) => {
    const updatedHeroes = heroes.filter((_, index) => index !== indexToDelete);
    setHeroes(updatedHeroes);
  };

  return (
    <div className="App">
      <h1>Create Your Superhero Profile</h1>

      <label htmlFor="name">Name:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label htmlFor="age">Age:</label>
      <input
        id="age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <label htmlFor="height">Height (cm):</label>
      <input
        id="height"
        type="number"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <label htmlFor="superPower">Super Power:</label>
      <input
        id="superPower"
        type="text"
        value={superPower}
        onChange={(e) => setSuperPower(e.target.value)}
      />

      <button onClick={handleSubmit}>Add Hero</button>

      {heroes.length > 0 && (
        <div className="character-info fade-in">
          <h2>Hero Roster</h2>
          <ul>
            {heroes.map((hero, index) => (
              <li key={index}>
                <strong>Name:</strong> {hero.name} <br />
                <strong>Age:</strong> {hero.age} <br />
                <strong>Height:</strong> {hero.height} <br />
                <strong>Super Power:</strong> {hero.superPower}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
