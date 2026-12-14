function validateName(name) {
  if (typeof name !== "string") {
    return false;
  }
  const cleaned = name.trim();
  if (cleaned.length < 2) {
    return false;
  }
  return /^[A-Za-z ]+$/.test(cleaned);
}

function validateEmail(email) {
  if (typeof email !== "string") {
    return false;
  }
  if (email.includes(" ") || email.split("@").length !== 2) {
    return false;
  }
  const [local, domain] = email.split("@");
  if (local.length === 0) {
    return false;
  }
  if (!domain.includes(".")) {
    return false;
  }
  return !(domain.startsWith(".") || domain.endsWith("."));
}

function validateAge(age) {
  if (!Number.isInteger(age)) {
    return false;
  }
  return age >= 16 && age <= 60;
}

module.exports = { validateName, validateEmail, validateAge };
