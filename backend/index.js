const express = require('express')
const cors = require('cors')
require('dotenv').config()

const empRouter = require('./routes/employee.route')
const connectDB = require('./db')

const app = express()
const port = process.env.PORT

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/api', (req, res) => res.send('ok'))
app.use('/employee', empRouter)

app.listen(port, async () => {
  await connectDB()
  console.log(`app is listening ${port}`)
})