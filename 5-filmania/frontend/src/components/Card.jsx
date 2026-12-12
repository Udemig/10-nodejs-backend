import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="card group">
      {/* Afiş */}
      <img src={movie.image} alt={movie.title} className="size-full" />

      {/* Alttan karartma */}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />

      {/* Puan */}
      <span className="rating-badge">
        <Star className="size-3.5 fill-amber-400 text-amber-400" />
        {movie.rating}
      </span>

      {/* Bilgiler */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="font-display text-lg font-bold leading-tight">{movie.title}</h3>
        <p className="mt-1 text-xs text-zinc-400">
          {movie.year} • {movie.duration}
        </p>
        <p className="card-description">{movie.description}</p>
      </div>
    </Link>
  );
};

export default Card;
