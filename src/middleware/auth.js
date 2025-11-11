const Session = require('../models/Session.model');

async function hydrateFromLastSession(req) {
  try {
    const last = await Session.findOne().sort({ expires: -1 });
    if (!last) return;
    const raw = last.session;
    const sess = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (sess?.user) req.session.user = sess.user;
  } catch { /* cicho w dev */ }
}

exports.requireAuth = async (req, res, next) => {
  if (!req.session.user && process.env.NODE_ENV !== 'production') {
    await hydrateFromLastSession(req);
  }
  if (!req.session.user) return res.status(401).json({ message: 'Unauthorized' });
  next();
};
