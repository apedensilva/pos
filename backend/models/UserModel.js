import db from "../config/config.js";

export const findUserByEmail = (email) => {
  return db.query("SELECT * FROM users WHERE email = ?", [email]);
};
