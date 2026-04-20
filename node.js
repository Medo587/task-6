const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "RetailStore"
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to database");
});

db.query("SELECT * FROM Products", (err, result) => {
  if (err) throw err;
  console.log(result);
});