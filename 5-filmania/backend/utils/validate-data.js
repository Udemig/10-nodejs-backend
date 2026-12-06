// client'dan body'de beklediğimiz alanlar
const keys = [
  "title",
  "year",
  "genre",
  "rating",
  "description",
  "director",
  "cast",
  "duration",
  "language",
  "image",
];

// body nesnesi içerisinde eksik bir alan var mı kontrol et
// geriye true / false döndürür ki çağırdığımız yerde fonksiyonu durdurabilelim
const validateData = (body, res) => {
  // body'deki keyleri kontrol et
  const missingFields = keys.filter((key) => !body[key]);

  // eksik alan varsa
  if (missingFields.length > 0) {
    res.writeHead(400);
    res.end(
      JSON.stringify({ success: false, message: "Gönderdiğiniz bilgiler eksik", missingFields }),
    );
    return false;
  }

  // eksik alan yoksa
  return true;
};

module.exports = validateData;
