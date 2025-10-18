const express = require('express')
const router = express.Router()
const customercontroller = require("../controllers/customercontroller")

router.post('/customers', customercontroller.createcustomer)
router.get('/customers', customercontroller.getcustomer)
router.put('/customer/:id', customercontroller.updatecustomer)
router.delete('/customer/:id', customercontroller.deletecustomer)

module.exports = router