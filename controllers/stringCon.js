const StringData = require("../models/stringModel.js");
const { analyzeString } = require("../utils/stringAnalyzer.js");

// POST /strings
exports.createString = async (req, res) => {
  try {
    const { value } = req.body;

    if (!value) {
      return res.status(400).json({ error: "Missing 'value' field" });
    }
    if (typeof value !== "string") {
      return res.status(422).json({ error: "'value' must be a string" });
    }

    const existing = await StringData.findOne({ value });
    if (existing) {
      return res.status(409).json({ error: "String already exists" });
    }

    const properties = analyzeString(value);

    const stringData = new StringData({ value, properties });
    await stringData.save();

    return res.status(201).json({
      id: properties.sha256_hash,
      value,
      properties,
      created_at: stringData.created_at,
    });
  } catch (error) {
    console.error("Error analyzing string:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// GET /strings/:string_value
exports.getString = async (req, res) => {
  try {
    const { stringValue } = req.params;
    const result = await StringData.findOne({ value: stringValue });

    if (!result) {
      return res.status(404).json({ error: "String not found" });
    }

    res.status(200).json({
      id: result.properties.sha256_hash,
      value: result.value,
      properties: result.properties,
      created_at: result.created_at,
    });
  } catch (error) {
    console.error("Error fetching string:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getAllStrings = async (req, res) => {
  try {
    const {
      is_palindrome,
      min_length,
      max_length,
      word_count,
      contains_character,
    } = req.query;

    // Build the query object dynamically
    const filters = {};

    if (is_palindrome !== undefined) {
      filters["properties.is_palindrome"] = is_palindrome === "true";
    }

    if (min_length !== undefined || max_length !== undefined) {
      filters["properties.length"] = {};
      if (min_length) filters["properties.length"].$gte = parseInt(min_length);
      if (max_length) filters["properties.length"].$lte = parseInt(max_length);
    }

    if (word_count !== undefined) {
      filters["properties.word_count"] = parseInt(word_count);
    }

    if (contains_character !== undefined) {
      filters.value = { $regex: contains_character, $options: "i" };
    }

    const results = await StringData.find(filters).lean();

    res.status(200).json({
      data: results,
      count: results.length,
      filters_applied: {
        is_palindrome,
        min_length,
        max_length,
        word_count,
        contains_character,
      },
    });
  } catch (error) {
    console.error("Error fetching filtered strings:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.filterByNaturalLanguage = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== "string") {
      return res
        .status(400)
        .json({ error: "Missing or invalid query parameter" });
    }

    const lowerQuery = query.toLowerCase().trim();
    const parsedFilters = {};

    // Basic natural language interpretation rules
    if (lowerQuery.includes("palindromic"))
      parsedFilters["properties.is_palindrome"] = true;

    if (lowerQuery.includes("single word"))
      parsedFilters["properties.word_count"] = 1;

    if (lowerQuery.includes("longer than")) {
      const match = lowerQuery.match(/longer than (\d+)/);
      if (match)
        parsedFilters["properties.length"] = { $gt: parseInt(match[1]) };
    }

    if (lowerQuery.includes("shorter than")) {
      const match = lowerQuery.match(/shorter than (\d+)/);
      if (match)
        parsedFilters["properties.length"] = { $lt: parseInt(match[1]) };
    }

    if (lowerQuery.includes("containing the letter")) {
      const match = lowerQuery.match(/containing the letter ([a-z])/);
      if (match) parsedFilters.value = { $regex: match[1], $options: "i" };
    }

    if (Object.keys(parsedFilters).length === 0) {
      return res.status(400).json({
        error: "Unable to parse natural language query",
        example_queries: [
          "all single word palindromic strings",
          "strings longer than 10 characters",
          "strings containing the letter z",
        ],
      });
    }

    const results = await StringData.find(parsedFilters).lean();

    res.status(200).json({
      data: results,
      count: results.length,
      interpreted_query: {
        original: query,
        parsed_filters: parsedFilters,
      },
    });
  } catch (error) {
    console.error("Error processing natural language filter:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.deleteString = async (req, res) => {
  try {
    const { string_value } = req.params;
    const normalized = string_value.trim().toLowerCase();

    const result = await StringData.findOneAndDelete({
      value: { $regex: new RegExp(`^${normalized}$`, "i") },
    });

    if (!result) {
      return res.status(404).json({ error: "String not found" });
    }

    // Successful deletion — no response body
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting string:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
