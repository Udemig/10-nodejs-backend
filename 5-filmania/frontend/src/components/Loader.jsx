import { LoaderCircle } from "lucide-react";

const Loader = () => {
  return (
    <div className="grid min-h-screen place-items-center">
      <LoaderCircle className="size-10 animate-spin text-fuchsia-500" />
    </div>
  );
};

export default Loader;
