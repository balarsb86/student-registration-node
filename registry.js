const { validateName, validateEmail, validateAge } = require("./validators");

class Registry {
  constructor() {
    this.students = [];
    this.nextId = 1;
  }

  register(name, email, age) {
    if (!validateName(name)) {
      throw new Error("Invalid name");
    }
    if (!validateEmail(email)) {
      throw new Error("Invalid email");
    }
    if (!validateAge(age)) {
      throw new Error("Age must be between 16 and 60");
    }
    if (this.findByEmail(email) !== null) {
      throw new Error("Email already registered");
    }

    const student = {
      id: this.nextId,
      name: name.trim(),
      email: email.toLowerCase(),
      age: age,
    };
    this.students.push(student);
    this.nextId += 1;
    return student;
  }

  findByEmail(email) {
    const found = this.students.find((s) => s.email === email.toLowerCase());
    return found || null;
  }

  remove(email) {
    const student = this.findByEmail(email);
    if (student === null) {
      return false;
    }
    this.students = this.students.filter((s) => s !== student);
    return true;
  }

  count() {
    return this.students.length;
  }

  averageAge() {
    if (this.students.length === 0) {
      return 0;
    }
    const total = this.students.reduce((sum, s) => sum + s.age, 0);
    return total / this.students.length;
  }
}

module.exports = { Registry };
