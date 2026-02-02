const { isValidEmail } = require("../utils/validator");

function login(username, password) {
  if (!username || !password) {
    return "Error: Missing credentials";
  }
  return "Login successful";
}

module.exports = login;
