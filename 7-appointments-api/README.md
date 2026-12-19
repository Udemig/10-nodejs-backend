# Express Hastane Randevu API

## Endpoint'ler

| Metot  | Adres                                 | İşlem                      | Başarı         |
| ------ | ------------------------------------- | -------------------------- | -------------- |
| GET    | `/api/appointments`                   | Randevuları listele        | 200            |
| GET    | `/api/appointments?doctor=Ali%20Kaya` | Doktor adına göre filtrele | 200            |
| GET    | `/api/appointments/:id`               | Randevu detayını getir     | 200            |
| POST   | `/api/appointments`                   | Randevu oluştur            | 201            |
| PATCH  | `/api/appointments/:id`               | Randevuyu güncelle         | 200            |
| DELETE | `/api/appointments/:id`               | Randevuyu sil              | 204 (gövdesiz) |

## Klasör yapısı

```text
controllers/  # CRUD işlemleri
routes/       # HTTP metotları ve yollar
data/         # JSON veri dosyası
middleware/   # İstekleri konsola yazan ara yazılım
utils/        # Dosyaya yazma fonksiyonu
server.js     # Express kurulumu ve sunucunun başlatılması
```
