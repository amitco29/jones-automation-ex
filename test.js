const { chromium } = require('playwright');

// my data for testing object
const TEST_DATA = {
  name: 'Amit Cohen',
  email: 'amitcohen2905@gmail.com',
  phone: '0509473255',
  company: 'Jones',
  website: 'https://www.linkedin.com/in/amit-cohen-cs',
  employeeRange: '51-500' // desired value
};

const TARGET_URL = 'https://test.netlify.app/';

(async () => {
  // Launch browser in headed mode to visually track execution
  const browser = await chromium.launch({ 
    headless: false, 
    slowMo: 1000 
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // Navigate to target form
    await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded' });

    // Fill in form fields using semantic, accessible locators
    await page.getByRole('textbox', { name: /name/i }).fill(TEST_DATA.name);
    await page.getByRole('textbox', { name: /email/i }).fill(TEST_DATA.email);
    await page.getByRole('textbox', { name: /phone/i }).fill(TEST_DATA.phone);
    await page.getByRole('textbox', { name: /company/i }).fill(TEST_DATA.company);
    await page.getByRole('textbox', { name: /website/i }).fill(TEST_DATA.website);

    // Bonus: Update employees dropdown selection
    await page.getByLabel(/number of employees/i).selectOption({ label: TEST_DATA.employeeRange });

    // Capture proof-of-state full-page screenshot before submission
    const screenshotFileName = 'before_callback_request.png';
    await page.screenshot({ path: screenshotFileName, fullPage: true });

    // Concurrently handle button click and navigation to prevent race conditions
    const submitButton = page.getByRole('button', { name: /request a call back/i });
    await Promise.all([
      page.waitForURL(/.*thank.*/i, { timeout: 30000 }),
      submitButton.click()
    ]);

    // Verify confirmation content is visibly rendered on the thank-you page
    await page.getByRole('heading', { name: /thank you/i }).waitFor({ state: 'visible' });
    // Log success message upon arrival
    console.log('Reached the thank you page!');

  } catch (error) {
    console.error('Test execution error encountered:', error.message);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();