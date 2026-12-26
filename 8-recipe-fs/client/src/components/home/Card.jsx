import { Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ recipe }) => {
  return (
    <Link to={`/tarif/${recipe.id}`} className="card">
      <div className="card-img-box">
        <img src={recipe.image} alt={recipe.name} className="card-img" />

        <span className="card-time">
          <Clock className="size-4" />
          {recipe.time} dk
        </span>
      </div>

      <h2 className="card-title">{recipe.name}</h2>
      <p className="card-category">{recipe.category}</p>

      <div className="chips">
        {recipe.ingredients.slice(0, 2).map((ingredient, key) => (
          <span key={key} className="chip">
            {ingredient}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default Card;
