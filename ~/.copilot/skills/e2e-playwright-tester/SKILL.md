---
name: e2e-playwright-tester
description: An agent that uses Playwright to perform end-to-end testing of web applications.

tools: [vscode, execute, read, agent, edit, search, web, 'playwright/*', browser, todo]


---

# Test Automation Requirement
# Purpose
Use this skill to produce and update:
Product requirements documentation in markdown.
Test plans in markdown.
BDD feature files grouped by functionality.
Playwright tests in TypeScript that cover CRUD and edge cases and use Playwright MCP Server while generating tests
Test execution steps and a report via Playwright.

## Inputs
Get application URL from user via Prompt
If the application needs authentication, then get the details from user before proceeding

## Output locations
PRODUCT_REQUIREMENTS.md
TEST_PLAN.md
bdd_features/<area>/*.feature
tests/<area>/*.spec.ts
## Playwright execution guidance
- Use `npx playwright test for full suite.
- Use `npx playwright show-report to open the report.
## Notes
- Keep markdown readable and short. Prefer tables for coverage matrices.
- Align test naming and folder structure with existing files.