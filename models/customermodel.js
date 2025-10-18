const mongoose = require("mongoose")

const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    contact_info: {
        email: { type: String },
        phone: { type: String }
    },
    status: { type: String, enum: ["active", "inactive"], required: true }
})

module.exports = mongoose.model("Customer", customerSchema)