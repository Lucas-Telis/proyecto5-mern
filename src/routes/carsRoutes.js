const express4 = require('express')
const router = express4.Router()
const controller = require('../controllers/carsController')

router.get('/', controller.getAllCars)
router.get('/:id', controller.getCarById)
router.post('/', controller.createCar)
router.put('/:id', controller.updateCar)
router.delete('/:id', controller.deleteCar)

module.exports = router
