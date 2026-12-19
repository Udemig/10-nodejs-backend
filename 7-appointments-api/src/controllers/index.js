const fs = require("fs");
const crypto = require("crypto");
const { read, write } = require("../utils");

// Sunucu başlarken randevurları dosyadan oku
const appointments = read();

exports.getAllAppointments = (req, res) => {
  // url'deki arama parametresine eriş
  const { doctor } = req.query;
  let results = appointments;

  // doctor parametresi varsa o doktorun tüm randevuları listele
  if (doctor) {
    results = appointments.filter((item) => item.doctor === doctor.trim());
  }

  res.status(200).json({
    message: "Randevular listelendi",
    results: results.length,
    data: results,
  });
};

exports.getOneAppointment = (req, res) => {
  // id parametresine eriş
  const { id } = req.params;

  // randevuyu listede ara
  const appointment = appointments.find((item) => item.id === id);

  // randevu listede yoksa hata döndür
  if (!appointment) return res.status(404).json({ message: "Randevu bulunamadı" });

  // randevu bulunduysa yanıt döndür
  res.status(200).json({
    message: "Randevu bulundu",
    data: appointment,
  });
};

exports.createAppointment = (req, res) => {
  // body'den gelen verilere eriş
  const { patient, doctor, department, date, notes = "" } = req.body;

  // zorunlu alanlar boş bırakılamaz
  const reqFields = [patient, doctor, department, date];
  if (reqFields.some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ message: "Hasta, doktor, bölüm ve tarih zorunludur" });
  }

  // yeni randevu nesnesini oluştur
  const newAppointment = {
    id: crypto.randomUUID(),
    patient: patient.trim(),
    doctor: doctor.trim(),
    department: department.trim(),
    date: date.trim(),
    status: "pending",
    notes,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  // yeni randevuyu randevular dizisine ekle
  appointments.push(newAppointment);

  // dizinin son halini db.json'a kaydet
  write(appointments);

  res.status(201).json({
    message: "Randevu oluşturuldu",
    data: newAppointment,
  });
};

exports.updateAppointment = (req, res) => {
  // url'den id parametresini al
  const { id } = req.params;
  const index = appointments.findIndex((item) => item.id === id);

  // randevu bulunamadıysa 404
  if (index === -1) return res.status(404).json({ message: "Randevu bulunamadı" });

  // gönderilmeyen alanları ve sunucunun oluşturduğu bilgileri koru.
  const appointment = appointments[index];
  const updated = {
    ...appointment,
    ...req.body,
    id,
    createdAt: appointment.createdAt,
    updatedAt: Date.now(),
  };

  // diziye ve db.json'ı güncelle
  appointments[index] = updated;
  write(appointments);

  res.status(200).json({
    message: "Randevu güncellendi",
    data: updated,
  });
};

exports.deleteAppointment = (req, res) => {
  // randevuyu bul
  const { id } = req.params;
  const index = appointments.findIndex((item) => item.id === id);

  // randevu dizide yoksa 404
  if (index === -1) return res.status(404).json({ message: "Randevu bulunamadı" });

  // bulunan randevuyu silip db.json'u güncelle
  appointments.splice(index, 1);
  write(appointments);

  res.status(204).send();
};
