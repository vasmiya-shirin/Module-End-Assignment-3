const mongoose = require("mongoose")

const caseSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  status: { type: String, enum: ["open", "in-progress", "closed"], default: "open" },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("Case", caseSchema)
