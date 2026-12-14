const { validateName, validateEmail, validateAge } = require("./validators");

test("valid name", () => {
  expect(validateName("Priya Sharma")).toBe(true);
});

test("name too short", () => {
  expect(validateName("A")).toBe(false);
});

test("name with digits", () => {
  expect(validateName("Priya123")).toBe(false);
});

test("name not a string", () => {
  expect(validateName(null)).toBe(false);
});

test("valid email", () => {
  expect(validateEmail("priya@example.com")).toBe(true);
});

test("email without @", () => {
  expect(validateEmail("priya.example.com")).toBe(false);
});

test("email without dot in domain", () => {
  expect(validateEmail("priya@example")).toBe(false);
});

test("email with space", () => {
  expect(validateEmail("pri ya@example.com")).toBe(false);
});

test("email with empty local part", () => {
  expect(validateEmail("@example.com")).toBe(false);
});

test("email domain ends with dot", () => {
  expect(validateEmail("priya@example.")).toBe(false);
});

test("email not a string", () => {
  expect(validateEmail(123)).toBe(false);
});

test("valid age", () => {
  expect(validateAge(20)).toBe(true);
});

test("age limits", () => {
  expect(validateAge(16)).toBe(true);
  expect(validateAge(60)).toBe(true);
  expect(validateAge(15)).toBe(false);
  expect(validateAge(61)).toBe(false);
});

test("age not a number", () => {
  expect(validateAge("20")).toBe(false);
});
