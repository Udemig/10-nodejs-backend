/*
 ! Nodejs url Module
 * url modülü, bir web adresini parçalarına ayırmamızı sağlar
*/

const { ChildProcess } = require("node:child_process");

const exampleUrl = "http://localhost:3000/products/phone?category=apple&page=2#reviews";

const address = new URL(exampleUrl);

//! Protocol
// Web sitesine hangi yöntemle bağlanıldığını gösterir
// Örnek: http https ftp
console.log(address.protocol);

//! Hostname
// Sitenin alan adıdır (domain)
// Örnek: www.example.com
console.log(address.hostname);

//! Port
// Sunucunun hangi kapıdan çalıştığını gösterir
console.log(address.port); // :3000

//! Pathname / Sayfa yolu
// Kullanıcının hangi sayfa veya route'a gitmek istediğini gösterir.
console.log(address.pathname); // /products/phone

//! Query string / Search Params
// Url üzerinden ekstra bilgi göndermek için kullanılan parametrelerdir.
// Genellikle filtreleme arama ve sayfalalama işlemlerinde kullanılır
// ?category=apple&page=2
console.log(address.search); // ?category=apple&page=2
console.log(address.searchParams.get("category")); // apple
console.log(address.searchParams.get("page")); // 2

//! Hash / Fragment
// Sayfanın belirli bir bölümüne gitmek için kullanılır
// #reviews
console.log(address.hash);

console.log(address);
