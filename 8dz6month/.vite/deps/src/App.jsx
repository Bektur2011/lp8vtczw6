import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [characters, setCharacters] = useState([])

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => setCharacters(data.results))
  }, [])

  return (
    <div className="app">
      <div className="cards-container">
        {characters.map(char => (
          <div key={char.id} className="card">
            <img src={char.image} alt={char.name} className="card-image" />
            <div className="card-content">
              <h2 className="card-title">{char.name}</h2>
              <p className="card-info">Status: {char.status}, Species: {char.species}</p>
              <p className="card-info">Location: {char.location.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
