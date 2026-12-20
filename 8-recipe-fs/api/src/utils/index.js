import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// bu dosyanın bulunduğu klasörün yoluna erişme
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// json dosyasındaki içeriği okuyup js formatında döndüren fonksiyon
export const readDB = () => {
  try {
    const jsonData = fs.readFileSync(__dirname + "./../data/db.json", "utf-8");

    return JSON.parse(jsonData);
  } catch (error) {
    console.log(error);
  }
};

// aldığı veriyi json formatına çevirip dosyaya yazan fonksiyon
export const writeDB = (data) => {
  try {
    fs.writeFileSync(__dirname + "./../data/db.json", JSON.stringify(data));
  } catch (err) {
    console.log(err);
  }
};

// isteğin body bölümünde gelen veriler eksiksiz mi kontrol eden fonksiyon
export const validateRecipe = (data) => {
  if (
    typeof data.name !== "string" ||
    typeof data.image !== "string" ||
    typeof data.country !== "string" ||
    typeof data.serving !== "string" ||
    typeof data.category !== "string" ||
    typeof data.time !== "number" ||
    !Array.isArray(data.ingredients) ||
    !Array.isArray(data.instructions)
  ) {
    return false;
  }

  return true;
};
