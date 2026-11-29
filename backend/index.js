require('dotenv').config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const registerControl = require('./controller/registerControl');
const loginControl = require('./controller/loginControl');

app.use(express.json())
app.use(cors())

let port = process.env.PORT || 8000
mongoose.connect(process.env.MONGO_URI).then(()=>{console.log('connected')})



app.post('/registration' ,registerControl)
app.post('/login' ,loginControl)

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`)
})