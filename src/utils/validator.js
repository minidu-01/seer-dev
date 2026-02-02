function isValidEmail(email) {
  const emailRegex = /\S+@\S+\.\S+/;
  return emailRegex.test(email);
}

function isStrongPassword(password) {
  return password && password.length >= 6;
}

module.exports = {
  isValidEmail,
  isStrongPassword
};
