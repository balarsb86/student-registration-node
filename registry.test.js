const { Registry } = require("./registry");

test("register a student", () => {
  const registry = new Registry();
  const student = registry.register("Priya", "priya@example.com", 20);
  expect(student.id).toBe(1);
  expect(student.name).toBe("Priya");
  expect(registry.count()).toBe(1);
});

test("ids increase", () => {
  const registry = new Registry();
  registry.register("Priya", "priya@example.com", 20);
  const second = registry.register("Arun", "arun@example.com", 22);
  expect(second.id).toBe(2);
});

test("email saved in lowercase", () => {
  const registry = new Registry();
  const student = registry.register("Priya", "Priya@Example.COM", 20);
  expect(student.email).toBe("priya@example.com");
});

test("invalid name rejected", () => {
  const registry = new Registry();
  expect(() => registry.register("", "priya@example.com", 20)).toThrow(
    "Invalid name"
  );
});

test("invalid email rejected", () => {
  const registry = new Registry();
  expect(() => registry.register("Priya", "not-an-email", 20)).toThrow(
    "Invalid email"
  );
});

test("invalid age rejected", () => {
  const registry = new Registry();
  expect(() => registry.register("Priya", "priya@example.com", 10)).toThrow(
    "Age"
  );
});

test("duplicate email rejected", () => {
  const registry = new Registry();
  registry.register("Priya", "priya@example.com", 20);
  expect(() =>
    registry.register("Priya Two", "PRIYA@example.com", 21)
  ).toThrow("already registered");
});

test("find by email", () => {
  const registry = new Registry();
  registry.register("Priya", "priya@example.com", 20);
  expect(registry.findByEmail("priya@example.com").name).toBe("Priya");
  expect(registry.findByEmail("nobody@example.com")).toBeNull();
});

test("remove student", () => {
  const registry = new Registry();
  registry.register("Priya", "priya@example.com", 20);
  expect(registry.remove("priya@example.com")).toBe(true);
  expect(registry.count()).toBe(0);
});

test("remove missing student", () => {
  const registry = new Registry();
  expect(registry.remove("nobody@example.com")).toBe(false);
});

test("average age", () => {
  const registry = new Registry();
  registry.register("Priya", "priya@example.com", 20);
  registry.register("Arun", "arun@example.com", 30);
  expect(registry.averageAge()).toBe(25);
});

test("average age when empty", () => {
  expect(new Registry().averageAge()).toBe(0);
});
