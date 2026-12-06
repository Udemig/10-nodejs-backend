const fs = require("fs");
const path = require("path");

// json dosyasının yolu
const filePath = path.join(__dirname, "../data/movies.json");

// json dosyasındaki filmleri oku ve js dizisine çevir
const readMovies = () => JSON.parse(fs.readFileSync(filePath, "utf-8"));

// gelen diziyi json dosyasına yaz
const writeMovies = (movies) => fs.writeFileSync(filePath, JSON.stringify(movies), "utf-8");

module.exports = { readMovies, writeMovies };
