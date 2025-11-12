const Ad = require('../models/Ad.model');
const getImageFileType = require('../utils/getImageFileType');
const { uploadsPath, deleteUploadIfExists } = require('../utils/fsHelpers');

const pick = (obj, keys) =>
  keys.reduce((acc, k) => (obj[k] !== undefined ? (acc[k] = obj[k], acc) : acc), {});

// GET /api/ads
exports.list = async (_req, res) => {
  try {
    const ads = await Ad.find()
      .populate('author', 'login phone avatar')
      .sort({ createdAt: -1 });
    res.json(ads);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/ads/:id
exports.getOne = async (req, res) => {
  try {
    const ad = await Ad.findById(req.params.id)
      .populate('author', 'login phone avatar');
    if (!ad) return res.status(404).json({ message: 'Ad not found' });
    res.json(ad);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/ads
exports.create = async (req, res) => {
  const uploaded = req.file?.filename || null;
  try {
    const uid = req.session.user?.id;
    if (!uid) {
      if (uploaded) require('../utils/fsHelpers').deleteUploadIfExists(uploaded);
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (uploaded) {
      const { uploadsPath, deleteUploadIfExists } = require('../utils/fsHelpers');
      const getImageFileType = require('../utils/getImageFileType');
      const mime = getImageFileType(uploadsPath(uploaded));
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
        deleteUploadIfExists(uploaded);
        return res.status(400).json({ message: 'Nieobsługiwany typ pliku.' });
      }
    }

    const pick = (obj, keys)=>keys.reduce((a,k)=>obj[k]!==undefined?(a[k]=obj[k],a):a,{});
    const data = pick(req.body, ['title','content','price','location']);

    const ad = await require('../models/Ad.model').create({
      ...data,              
      author: uid,
      published: new Date(),
      image: uploaded,
    });

    const populated = await ad.populate('author', 'login phone avatar');
    res.status(201).json(populated);
  } catch (e) {
    if (req.file?.filename) require('../utils/fsHelpers').deleteUploadIfExists(req.file.filename);
    if (e.name === 'ValidationError') return res.status(400).json({ message: 'Validation error' });
    res.status(500).json({ message: 'Server error' });
  }
};


// PATCH /api/ads/:id
exports.update = async (req, res) => {
  const uploaded = req.file?.filename || null;
  try {
    const ad = req.ad; // z ownership middleware
    let old = null;

    if (uploaded) {
      const mime = getImageFileType(uploadsPath(uploaded));
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
        deleteUploadIfExists(uploaded);
        return res.status(400).json({ message: 'Nieobsługiwany typ pliku.' });
      }
      old = ad.image || null;
      ad.image = uploaded; // przypnij nowy
    }

    Object.assign(ad, pick(req.body, ['title', 'content', 'price', 'location']));
    await ad.save();

    if (old && uploaded) deleteUploadIfExists(old); // po udanym zapisie usuń stary
    const populated = await ad.populate('author', 'login phone avatar');
    res.json(populated);
  } catch (e) {
    deleteUploadIfExists(uploaded); // walidacja padła → usuń nowy plik
    if (e.name === 'ValidationError')
      return res.status(400).json({ message: 'Validation error' });
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/ads/:id
exports.remove = async (req, res) => {
  try {
    const img = req.ad.image || null;
    await req.ad.deleteOne();
    if (img) deleteUploadIfExists(img);
    res.status(204).end();
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/ads/search/:phrase
exports.search = async (req, res) => {
  try {
    const raw = String(req.params.phrase || '');
    const safe = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // escape regex
    const re = new RegExp(safe, 'i');
    const ads = await Ad.find({ title: re })
      .populate('author', 'login phone avatar');
    res.json(ads);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
