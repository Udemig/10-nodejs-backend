const Hero = ({ movie }) => {
  console.log(movie);
  return (
    <div className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Arkaplan */}
      <img src={movie.image} alt="film" className="backdrop" />
      <div className="absolute inset-0 bg-linear-to-r from-zinc-950/50 via-zinc-950/30 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950/50 via-transparent" />
    </div>
  );
};

export default Hero;
