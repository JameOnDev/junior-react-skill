import { useState, useEffect } from 'react'
import axios from 'axios'

import FavPoke from './components/FavPoke';
import './App.css'


function App() {
  const [poke, setPoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [number, setNumber] = useState(1);
  const [fav, setFav] = useState([]);

  useEffect(() => {
    let abortController = new AbortController();

    const loadPoke = async () => {
      try {
        setLoading(true);
        setError("");

        let response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${number}`, {
          signal: abortController.signal
        });

        setPoke(response.data);
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log('Request canceled:', err.message);
        } else {
          setError(`Something went wrong: ${err.message}`);
        }
      } finally {
        setLoading(false);
      }
    };

    loadPoke();

    return () => abortController.abort();
  }, [number]);

  const prevPoke = () => {
    setNumber((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const nextPoke = () => {
    setNumber((prev) => (prev < 1302 ? prev +1 : prev));
  };

  const addFav = () => {
    if (!poke) return;
    setFav((prevPoke) => {
      const isExist = prevPoke.some((item) => item.id === poke.id);
      if (isExist) return prevPoke; 
      return [...prevPoke, poke];
    });
  };

  return (
    <div className="container">
      <div className="controls">
        <button onClick={prevPoke} disabled={number <= 1 || loading}>Previous</button>
        <span> No. {number}</span>
        <button onClick={nextPoke} disabled={loading}>Next</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        poke && (
          <div className="poke-card">
            <h1>{poke.name}</h1>
            <button onClick={addFav}>Add to favourite</button>
            <br />
            <img
              src={poke.sprites?.other?.home?.front_default || poke.sprites?.front_default}
              alt={poke.name}
            />
            <h3>Abilities:</h3>
            <ul>
              {/* แก้ไขชื่อพารามิเตอร์ abli -> abil */}
              {poke.abilities?.map((abil) => (
                <li key={abil.ability.name}>{abil.ability.name}</li>
              ))}
            </ul>
          </div>
        )
      )}

      <div className="favpoke">
        <FavPoke fav={fav} />
      </div>
    </div>
  );
}

export default App;
