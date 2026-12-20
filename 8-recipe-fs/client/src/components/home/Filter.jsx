import { Search } from "lucide-react";

const Filter = ({ setSearchTerm }) => {
  return (
    <div className="search-box">
      <Search className="search-icon" />
      <input
        type="text"
        placeholder="Tarif ara.."
        className="input"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default Filter;
