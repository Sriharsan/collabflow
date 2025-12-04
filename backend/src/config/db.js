import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "josh@123",
  database: "synergysphere",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
