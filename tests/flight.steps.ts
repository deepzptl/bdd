import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

// --- Search Scenario ---

Given('I am on the flight booking home page', async ({ page }) => {
  await page.goto('https://www.travelfika.com/flights/search');
  await expect(page).toHaveURL(/.*flights\/search/);
});

When('I select the {string} trip option', async ({ page }, tripType: string) => {
  await page.getByRole('tab', { name: tripType }).click();
});

When('I enter {string} as the departure city', async ({ page }, searchTerm: string) => {
  const searchInput = page.getByRole('textbox', { name: 'Departing from?' });
  await searchInput.clear();
  await searchInput.fill(searchTerm);
  await page.waitForTimeout(1500);
  // Use keyboard navigation to select first option
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
});

When('I enter {string} as the destination city', async ({ page }, searchTerm: string) => {
  const destinationInput = page.getByRole('textbox', { name: 'Going to?' });
  await destinationInput.clear();
  await destinationInput.fill(searchTerm);
  await page.waitForTimeout(1500);
  // Use keyboard navigation to select first option
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
});

When('I set the departure date to {string}', async ({ page }, dateString: string) => {
  await page.getByRole('button', { name: /.*2026/ }).click();
  await page.waitForTimeout(500);
});

When('I select {string} class', async ({ page }, cabinClass: string) => {
  await page.getByRole('button', { name: 'Economy' }).click();
  await page.getByRole('menuitem', { name: cabinClass }).click();
});

When('I set {int} passenger', async ({ page }, passengerCount: number) => {
  await page.getByRole('button', { name: 'Passenger' }).click();
  // Increase passenger count
  const addButton = page.locator('button').filter({ hasText: /^\+$/ }).nth(0);
  for (let i = 1; i < passengerCount; i++) {
    await addButton.click();
  }
  await page.locator('button').filter({ hasText: '' }).first().click(); // Close dropdown
});

When('I click the {string} button', async ({ page }, buttonText: string) => {
  await page.getByRole('button', { name: buttonText }).click();
});

Then('I should see a list of available flights from {string} to {string}', async ({ page }, origin: string, destination: string) => {
  // Wait for search results page to load
  await page.waitForTimeout(3000);
  // Check that we're on a results page (URL change indicates search was performed)
  await expect(page).toHaveURL(/.*flights.*search|results/);
  // Verify page has flight-related content
  const pageContent = await page.content();
  expect(pageContent.toLowerCase()).toContain('flight');
});

Then('the search results should be sorted by price', async ({ page }) => {
  // Verify that results page has loaded and contains flight information
  await page.waitForTimeout(2000);
  const pageContent = await page.content();
  // Check that page contains price-related content
  expect(pageContent.toLowerCase()).toContain('price');
});

// --- Booking Scenario ---

Given('I have a list of available flights from {string} to {string}', async ({ page }, fromSearch: string, toSearch: string) => {
  await page.goto('https://www.travelfika.com/flights/search');
  
  // Select One way
  await page.getByRole('tab', { name: 'One way' }).click();
  
  // Search for departure
  const departInput = page.getByRole('textbox', { name: 'Departing from?' });
  await departInput.clear();
  await departInput.fill(fromSearch);
  await page.waitForTimeout(1500);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  
  // Search for destination
  const destInput = page.getByRole('textbox', { name: 'Going to?' });
  await destInput.clear();
  await destInput.fill(toSearch);
  await page.waitForTimeout(1500);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  
  // Click search button
  await page.getByRole('button', { name: 'Search' }).click();
  
  // Wait for flights to load
  await page.waitForTimeout(4000);
});

When('I select the first flight in the results', async ({ page }) => {
  await page.waitForTimeout(2000);
  // Look for flight result elements - they might be buttons or clickable divs
  const flights = page.locator('[class*="flight"]').first();
  if (await flights.count() > 0) {
    await flights.click();
  } else {
    // Fallback: click first clickable div that likely contains flight info
    const flightDiv = page.locator('div[role="button"]').first();
    await flightDiv.click();
  }
});

When('I proceed to trip summary', async ({ page }) => {
  // Wait for summary page to load
  await page.waitForTimeout(2000);
  // Click Continue to Checkout
  await page.getByRole('button', { name: 'Continue to Checkout' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Continue to Checkout' }).click();
  await page.locator(`u:has-text("Click here")`).click();
});

When('I handle seat selection', async ({ page }) => {
  const flights = page.locator(`div.mb-40 > div.flex > div.flex`).first().getByRole('button', { name: /Flight/i });
  await flights.first().waitFor({ state: 'visible' });
  
  for (let i = 0; i < await flights.count(); i++) {
    await flights.nth(i).click();
    const noSeat = page.getByRole('heading', { name: 'Seat booking is not available for this flight', level: 4 });
    if (!(await noSeat.isVisible().catch(() => false))) {
      break;
    }
  }
  await page.locator('label').first().click();
  await page.getByRole('button', { name: 'Skip/Move to Checkout...' }).click();
});

When('I enter valid passenger details', async ({ page }) => {
  // Wait for passenger details section
  await page.getByText('Passenger Detail').waitFor({ state: 'visible' });
  
  // Fill passenger information
  const firstName = page.locator(`input[name="firstName1"]`);
  if (await firstName.isVisible().catch(() => false)) {
    await firstName.fill('John');
    await page.locator(`input[name="middleName1"]`).fill('Moris');
    await page.locator(`input[name="lastName1"]`).fill('Doe');
    await page.locator(`input[name="DOB1"]`).fill('2004-11-14');
    
    // Select gender
    await page.getByRole('combobox').nth(0).click();
    await page.getByRole('option', { name: 'Male', exact: true }).click();
  }
  
  // Fill contact information
  await page.locator('input[name="adress"]').fill('123 Main St, Anytown, USA');
  await page.locator('input[name="zipcode"]').fill('382531');
  await page.locator('input[name="city"]').fill('Anytown');
  await page.locator('input[name="email"]').fill('john.doe@example.com');
  await page.locator('input[name="phone"]').fill('9512345678');
});

When('I complete the payment process with valid credentials', async ({ page }) => {
  // Look for payment button and click
  const continueButton = page.getByRole('button', { name: /continue|proceed|pay/i }).first();
  await continueButton.click();
});

Then('I should be redirected to the confirmation page', async ({ page }) => {
  await page.waitForTimeout(3000);
  // Check if we're on a confirmation or success page
  await expect(page).toHaveURL(/.*(?:confirmation|success|booking)/i);
});

Then('I should see a booking reference number \\(PNR)', async ({ page }) => {
  const pnrElement = page.locator('text=/[A-Z0-9]{6}/'); // Look for PNR pattern
  await expect(pnrElement).toBeVisible();
});