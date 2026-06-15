import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('I navigate to the Travelfika home page', async ({ page }) => {
  await page.goto('https://www.travelfika.com/');
  await page.waitForLoadState('domcontentloaded');
});

Given('I click the sign-in link', async ({ page }) => {
  await page.getByRole('link', { name: 'Sign in or join using your' }).click();
  await expect(page).toHaveURL('https://www.travelfika.com/login');
});

When('I enter the email {string} and password {string}', async ({ page }, email: string, password: string) => {
  await page.getByRole('textbox', { name: 'Email' }).fill(email);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByText('Remember me').click();
});

When('I click the Sign In button', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign In' }).click();
});

Then('I should be successfully logged in', async ({ page }) => {
  const savedTripsLink = page.getByRole('link', { name: 'Tripplanner saved trips' });
  await expect(savedTripsLink).toBeVisible({ timeout: 15000 });
});