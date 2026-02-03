export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin only" });
  next();
};

export const staffOnly = (req, res, next) => {
  if (req.user.role !== "staff") return res.status(403).json({ message: "Staff only" });
  next();
};
