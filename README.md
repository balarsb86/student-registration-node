# Student Registration (Node.js)

CI/CD practice project. 2 code files, 2 test files, 26 tests.

| File | Job |
|---|---|
| validators.js | Checks name, email and age |
| registry.js | Registers, finds and removes students; no duplicate emails |
| validators.test.js, registry.test.js | The tests |

## Run locally

    npm install
    npm run lint
    npm test

Commit `package-lock.json` (created by `npm install`); the pipeline needs it for `npm ci`.

## Changes to the pipeline (compared with the calculator)

- Test step: unchanged (`npm test`; coverage is already set in package.json)
- Build job: `npm run build` (copies both code files into dist/)
- No Docker job yet. Use `needs: build` for deploy-staging and release.

## Break-it labs

| Change | Fails at |
|---|---|
| Add `const unused = 1;` to registry.js | Lint |
| Change `age >= 16` to `age >= 18` in validators.js | Test |
| Delete registry.test.js | Test (coverage under 80%) |
| Remove the duplicate-email check in `register` | Test |

## Homework

1. Add a phone number field with `validatePhone` and tests.
2. Limit the registry to 3 students, with a test.
3. Reject names longer than 40 characters.
