const handleOptions = (req, res) => {
  // Tarayıcı bir POST|PUT|PATCH|DELETE isteği atmadan önce bu isteği kabul edilip edilmediğini kontrol etmek için bir OPTIONS isteği atar

  // OPTIONS'a backendden yanıt göndermezsek, frontend istek türünün kabul edilmediğini anlar ve asıl isteği göndermez

  // Eğer OPTIONS'a doğru header'larla yanıt gönderirsek frontend asıl isteği gönderir

  //* hangi isteklere izin verdiğimizi söyleyelim
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");

  //* isteğin body kısmında veri gönderimesine izin verelim
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  //* 204 olumlu yanıt gönder
  res.writeHead(204);
  res.end();
};

module.exports = handleOptions;
