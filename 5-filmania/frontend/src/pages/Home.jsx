import { useQuery } from "@tanstack/react-query";
import api from "./../service/api";
import Loader from "../components/Loader";
import Error from "../components/Error";
import Hero from "../components/Hero";
import TopList from "../components/TopList";
import { Search, SearchX } from "lucide-react";
import { useState } from "react";
import Card from "../components/Card";

const Home = () => {
  const [searchValue, setSearchValue] = useState("");

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["movies"],
    queryFn: () => api.get("/movies"),
    select: (res) => res.data,
  });

  if (isLoading) return <Loader />;

  if (error) return <Error message={error.message} refetch={refetch} />;

  // filmleri puana göre büyükten küçüğe sırala
  const sortedMovies = [...data].sort((a, b) => b.rating - a.rating);

  // aranan kelimeyle eşleşen filmleri al
  const filtredMovies = data.filter((movie) => {
    // aranabilecek bütün alanarı tek bir metinde birleştir
    const text = [movie.title, movie.director, movie.year, ...movie.cast, ...movie.genre]
      .join(" ")
      .toLowerCase();

    return text.includes(searchValue);
  });

  return (
    <div>
      <Hero movie={sortedMovies[0]} />

      <TopList movies={sortedMovies.slice(0, 10)} />

      <section id="filmler" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16">
        {/* Başlık + arama */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Keşfet</p>
            <h2 className="section-title">
              Tüm Filmler <span className="text-zinc-600">({filtredMovies.length})</span>
            </h2>
          </div>

          <div className="relative md:w-80">
            <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              className="input rounded-full pl-12"
              placeholder="Film, yönetmen veya oyuncu ara"
              onChange={(e) => setSearchValue(e.target.value.trim().toLowerCase())}
            />
          </div>
        </div>

        {/* Filmler */}
        {filtredMovies.length === 0 ? (
          <div className="py-20 text-center text-zinc-500">
            <SearchX className="mx-auto mb-4 size-12" />
            <p>Aramanızla eşleşen film bulunamadı</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {filtredMovies.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
