function Item({ nome, animal, horas }) {
  return (
    <li>
      <b>{nome}</b> — {animal}, {horas} h de preparação
    </li>
  );
}

export default Item;
