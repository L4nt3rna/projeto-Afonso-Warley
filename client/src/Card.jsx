
import { useState } from "react";

function Card({ name, type, attack }) {
  const [likes, setLikes] = useState(0);

  return (
    <li>
      {attack >= 6 ? <b>{name}</b> : name} — {type}, ataque {attack}{" "}
      <button onClick={() => setLikes(likes + 1)}>♥ {likes}</button>
    </li>
  );
}

export default Card;
