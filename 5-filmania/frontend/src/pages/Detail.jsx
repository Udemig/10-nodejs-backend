import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import api from "../service/api";
import Loader from "../components/Loader";
import Error from "../components/Error";
import { ArrowLeft, Calendar, Clock, Globe, Star } from "lucide-react";
import { Link } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";

const Detail = () => {
  // url'den id parametresini al
  const { id } = useParams();

  // api'dan film bilgilerini al
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => api.get(`/movies/${id}`),
    select: (res) => res.data,
  });

  if (isLoading) return <Loader />;

  if (error) return <Error message={error.message} refetch={refetch} />;

  // başlığın altında gösterilecek bilgiler
  const infoArray = [
    { icon: Star, value: data.rating, className: "fill-amber-400 text-amber-400" },
    { icon: Calendar, value: data.year },
    { icon: Clock, value: data.duration },
    { icon: Globe, value: data.language },
  ];

  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={data.image} className="backdrop" />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/70" />

        <div className="relative mx-auto grid max-w-6xl animate-fade-in gap-12 px-6 pb-16 pt-32 md:grid-cols-[300px_1fr]">
          {/* Afiş */}
          <div className="relative self-start">
            <div className="poster-glow opacity-10" />
            <img
              src={data.image}
              alt={data.title}
              className="relative w-full rounded-2xl ring-1 ring-white/20"
            />
          </div>

          {/* İçerik */}
          <div className="space-y-7">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft className="size-4" />
              Tüm Filmler
            </Link>

            <div className="flex flex-wrap gap-2">
              {data.genre.map((genre) => (
                <span key={genre} className="chip">
                  {genre}
                </span>
              ))}
            </div>

            <h1 className="page-title">{data.title}</h1>

            <div className="flex flex-wrap gap-3">
              {infoArray.map(({ icon: Icon, value, className }) => (
                <span key={value} className="pill">
                  <Icon className={`size-4 ${className || "text-zinc-400"}`} />
                  {value}
                </span>
              ))}
            </div>

            <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">{data.description}</p>

            {/* Ekip */}
            <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-12">
              <div>
                <h3 className="label mb-3">Yönetmen</h3>
                <p className="font-semibold">{data.director}</p>
              </div>

              <div>
                <h3 className="label mb-3">Oyuncular</h3>
                <div className="flex flex-wrap gap-2">
                  {data.cast.map((actor) => (
                    <span key={actor} className="pill py-1 pl-1 pr-3 font-normal">
                      {/* İsim baş harfi */}
                      <span className="avatar">{actor[0]}</span>
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <DeleteButton id={data.id} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Detail;
