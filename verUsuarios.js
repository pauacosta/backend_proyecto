const db = require('./db/database');

db.all("SELECT id, nombre, email, password FROM usuarios", [], (err, rows) => {
  if (err) {
    console.error("Error:", err.message);
    return;
  }

  console.log("Usuarios en la base:");
  console.table(rows);
});
