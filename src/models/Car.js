const mongoose2 = require('mongoose')

const carSchema = new mongoose2.Schema(
  {
    make: { type: String, required: true }, //marca
    model: { type: String, required: true }, //modelo
    year: { type: Number, required: true }, //año
    price: { type: Number, required: true }, //precio
    color: { type: String } //color
  },
  {
    timestamps: true
  }
)

module.exports = mongoose2.model('Car', carSchema)
