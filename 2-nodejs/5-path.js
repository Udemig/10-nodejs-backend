const path = require("path");

/*
 * Sorun:
   Node.js'te bir dosyayı okumak istediğimizde genellikle ./veriler.json gibi göreceli (relative) bir yol kullanma eğilimindeyiz. Ancak Node.js'te ./ ifadesi, kodun bulunduğu dosyayı değil, komut satırını (terminali) nerede açtığınızı referans alır.
*/

//! __dirname
// İçinde yazıldığı dosyanın bilgisayardaki tam klasör yolunu veren, Node.js'e gömülü global bir değişkendir
console.log("Dosyanın bulunduğu klasörün yolu", __dirname);
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs

//! __filename
// Dosya ismiyle birlikte dosyanın bilgisayardaki tam yolunu verir
console.log("Dosyanın yolu", __filename);
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs\5-path.js

//! path.baseName()
// bir dosya yolunun en son kısmını verir
console.log("basename:", path.basename(__filename)); // 5-path.js
console.log("basename:", path.basename(__filename, ".js")); // 5-path

//! path.dirName()
// verilenen dosya yolunun klasör kısmını verir
console.log("dirname:", path.dirname(__filename));
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs

//! path.extname()
// dosya uzantısını verir
console.log("extname:", path.extname("temel.jsx")); //.jsx

//! path.join()
// parçaları işletim sistemine uygun bir şekilde birleştirir
const filePathExa = __dirname + "/assets/notlar.txt"; // bazı işletim sistemlerinde sorun çıkarır

console.log(path.join(__dirname, "assets", "notlar.txt"));
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs\assets\notlar.txt

//! path.resolve()
// verilen parçaları kullanarak mutlak bir yol oluşturur
console.log("resolve:", path.resolve("challange", "makale.txt"));
// C:\Users\furka\Desktop\10-nodejs-backend\2-nodejs\challange\makale.txt
