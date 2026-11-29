const path = require("path");

/*
 * Senaryo: Kullanıcı profil resmi yükleme kontrolü
 * Bir web uygulamasından profil resmi yükleniyor. Biz de dosyanın:
 * dosya adını alıyoruz
 * uzantısını kontrol ediyoruz
 * kaydedileceği klasör yolunu oluşturuyoruz
 */

function uploadProfileImage(file) {
  // izin verilen uzantılar
  const allowedExtensions = [".jpg", ".jpeg", ".png"];

  // dosya adına eriş
  const filename = path.basename(file.originalname); // profile-photo.gif

  // dosya uzantısına eriş
  const fileExtension = path.extname(filename); // .gif

  // dosya uzantısı izin verilen bir formatta değilse hata ver
  if (!allowedExtensions.includes(fileExtension))
    return "Sadece jpeg,jpg,png formatları destekleniyor";

  // dosyanın kaydedileceği yolu belirle
  const uploadPath = path.join(__dirname, "uploads", "profiles", filename);

  return `Dosya başarıyla yüklenicek: ${uploadPath}`;
}

console.log(uploadProfileImage({ originalname: "/x/profile-photo.png" }));
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs\uploads\profiles\profile-photo.png
