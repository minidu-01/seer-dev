function getUserProfile(userId) {
  if (!userId) {
    return "Error: Invalid user";
  }
  return {
    id: userId,
    name: "Sample User",
    role: "Standard User"
  };
}

module.exports = getUserProfile;
