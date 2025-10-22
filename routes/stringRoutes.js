const express = require("express");
const {
  createString,
  getString,
  getAllStrings,
  filterByNaturalLanguage,
  deleteString,
} = require("../controllers/stringCon.js");

const router = express.Router();

router.post("/", createString);
router.get("/filter", filterByNaturalLanguage);
router.get("/:stringValue", getString);
router.get("/", getAllStrings);
router.delete("/:string_value", deleteString);

module.exports = router;
