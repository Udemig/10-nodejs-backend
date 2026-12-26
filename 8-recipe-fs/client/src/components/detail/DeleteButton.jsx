import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import { toast } from "react-toastify";

const DeleteButton = ({ id }) => {
  const navigate = useNavigate();

  const { isPending, mutate } = useMutation({
    mutationFn: () => api.delete(`/recipes/${id}`),
    onSuccess: () => {
      toast.success("Tarif kaldırıldı");
      navigate("/");
    },
    onError: () => toast.error("İşlem başarısız"),
  });

  return (
    <button className="btn btn-sm btn-danger" onClick={() => mutate()} disabled={isPending}>
      Sil
    </button>
  );
};

export default DeleteButton;
