import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import api from "../utils/api";
import Loader from "../components/shared/Loader";
import Error from "../components/shared/Error";
import { ChevronLeft, Clock, Flag, Utensils } from "lucide-react";
import DeleteButton from "../components/detail/DeleteButton";

const Detail = () => {
  const { id } = useParams();

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["recipe", id],
    queryFn: () => api.get(`/recipes/${id}`),
    select: (res) => res.data.data,
  });

  if (isLoading) return <Loader />;

  if (error) return <Error message={error.message} refetch={refetch} />;

  return (
    <div className="container-sm">
      {/* Butonlar */}
      <div className="detail-bar">
        <Link to={-1} className="back-link">
          <ChevronLeft />
          <span>Geri</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link to={`/düzenle/${id}`} className="btn btn-sm btn-outline">
            Düzenle
          </Link>

          <DeleteButton id={id} />
        </div>
      </div>

      {/* Detaylar */}
      <div className="section mt-10">
        <h1 className="page-title text-3xl mb-4">{data.name}</h1>

        <div className="badges mb-6">
          <span className="badge">
            <Utensils className="size-4" /> {data.category}
          </span>
          <span className="badge">
            <Clock className="size-4" /> {data.time} dk
          </span>
          <span className="badge">
            <Flag className="size-4" /> {data.country}
          </span>
        </div>

        <img src={data.image} alt={data.name} className="detail-img" />

        <section className="section">
          <h2 className="title">Malzemeler</h2>

          <ul className="list">
            {data.ingredients.map((item, key) => (
              <li key={key} className="ul-item">
                <span className="dot" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2 className="title">Hazırlanış</h2>

          <ul className="list">
            {data.instructions.map((item, key) => (
              <li key={key} className="ul-item">
                <span className="dot" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        {data.serving && (
          <section className="serving">
            <h2 className="title mb-2">Sunum Önerisi</h2>
            <p className="text-stone-600">{data.serving}</p>
          </section>
        )}
      </div>
    </div>
  );
};

export default Detail;
