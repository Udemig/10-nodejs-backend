const { readMovies, writeMovies } = require("../utils/movie-data");
const handleNotFound = require("./handle-not-found");

const handleDelete = (req, res) => {
  // url'deki id parametresine eriş
  const id = req.url.split("/")[2];

  // json dosyasındaki verileri al
  const movieData = readMovies();

  // parametre olarak gelen id'li fimi dizide ara
  const movie = movieData.find((movie) => movie.id === id);

  // film bulunamdıysa 404 döndür
  if (!movie) return handleNotFound(req, res);

  // id'si bilinen filmi diziden kaldır
  const filtred = movieData.filter((movie) => movie.id !== id);

  // json dosyasını güncelle
  writeMovies(filtred);

  // client'a yanıt gönder
  res.writeHead(204);
  return res.end();
};

module.exports = handleDelete;
