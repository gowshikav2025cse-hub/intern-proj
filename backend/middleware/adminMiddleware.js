
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "Administrator") {
    return next();
  }

  return res.status(403).json({
    message: "Administrator access required"
  });
};

export default adminOnly;
