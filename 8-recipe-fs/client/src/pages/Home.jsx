import Filter from "./../components/home/Filter";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "./../utils/api";
import Loader from "./../components/shared/Loader";
import Error from "./../components/shared/Error";
import Sort from "./../components/home/Sort";
import { SearchX } from "lucide-react";
import Card from "./../components/home/Card";
import { useDebounce } from "@uidotdev/usehooks";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [order, setOrder] = useState(null);

  // DEBOUNCE: state'i her tuş vuruşunda değil, kullanıcı yazmayı bıraktıktan 500ms sonra günceller
  // Böylece her harfte değil, yazma bitince api isteği atarız
  const debouncedSearch = useDebounce(searchTerm, 500);

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["recipes", order, debouncedSearch],
    queryFn: () => api.get("/recipes", { params: { order, search: debouncedSearch } }),
    select: (res) => res.data.data,
  });

  return (
    <div className="container-lg">
      <Filter setSearchTerm={setSearchTerm} />

      <section className="section">
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Error message={error.message} refetch={refetch} />
        ) : (
          <>
            <div className="list-header">
              <div>
                <h1 className="page-title">Tarifler</h1>
                <h1 className="page-desc">{data.length} tarif bulundu</h1>
              </div>

              <Sort setOrder={setOrder} />
            </div>

            {data.length === 0 ? (
              <div className="empty">
                <SearchX className="size-10" />
                <p>Aramanıza uygun tarif bulunamadı</p>
              </div>
            ) : (
              <div className="grid-cards">
                {data.map((recipe) => (
                  <Card key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
