const express = require('express')
const app = express()
require('dotenv').config()
const connectDB = require('./config/db')
const customerroutes = require("./routes/customerroutes")
const authroutes = require("./routes/authroutes")
const caseroutes = require('./routes/caseroutes')

app.use(express.json())
connectDB()
app.get("/", (req, res) => {
    res.send("Welcome to  Customer Relationship Management (CRM) system")
})

app.use("/api/", customerroutes)
app.use("/api/", authroutes)
app.use("/api/", caseroutes)

app.listen(process.env.PORT, () => {
    console.log(`Server running at http://localhost:${process.env.PORT}`);
})