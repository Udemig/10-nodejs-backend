const fs = require("fs");

// data'yı json formatına çevirip kaydeder
exports.write = (data) => {
  fs.writeFileSync(__dirname + "/../data/db.json", JSON.stringify(data));
};

// db.json'u okuyup js formatına çevirir
exports.read = () => {
  return JSON.parse(fs.readFileSync(__dirname + "/../data/db.json", "utf-8"));
};
