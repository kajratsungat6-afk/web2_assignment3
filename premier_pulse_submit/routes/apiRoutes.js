const express = require('express');
const playerController = require('../controllers/playerController');
const clubController = require('../controllers/clubController');
const apiController = require('../controllers/apiController');

const router = express.Router();

router.get('/players', playerController.getPlayers);
router.get('/players/:id', playerController.getPlayerById);
router.post('/players', playerController.createPlayer);
router.put('/players/:id', playerController.updatePlayer);
router.delete('/players/:id', playerController.deletePlayer);

router.get('/clubs', clubController.getClubs);

router.get('/info', apiController.getInfo);
router.get('/external', apiController.getExternal);

module.exports = router;
