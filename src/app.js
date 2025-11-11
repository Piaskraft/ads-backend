const express = require('express');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  name: 'connect.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: 'sessions',
  }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,          // w dev bez HTTPS
    maxAge: 1000 * 60 * 60 * 24, // 1 dzień
  },
}));

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Trasy (na razie puste, żeby nie wywalało błędów)
app.use('/api/ads', require('./routes/ads.routes'));
app.use('/auth', require('./routes/auth.routes'));

// Statyczne pliki uploadów
app.use('/uploads', express.static(path.join(__dirname, '..', '..', 'public', 'uploads')));

module.exports = app;
