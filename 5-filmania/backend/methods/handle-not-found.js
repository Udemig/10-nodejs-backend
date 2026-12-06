const handleNotFound = (req, res) => {
  // yanıtın durum kodunu belirle
  res.statusCode = 404;

  // yanıtın içeriğini belirle
  return res.end(JSON.stringify({ success: false, message: "Aradığınız kaynak mevcut değil" }));
};

module.exports = handleNotFound;
