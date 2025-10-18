const User = require('../models/usermodel')
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
require('dotenv').config()

exports.createuser = async (req, res) => {
    try {
        const { firstname, lastname, email, username, password, role } = req.body
        const hashedpassword = await bcrypt.hash(password, 10)
        const newUser = new User({ firstname, lastname, email, username, password: hashedpassword, role })
        await newUser.save()
        res.status(201).json({ message: "success", data: newUser })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

exports.loginuser = async (req, res) => {
    try {
        const { email, username, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.status(400).json({ message: "invalid password" })
        }
        const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.secretkey)
        res.cookie('token', token)
        return res.status(200).json({ message: "login successfull", token })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

exports.getprofile = (req, res) => {
    console.log(req.user)
    return res.status(200).json({ message: "success", user: req.user })
}