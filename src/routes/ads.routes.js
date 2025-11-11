const router = require('express').Router();
const ctrl = require('../controllers/ads.controller');
const { requireAuth } = require('../middleware/auth');
const ownership = require('../middleware/ownership');
const upload = require('../middleware/upload');

// public
router.get('/', ctrl.list);
router.get('/search/:phrase', ctrl.search);
router.get('/:id', ctrl.getOne);

// protected + upload
router.post('/', requireAuth, upload.single('image'), ctrl.create);
router.patch('/:id', requireAuth, ownership, upload.single('image'), ctrl.update);
router.delete('/:id', requireAuth, ownership, ctrl.remove);

module.exports = router;
