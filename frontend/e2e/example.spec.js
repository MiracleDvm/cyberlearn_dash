// example.spec.js - Playwright example
// Requires Playwright to be installed in frontend
const { test, expect } = require('@playwright/test');

test('homepage loads', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page).toHaveTitle(/CyberLearn/);
});
