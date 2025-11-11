const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const { requireAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/register', upload.single('avatar'), ctrl.register);
router.post('/login', ctrl.login);
router.get('/user', ctrl.user);
router.delete('/logout', requireAuth, ctrl.logout);

module.exports = router;
