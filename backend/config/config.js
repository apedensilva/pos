import mysql from "mysql2";

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: "root",
  password: "12345",
  database: "posdb",
}).promise();

console.log(process.env.DB_NAME);

export default db;
