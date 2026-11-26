import { useState, useEffect } from "react";
import Item from "./Item.jsx";

const API = "http://localhost:3000/api/cortes";

function App() {
  const [cortes, setCortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [filtro, setFiltro] = useState("Todos");
  const [pesquisa, setPesquisa] = useState("");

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

  function handleDelete(id) {
    setDeleteError("");

    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(`${res.status}: ${data.error}`);
        }
        setCortes((atuais) => atuais.filter((corte) => corte.id !== id));
      })
      .catch((err) => setDeleteError(err.message));
  }

  if (loading) {
    return <main><p>A carregar...</p></main>;
  }

  if (error) {
    return <main><p>Erro: {error}</p></main>;
  }

  const animais = [...new Set(cortes.map((corte) => corte.animal))];

  const visiveis = cortes
    .filter((corte) => filtro === "Todos" || corte.animal === filtro)
    .filter((corte) => corte.nome.toLowerCase().includes(pesquisa.toLowerCase()));

  return (
    <>
      <h1>Cortes de carne</h1>

      <div>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="Todos">Todos os animais</option>
          {animais.map((animal) => (
            <option key={animal} value={animal}>{animal}</option>
          ))}
        </select>

        <input
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Procurar pelo nome..."
        />
      </div>

      <p>A mostrar {visiveis.length} de {cortes.length}</p>

      {deleteError && <p>Erro ao apagar: {deleteError}</p>}

      {visiveis.length === 0 ? (
        <p>Nenhum corte corresponde.</p>
      ) : (
        <ul>
          {visiveis.map((corte) => (
            <Item key={corte.id} {...corte} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
