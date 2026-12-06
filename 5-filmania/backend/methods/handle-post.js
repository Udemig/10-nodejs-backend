const bodyParser = require("../utils/body-parser");
const crypto = require("crypto");
const { readMovies, writeMovies } = require("../utils/movie-data");
const validateData = require("../utils/validate-data");

const handlePost = async (req, res) => {
  // isteğin body bölümünde gelen içeriğe eriş
  const body = await bodyParser(req);

  // body verisinin doğruluğunu kontrol et
  if (!validateData(body, res)) return;

  // kaydediğceğimiz film nesnesine id değeri ekle
  body.id = crypto.randomUUID();

  // json dosyasının içieriğini al
  const movieData = readMovies();

  // yeni filmi diziye ekle
  movieData.push(body);

  // json dosyasını güncellez
  writeMovies(movieData);

  // client'a yanıt gönder
  res.writeHead(201);
  return res.end(JSON.stringify({ success: true, message: "Film oluşturuldu", movie: body }));
};

module.exports = handlePost;
