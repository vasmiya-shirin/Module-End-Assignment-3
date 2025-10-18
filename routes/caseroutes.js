const express = require("express");
const router = express.Router();
const casecontroller = require("../controllers/casecontroller");


router.get("/cases", casecontroller.getAllCases);
router.post("/cases", casecontroller.createCase);
router.patch("/cases/:id", casecontroller.updateCase);
router.delete("/cases/:id", casecontroller.deleteCase);

module.exports = router;
