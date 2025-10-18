const express = require('express')
const router = express.Router()
const authcontroller = require("../controllers/authcontroller")
const auth = require("../middlewares/auth")

router.post('/register', auth.authuser, authcontroller.createuser)
router.post('/login', auth.authuser, authcontroller.loginuser)
router.get('/profile', auth.authuser, authcontroller.getprofile)

module.exports = router