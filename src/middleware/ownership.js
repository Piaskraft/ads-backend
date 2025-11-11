const Ad = require('../models/Ad.model');

module.exports = async (req, res, next) => {
  try {
    const ad = await Ad.findById(req.params.id);
    if (!ad) return res.status(404).json({ message: 'Ad not found' });

    const uid = req.session.user?.id;
    if (!uid) return res.status(401).json({ message: 'Unauthorized' });
    if (ad.author.toString() !== uid) return res.status(403).json({ message: 'Forbidden' });

    req.ad = ad; // przyda się dalej
    next();
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
