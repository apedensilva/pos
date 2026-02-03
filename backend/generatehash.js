import bcrypt from "bcryptjs";

const hash1 = await bcrypt.hash("admin123", 10);
const hash2 = await bcrypt.hash("staff123", 10);

console.log("admin:", hash1);
console.log("staff:", hash2);
