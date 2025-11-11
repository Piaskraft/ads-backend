const { Schema, model } = require('mongoose');

// Odzwierciedla kolekcję 'sessions' używaną przez connect-mongo.
// strict:false, bo zapis sesji ma własny kształt.
const sessionSchema = new Schema({}, { strict: false, collection: 'sessions' });

module.exports = model('Session', sessionSchema);
