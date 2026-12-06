const { readMovies } = require("../utils/movie-data");
const handleNotFound = require("../methods/handle-not-found");

const handleGet = (req, res) => {
  // url'den id değerini al
  const id = req.url.split("/")[2];

  // json dosyasındaki içeriğe eriş
  const movies = readMovies();

  // url'de id değeri yoksa bütün filmleri gönder
  if (!id) return res.end(JSON.stringify(movies));

  // urle parametre olarak eklenen id'li filmi ara
  const movie = movies.find((movie) => movie.id === id);

  // film bulunamadıysa 404 döndür
  if (!movie) return handleNotFound(req, res);

  // film verisini client'a gönder
  return res.end(JSON.stringify(movie));
};

module.exports = handleGet;
