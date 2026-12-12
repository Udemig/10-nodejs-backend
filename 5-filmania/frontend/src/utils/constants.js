export const INPUTS = [
  { name: "title", label: "Başlık", placeholder: "Inception" },
  { name: "director", label: "Yönetmen", placeholder: "Christopher Nolan" },
  { name: "description", label: "Açıklama", type: "textarea", placeholder: "Filmin kısa özeti..." },
  { name: "image", label: "Afiş (URL)", type: "url", placeholder: "https://..." },
  { name: "language", label: "Dil", placeholder: "İngilizce" },
  {
    name: "cast",
    label: "Oyuncular (virgülle ayırınız)",
    placeholder: "Leonardo DiCaprio, Tom Hardy",
  },
  { name: "genre", label: "Türler (virgülle ayırınız)", placeholder: "Aksiyon, Bilim Kurgu" },
  { name: "duration", label: "Süre (dakika)", type: "number", min: 3, placeholder: "148" },
  { name: "rating", label: "Puan", type: "number", min: 1, max: 10, step: 0.1, placeholder: "8.8" },
  {
    name: "year",
    label: "Yıl",
    type: "number",
    min: 1900,
    max: new Date().getFullYear(),
    placeholder: "2010",
  },
];
