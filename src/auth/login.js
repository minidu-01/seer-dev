function login(username, password, email) {
  if (!username || !password || !email) {
    return "Error: Missing credentials";
  }

  if (!isValidEmail(email)) {
    return "Error: Invalid email";
  }

  return "Login successful";
}
