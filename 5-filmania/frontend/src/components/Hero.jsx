import { Clock, Info, Star, Trophy } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = ({ movie }) => {
  return (
    <div className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Arkaplan */}
      <img src={movie.image} alt="film" className="backdrop" />
      <div className="absolute inset-0 bg-linear-to-r from-zinc-950/50 via-zinc-950/30 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950/50 via-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-32 md:grid-cols-[1fr_auto]">
        {/* Yazılar */}
        <div className="animate-fade-in space-y-6">
          <span className="badge-gold">
            <Trophy className="size-4" />
            Arşivin en yüksek puanlu filmi
          </span>

          <h1 className="page-title">{movie.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-zinc-300">
            <span className="flex items-center gap-1.5 font-semibold">
              <Star className="size-5 fill-amber-400 text-amber-400" />
              {movie.rating}
            </span>
            <span>{movie.year}</span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" />
              {movie.duration}
            </span>
            <span className="rounded-md border border-white/20 px-2 py-0.5 text-xs">
              {movie.language}
            </span>
          </div>

          <p className="line-clamp-3 max-w-xl text-lg leading-relaxed text-zinc-300">
            {movie.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to={`/movie/${movie.id}`} className="btn-primary">
              <Info className="size-5" />
              Detayları Gör
            </Link>
            <Link href="#filmler" className="btn-secondary">
              Tüm Filmler
            </Link>
          </div>
        </div>

        {/* Afiş */}
        <Link to={`/movie/${movie.id}`} className="group relative hidden md:block">
          <div className="poster-glow group-hover:opacity-70" />
          <img src={movie.image} alt={movie.title} className="hero-poster" />
        </Link>
      </div>
    </div>
  );
};

export default Hero;
