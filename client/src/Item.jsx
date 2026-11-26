function Item({ id, nome, animal, horas, onDelete }) {
  return (
    <li>
      <b>{nome}</b> — {animal}, {horas} h de preparação{" "}
      <button onClick={() => onDelete(id)}>Apagar</button>
    </li>
  );
}

export default Item;
