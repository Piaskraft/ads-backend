const bcrypt = require('bcrypt');
const User = require('../models/User.model');
const Session = require('../models/Session.model');
const { deleteUploadIfExists } = require('../utils/fsHelpers');
const getImageFileType = require('../utils/getImageFileType');

const SALT = 10;

exports.register = async (req, res) => {
  const uploaded = req.file?.filename || null;
  try {
    const { login, password, phone } = req.body;
    if (!login || !password) return res.status(400).json({ message: 'Login i hasło są wymagane.' });
    if (login.length < 3 || login.length > 30) return res.status(400).json({ message: 'Login 3–30 znaków.' });
    if (password.length < 6) return res.status(400).json({ message: 'Hasło min. 6 znaków.' });

    if (uploaded) {
      const mime = getImageFileType(require('../utils/fsHelpers').uploadsPath(uploaded));
      if (!['image/jpeg','image/png','image/webp'].includes(mime)) {
        deleteUploadIfExists(uploaded);
        return res.status(400).json({ message: 'Nieobsługiwany typ pliku.' });
      }
    }

    const exists = await User.findOne({ login });
    if (exists) {
      deleteUploadIfExists(uploaded); // kolizja loginu → usuń plik
      return res.status(400).json({ message: 'Login zajęty.' });
    }

    const passwordHash = await bcrypt.hash(password, SALT);
    const user = await User.create({ login, passwordHash, phone, avatar: uploaded });

    req.session.user = { id: user._id.toString(), login: user.login };
    res.status(201).json({ id: user._id, login: user.login });
  } catch (e) {
    deleteUploadIfExists(uploaded);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { login, password } = req.body;
    if (!login || !password) return res.status(400).json({ message: 'Błędne dane.' });
    const user = await User.findOne({ login });
    if (!user) return res.status(400).json({ message: 'Błędne dane.' });
    const ok = await require('bcrypt').compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Błędne dane.' });
    req.session.user = { id: user._id.toString(), login: user.login };
    res.json({ id: user._id, login: user.login });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.user = (req, res) => res.json({ user: req.session.user || null });

const COOKIE_NAME = 'connect.sid';

exports.logout = async (req, res) => {
  try {
    // wyczyść usera i zniszcz sesję w store
    req.session.user = null;
    await new Promise(resolve => req.session.destroy(resolve));

    // wyczyść cookie po stronie przeglądarki
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/', // musi zgadzać się z app.js
    });

    return res.status(204).end();
  } catch {
    return res.status(500).json({ message: 'Server error' });
  }
};
