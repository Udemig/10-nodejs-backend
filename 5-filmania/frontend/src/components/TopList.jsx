import { Link } from "react-router-dom";

const TopList = ({ movies }) => {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10">
      <p className="eyebrow">Listeler</p>
      <h2 className="section-title mb-6">Top 10 Film</h2>

      <div className="-mx-6 flex gap-4 overflow-x-auto px-6 pb-6 scrollbar-none">
        {movies.map((movie, index) => (
          <Link to={`/movie/${movie.id}`} className="group flex shrink-0 items-end">
            <span className="top-number">{index + 1}</span>

            <img src={movie.image} alt={movie.title} className="top-poster" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopList;
