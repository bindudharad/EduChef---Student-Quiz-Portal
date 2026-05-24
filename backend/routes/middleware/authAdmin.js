module.exports = function(req, res, next) {
  if (!req.user) return res.status(401).json({ msg: 'Authorization denied' });

  if (req.user.role !== 'admin') {
    return res.status(403).json({ msg: 'Admin access required' });
  }

  next();
};
