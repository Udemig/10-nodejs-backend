import Form from "../components/shared/Form";
import { useMutation } from "@tanstack/react-query";
import api from "./../utils/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();

  const { isPending, mutate } = useMutation({
    mutationFn: (recipeData) => api.post("/recipes", recipeData),
    onSuccess: (res) => {
      toast.success("Yeni tarif oluşturuldu");
      navigate(`/tarif/${res.data.data.id}`);
    },
    onError: () => toast.error("Bir sorun oluştu"),
  });

  return (
    <div className="container-md">
      <h1 className="page-title">Yeni Tarif Oluştur</h1>
      <p className="page-desc">Yeni bir tarif eklemek için formu doldurun</p>

      <Form mutate={mutate} isPending={isPending} />
    </div>
  );
};

export default Create;
