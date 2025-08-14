const router = require('express').Router();
const wModelController = require('@controllers/wModelController')

router.post('/', wModelController.getModelsByBrand)

module.exports = router;