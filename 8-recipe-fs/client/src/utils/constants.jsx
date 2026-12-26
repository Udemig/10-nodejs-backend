import { House, DiamondPlus, Telescope, Heart, Settings } from "lucide-react";

export const links = [
  {
    icon: <House />,
    title: "Anasayfa",
    path: "/",
  },
  {
    icon: <DiamondPlus />,
    title: "Oluştur",
    path: "/ekle",
  },
  {
    icon: <Telescope />,
    title: "Keşfet",
    path: "/keşfet",
  },
  {
    icon: <Heart />,
    title: "Favoriler",
    path: "/favoriler",
  },
  {
    icon: <Settings />,
    title: "Ayarlar",
    path: "/ayarlar",
  },
];

// formdaki metin inputlarının bilgileri
export const inputs = [
  { name: "name", label: "Tarif Adı", placeholder: "Örn: Mercimek Çorbası" },
  { name: "category", label: "Kategori", placeholder: "Örn: Çorba, Ana Yemek, Tatlı" },
  { name: "country", label: "Ülke", placeholder: "Örn: Türkiye" },
  { name: "time", label: "Hazırlama Süresi (dakika)", placeholder: "Örn: 30", type: "number" },
  { name: "image", label: "Resim URL", placeholder: "Örn: https://unsplash.com/foto.jpg" },
];
