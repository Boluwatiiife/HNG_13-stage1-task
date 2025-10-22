const crypto = require("crypto");

function analyzeString(value) {
  if (typeof value !== "string") {
    throw new Error("Value must be a string");
  }

  const trimmedValue = value.trim();

  const length = trimmedValue.length;

  // Check Palindrome (case-insensitive, ignoring spaces)
  const normalized = trimmedValue.toLowerCase().replace(/\s+/g, "");
  const reversed = normalized.split("").reverse().join("");
  const is_palindrome = normalized === reversed;

  // 3️ Unique Characters
  const unique_characters = new Set(trimmedValue.toLowerCase()).size;

  // 4️ Word Count
  const word_count = trimmedValue.split(/\s+/).filter(Boolean).length;

  // 5️ SHA-256 Hash
  const sha256_hash = crypto
    .createHash("sha256")
    .update(trimmedValue)
    .digest("hex");

  // 6️ Character Frequency Map
  const character_frequency_map = {};
  for (const char of trimmedValue) {
    if (char.trim()) {
      character_frequency_map[char] = (character_frequency_map[char] || 0) + 1;
    }
  }

  return {
    length,
    is_palindrome,
    unique_characters,
    word_count,
    sha256_hash,
    character_frequency_map,
  };
}

module.exports = { analyzeString };
