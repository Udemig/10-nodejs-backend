const fs = require("fs").promises;

async function metniBuyutVeKaydet() {
  try {
    // 1. makale.txt dosyasını okuyun
    const metin = await fs.readFile("./challange/makale.txt", "utf-8");

    // 2. okuduğunuz metni .toUpperCase() ile büyütün
    const buyukMetin = metin.toUpperCase();

    // 3. büyüttüğünüz metni yeni makale.txt dosyasına tekrar yazın
    await fs.writeFile("./challange/makale.txt", buyukMetin, "utf-8");

    console.log("İşlem başarıyla tamamlandı");
  } catch (error) {
    console.log("Hata yakalandı:", error.message);
  }
}

metniBuyutVeKaydet();
