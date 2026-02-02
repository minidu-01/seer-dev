const { isValidEmail, isStrongPassword } = require("../utils/validator");

function register(username, email, password) {
  if (!username || !email || !password) {
    return "Error: Missing fields";
  }

  if (!isValidEmail(email)) {
    return "Error: Invalid email";
  }

  if (!isStrongPassword(password)) {
    return "Error: Weak password";
  }

  return "Registration successful";
}

module.exports = register;
