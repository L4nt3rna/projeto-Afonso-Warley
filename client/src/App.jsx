import { useState, useEffect } from "react";
import Item from "./Item.jsx";

const API = "http://localhost:3000/api/cortes";

function App() {
  const [cortes, setCortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => setCortes(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <main><p>A carregar...</p></main>;
  }

  if (error) {
    return <main><p>Erro: {error}</p></main>;
  }

  return (
    <>
      <h1>Cortes de carne</h1>

      <ul>
        {cortes.map((corte) => (
          <Item key={corte.id} {...corte} onDelete={() => {}} />
        ))}
      </ul>
    </>
  );
}

export default App;
