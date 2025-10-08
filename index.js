const express = require('express')
const mongoose = require('mongoose')
const CarsRouter = require('./src/routes/carsRoutes')
const notFound = require('./src/middleware/notFound')
const errorHandler = require('./src/middleware/errorHandler')

const app = express()
app.use(express.json())

app.use('/cars', CarsRouter)

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 4001
const MONGO_URI = 'mongodb://127.0.0.1:27017/proyecto5'

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`Conectado a mongodb en: ${MONGO_URI}`)
    app.listen(PORT, () =>
      console.log(`Server escuchando en http://localhost:${PORT}`)
    )
  })
  .catch((err) => {
    console.error(`Error conenctando a MongoDB`, err)
    process.exit(1)
  })
