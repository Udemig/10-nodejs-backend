import { readDB, validateRecipe, writeDB } from "./../utils/index.js";
const recipes = readDB();

const getAllRecipes = (req, res) => {
  // urldeki search parametresine eriş
  const searchTerm = req.query?.search?.toLowerCase();

  // tarif verilerinin kopyasını oluştur
  let filtred = [...recipes];

  // eğer search paramtresi varsa filtrele
  if (searchTerm) {
    filtred = recipes.filter((i) => i.name.toLowerCase().includes(searchTerm));
  }

  // eğer order parametresi varsa sırala
  if (req.query.order) {
    filtred.sort((a, b) => (req.query.order === "asc" ? a.time - b.time : b.time - a.time));
  }

  res.status(200).json({
    message: "Tarifler listelendi",
    results: filtred.length,
    data: filtred,
  });
};

const getOneRecipe = (req, res) => {
  // parametre olarak gelen id değerine eriş
  const id = req.params.id;

  // id'yi dizide ara
  const found = recipes.find((i) => i.id == id);

  // bulunamadıysa:
  if (!found) return res.status(404).json({ message: "Aradığınız tarif bulunamadı" });

  // yanıt gönder
  res.status(200).json({
    message: "Tarif bulundu",
    data: found,
  });
};

const createRecipe = (req, res) => {
  // client'dan gelen veri geçerli mi kontrol et
  const isValid = validateRecipe(req.body);
  if (!isValid) {
    return res.status(400).json({ message: "Gönderdiğiniz veri hatalı" });
  }

  // veriye id ekle
  const newRecipe = {
    ...req.body,
    id: crypto.randomUUID(),
  };

  // tarifi diziye ekle ve db.json'ı güncelle
  recipes.push(newRecipe);
  writeDB(recipes);

  res.status(201).json({
    message: "Tarif oluşturuldu",
    data: newRecipe,
  });
};

const updateRecipe = (req, res) => {
  // güncelleneceik elemanın sırasını bul
  const index = recipes.findIndex((i) => i.id === req.params.id);

  // tarif bulunamadıysa
  if (index === -1) return res.status(404).json({ message: "Tarif bulunamadı" });

  // body'den gelen veri yanlış formattaysa
  if (!validateRecipe(req.body))
    return res.status(400).json({ message: "Eksik veya hatalı veri gönderdiniz" });

  // güncellenen tarif nesnesi
  const updatedRecipe = { ...recipes[index], ...req.body, id: recipes[index].id };

  // diziye ve db.json'u güncelle
  recipes.splice(index, 1, updatedRecipe);
  writeDB(recipes);

  res.status(200).json({
    message: "Tarif güncellendi",
    data: updatedRecipe,
  });
};

const deleteRecipe = (req, res) => {
  // parametre olarak gelen id geçerli mi?
  const index = recipes.findIndex((i) => i.id === req.params.id);

  // tarif bulunamadıysa
  if (index === -1) return res.status(404).json({ message: "Tarif bulunamadı" });

  // diziden tarifi kaldır ve db.json'u güncelle
  recipes.splice(index, 1);
  writeDB(recipes);

  res.status(204).send();
};

export { getAllRecipes, getOneRecipe, createRecipe, updateRecipe, deleteRecipe };
