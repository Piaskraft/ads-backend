const express = require('express');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();

/* — Config — */
const CLIENT_ORIGINS = [
  process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  'http://localhost:5173',
].filter(Boolean);

if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1);

/* — Parsers — */
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

/* — CORS — */
app.use(
  cors({
    origin(origin, cb) {
      // zezwalaj na brak Origin (np. Postman) i na dozwolone fronty
      if (!origin || CLIENT_ORIGINS.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

/* — Sesje — */
app.use(
  session({
    name: 'connect.sid',
    secret: process.env.SESSION_SECRET || 'dev_secret_change_me',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: 'sessions',
      ttl: 60 * 60 * 24 * 7, // 7 dni
    }),
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dni
    },
  })
);

/* — Healthcheck — */
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

/* — Trasy — */
app.use('/api/ads', require('./routes/ads.routes'));
app.use('/auth', require('./routes/auth.routes'));

/* — Statyczne uploady — */
app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

module.exports = app;
