import { Card } from "./DigimonCard";

const InfoCard = ({ card, onDelete, onEdit }) => {
  return (
    <div className="card">

      <h3>{card.title}</h3>

      <p>{card.description}</p>

      <button onClick={() => onEdit(card)}>Editar</button>

      <button onClick={() => onDelete(card.id)}>Eliminar</button>

    </div>
  );
};

export default InfoCard;