const Sort = ({ setOrder }) => {
  return (
    <select className="select" defaultValue="" onChange={(e) => setOrder(e.target.value)}>
      <option value="" disabled>
        Süreye göre sırala
      </option>
      <option value="asc">Artan</option>
      <option value="desc">Azalan</option>
    </select>
  );
};

export default Sort;
