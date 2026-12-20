import Filter from "./../components/home/Filter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "./../utils/api";
import Loader from "./../components/shared/Loader";
import Error from "./../components/shared/Error";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState(null);

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["recipes"],
    queryFn: () => api.get("/recipes"),
    select: (res) => res.data.data,
  });

  return (
    <div className="container-lg">
      <Filter setSearchTerm={setSearchTerm} />

      <section className="section">
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Error />
        ) : (
          <>
            <div className="list-header">
              <div>
                <h1 className="page-title">Tarifler</h1>
                <h1 className="page-desc">{data.length} tarif bulundu</h1>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
