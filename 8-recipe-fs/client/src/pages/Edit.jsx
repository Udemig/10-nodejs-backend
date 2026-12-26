import Form from "../components/shared/Form";
import { useMutation, useQuery } from "@tanstack/react-query";
import api from "./../utils/api";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "./../components/shared/Loader";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["recipe", id],
    queryFn: () => api.get(`/recipes/${id}`),
    select: (res) => res.data.data,
  });

  const { isPending, mutate } = useMutation({
    mutationFn: (recipeData) => api.put(`/recipes/${id}`, recipeData),
    onSuccess: () => {
      toast.success("Tarif güncellendi");
      navigate(`/tarif/${id}`);
    },
    onError: () => toast.error("Bir sorun oluştu"),
  });

  if (isLoading) return <Loader />;

  return (
    <div className="container-md">
      <h1 className="page-title">Tarifi Düzenle</h1>
      <p className="page-desc">Tarifi düzenlemek için formu doldurun</p>

      <Form recipeData={data} mutate={mutate} isPending={isPending} />
    </div>
  );
};

export default Edit;
