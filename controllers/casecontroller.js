const Case = require("../models/casemodel");

exports.getAllCases = async (req, res) => {
  const cases = await Case.find().populate("customerId").populate("assignedTo");
  res.json(cases);
};

exports.createCase = async (req, res) => {
  const newCase = await Case.create(req.body)
  res.status(201).json(newCase);
}

exports.updateCase = async (req, res) => {
  const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(updated);
}

exports.deleteCase = async (req, res) => {
  try {
    const deletedCase = await Case.findByIdAndDelete(req.params.id)
    if (!deletedCase) {
      return res.status(404).json({ error: "Case not found" })
    }
    res.json({ message: "Case deleted successfully" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}