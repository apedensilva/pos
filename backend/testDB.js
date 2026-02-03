import bcrypt from "bcryptjs";
import pool from "./config/config.js";

async function createUsers() {
  try {
    const adminPassword = await bcrypt.hash("admin123", 10);
    const staffPassword = await bcrypt.hash("staff123", 10);

    const sql = `
      INSERT INTO users (name,email, password, role) VALUES
      ('Admin User','admin@pos.com', ?, 'admin'),
      ('Staff User','staff@pos.com', ?, 'staff')
    `;

    await pool.execute(sql, [adminPassword, staffPassword]);

    console.log("Users created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error creating users:", error);
    process.exit(1);
  }
}

createUsers();
