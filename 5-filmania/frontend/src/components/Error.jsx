import { RotateCw, TriangleAlert } from "lucide-react";

const Error = ({ message, refetch }) => {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="box w-full max-w-md text-center">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-red-500/10">
          <TriangleAlert className="size-7 text-red-400" />
        </div>

        <h1 className="mb-2 font-display text-2xl font-bold">Üzgünüz, bir sorun oluştu</h1>

        <p className="mb-6 text-sm text-zinc-400">{message}</p>

        <button className="btn-primary" onClick={() => refetch()}>
          <RotateCw className="size-4" />
          Tekrar Dene
        </button>
      </div>
    </div>
  );
};

export default Error;
