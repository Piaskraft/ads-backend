const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    login: { type: String, required: true, minlength: 3, maxlength: 30, trim: true, unique: true },
    passwordHash: { type: String, required: true },
    phone: { type: String, trim: true },
    avatar: { type: String } // nazwa pliku w /uploads
  },
  { timestamps: true }
);



module.exports = model('User', userSchema);
