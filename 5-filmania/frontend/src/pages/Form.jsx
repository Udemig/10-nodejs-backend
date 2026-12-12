import Input from "../components/Input";
import { INPUTS } from "./../utils/constants";
import { Link, useNavigate } from "react-router-dom";
import { Clapperboard, Star } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "./../service/api";
import { toast } from "react-toastify";

const Form = () => {
  const navigate = useNavigate();

  // sağadaki önizleme kartında göstermek için formdaki güncele değerler
  const [preview, setPreview] = useState({});


  // api isteğini ayarla
  const { isPending, mutate } = useMutation({
    mutationFn: (body) => api.post("/movies", body),
    onSuccess: (res) => {
      toast.success("Yeni film oluşturuldu");
      navigate(`/movie/${res.data.movie.id}`);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Hata oluştu");
    },
  });

  // herhangi bir input değiştiğinde önizlemeyi güncelle
  const handleChange = (e) => {
    const formData = new FormData(e.currentTarget);
    setPreview(Object.fromEntries(formData.entries()));
  };

  // form gönderilince
  const handleSubmit = (e) => {
    e.preventDefault();

    // api'a gönderilecek body
    const body = { ...preview };

    // cast ve genre verilerini dizi formatına çevi
    body.genre = preview.genre.split(",").map((i) => i.trim());
    body.cast = preview.cast.split(",").map((i) => i.trim());

    // filmin süresi s/dk formatına çevir 128 ==== 2s 8dk
    const hour = Math.floor(body.duration / 60);
    const minute = body.duration % 60;
    body.duration = `${hour}s ${minute}dk`;

    // api isteği at
    mutate(body);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Arkaplan ışığı */}
      <div className="absolute -top-40 left-1/2 size-150 -translate-x-1/2 rounded-full bg-fuchsia-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-32">
        <div className="mb-10 animate-fade-in">
          <p className="eyebrow">Arşive katkı yap</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Yeni Film Ekle
          </h1>
        </div>

        <div className="grid animate-fade-in gap-8 lg:grid-cols-[1fr_300px]">
          {/* Form */}
          <form className="box" onChange={handleChange} onSubmit={handleSubmit}>
            {/* inputlar */}
            <div className="grid gap-5 md:grid-cols-2">
              {INPUTS.map((props) => (
                <Input key={props.name} {...props} />
              ))}
            </div>

            {/* butonlar */}
            <div className="mt-8 flex justify-end gap-3 border-t border-white/10 pt-6">
              <Link to="/" className="btn-secondary">
                Vazgeç
              </Link>

              <button type="submit" className="btn btn-primary" disabled={isPending}>
                {isPending ? "Yükleniyor..." : "Filmi Oluştur"}
              </button>
            </div>
          </form>

          {/* Canlı önizleme */}
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <p className="label">Önizleme</p>

            <div className="grid aspect-2/3 place-items-center overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/10">
              {preview.image ? (
                <img src={preview.image} className="size-full object-cover" />
              ) : (
                <div className="text-center text-zinc-600">
                  <Clapperboard className="mx-auto mb-2 size-10" />
                  <p className="text-sm">Afiş URL'si girin</p>
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold">{preview.title || "Film Adı"}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-zinc-400">
                <Star className="size-4 fill-amber-400 text-amber-400" /> {preview.rating || "-"} •{" "}
                {preview.year || "Yıl"}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Form;
