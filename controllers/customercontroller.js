const Customer = require('../models/customermodel')

exports.createcustomer = async (req, res) => {
  try {
    console.log("Request body:", req.body)
    const { name, contact_info, status } = req.body
    const newCustomer = new Customer({ name, contact_info, status })
    await newCustomer.save()
    res.status(201).json({ message: "success", data: newCustomer })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

exports.getcustomer = async (req, res) => {
  try {
    const customer = await Customer.find()
    res.status(201).json({ message: "success", data: customer })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

exports.updatecustomer = async (req, res) => {
  try {
    const { id } = req.params
    const { name, contact_info, status } = req.body
    const updatedCustomer = await Customer.findByIdAndUpdate(id, { name, contact_info, status }, { new: true })
    if (!updatedCustomer) {
      res.status(400).json({ message: "Data not found" })
    }
    res.status(201).json({ message: "success", data: updatedCustomer })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

exports.deletecustomer = async (req, res) => {
  try {
    const { id } = req.params

    const deletedCustomer = await Customer.findByIdAndDelete(id)

    if (!deletedCustomer) {
      return res.status(404).json({ message: "Customer not found" })
    }

    res.status(200).json({ message: "Deleted successfully", data: deletedCustomer })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
