require("dotenv").config();
const express = require('express');
const cors = require('cors');

const {connectDB} = require("./config/db")
const routes = require("./routes/index.routes")
const app = express()

// Middlewares---
app.use(cors())
app.use(express.json())



// routes---
app.use(routes)


connectDB()


module.exports =app