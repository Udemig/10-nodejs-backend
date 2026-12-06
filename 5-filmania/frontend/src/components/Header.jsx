import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="header-bar">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="logo" className="size-10" />
          <span className="font-display text-2xl font-extrabold tracking-tight">
            Film<span className="text-gradient">ania</span>
          </span>
        </Link>

        <Link to="/create" className="btn btn-primary px-4 py-2 text-sm">
          <Plus className="size-4" />
          Film Ekle
        </Link>
      </div>
    </header>
  );
};

export default Header;
