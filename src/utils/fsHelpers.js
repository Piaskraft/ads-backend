const fs = require('fs');
const path = require('path');

function uploadsPath(filename) {
  return path.join(__dirname, '..', '..', 'public', 'uploads', filename);
}

function deleteUploadIfExists(filename) {
  if (!filename) return;
  const p = uploadsPath(filename);
  try { fs.unlinkSync(p); } catch (_) {}
}

module.exports = { uploadsPath, deleteUploadIfExists };
