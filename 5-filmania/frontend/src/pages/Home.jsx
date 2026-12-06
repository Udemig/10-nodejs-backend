import { useQuery } from "@tanstack/react-query";
import api from "./../service/api";
import Loader from "../components/Loader";
import Error from "../components/Error";
import Hero from "../components/Hero";
import TopList from "../components/TopList";

const Home = () => {
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["movies"],
    queryFn: () => api.get("/movies"),
    select: (res) => res.data,
  });

  if (isLoading) return <Loader />;

  if (error) return <Error message={error.message} refetch={refetch} />;

  // filmleri puana göre büyükten küçüğe sırala
  const sortedMovies = [...data].sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <Hero movie={sortedMovies[0]} />

      <TopList movies={sortedMovies.slice(0, 10)} />
    </div>
  );
};

export default Home;
