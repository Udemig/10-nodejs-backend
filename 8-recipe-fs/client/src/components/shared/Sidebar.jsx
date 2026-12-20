import { NavLink } from "react-router-dom";
import { links } from "./../../utils/constants";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <img src="/logo.jpg" alt="logo" className="logo" />

      <nav className="flex flex-col gap-2">
        {links.map((item, key) => (
          <NavLink to={item.path} key={key} className="nav-link">
            {item.icon}
            <span className="max-md:hidden">{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-3 max-md:hidden">
        <p className="text-sm text-stone-500">Günlük haberleri al</p>
        <button className="btn btn-sm justify-center">Abone Ol</button>
      </div>
    </aside>
  );
};

export default Sidebar;
