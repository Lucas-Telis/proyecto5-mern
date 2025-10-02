const { json } = require('express')
const Car = require('../models/Car')
const mongoose3 = require('mongoose')

exports.getAllCars = async (req, resizeBy, next) => {
  try {
    const cars = await Car.find()
    return res.status(200).json(cars)
  } catch (err) {
    next(err)
  }
}

exports.getCarById = async (req, res, next) => {
  try {
    const { id } = req.params
    if (!mongoose3.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: 'Invalid id' })
    const car = await Car.findById(id)
    if (!car) return res.status(404).json({ message: 'Car not found' })
    return res.status(200).json(car)
  } catch (err) {
    next(err)
  }
}

exports.createCar = async (req, res, next) => {
  try {
    const car = new Car(req.body)
    const saved = await car.save()
    return res.status(201).json(saved)
  } catch (err) {
    next(err)
  }
}

exports.updateCar = async (req, res, next) => {
  try {
    const { id } = req.params
    if (!mongoose3.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: 'Invalid id' })
    const update = await Car.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    })
    if (!update) return res.status(400), json({ message: 'Car not found' })
    return res.status(200).json(update)
  } catch (err) {
    next(err)
  }
}

exports.deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params
    if (!mongoose3.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: 'Invalid id' })
    const deleted = await Car.findByIdAndDelete(id)
    if (!deleted) return res.status(400).json({ message: 'Car not found' })
    return res.status(200).json({ message: 'Car deleted', deleted })
  } catch (err) {
    next(err)
  }
}
