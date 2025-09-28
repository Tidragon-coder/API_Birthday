const express = require('express');
const router = express.Router();
const anniversaireController = require('../controllers/anniversaireController');


// route anniversaire
router.post('/create', anniversaireController.createAnniversaire);
router.get('/all', anniversaireController.getAllAnniversaires);
router.get('/find/:id', anniversaireController.getAnniversaireById);
router.put('/update/:id', anniversaireController.updateAnniversaire);
router.delete('/delete/:id', anniversaireController.deleteAnniversaire);
router.get('/today', anniversaireController.getAnniversaireToday);

module.exports = router;