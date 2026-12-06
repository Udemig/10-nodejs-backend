const handleOptions = (req, res) => {
  return res.end(JSON.stringify({ message: "Options isteği atıldı" }));
};

module.exports = handleOptions;
