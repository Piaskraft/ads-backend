const { Schema, model } = require('mongoose');

const adSchema = new Schema(
  {
    title:   { type: String, required: true, minlength: 10, maxlength: 50, trim: true },
    content: { type: String, required: true, minlength: 20, maxlength: 1000, trim: true },
    price:   { type: Number, required: true, min: 0 },
    location:{ type: String, required: true, trim: true },
    image:   { type: String }, // nazwa pliku w /uploads
    author:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
    published: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = model('Ad', adSchema);
