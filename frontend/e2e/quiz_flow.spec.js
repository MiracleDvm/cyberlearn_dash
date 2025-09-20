// quiz_flow.spec.js
const { test, expect } = require('@playwright/test');

test('user can complete a quiz session', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Assume login/signup page exists
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button:has-text("Connexion")');

  // Navigate to start quiz
  await page.click('text=Entreprise');
  await page.click('text=Débutant');
  await page.click('button:has-text("Commencer")');

  // Answer 10 questions
  for (let i = 0; i < 10; i++) {
    await page.click('button:has-text("Suivant")');
  }

  // Check result appears
  await expect(page.locator('text=Score')).toBeVisible();
});
