const { test, expect } = require('@playwright/test');
const { CallbackPage } = require('../pages/CallbackPage');
const testData = require('../data/testData.json');

test('Submit callback request form successfully', async ({ page }) => {
  const callbackPage = new CallbackPage(page);

  // 1. ניווט לאתר (משתמש ב-baseURL מתוך הקונפיגורציה)
  await callbackPage.goto();

  // 2. מילוי הטופס ובחירת טווח עובדים
  await callbackPage.fillForm(testData);

  // 3. צילום מסך לפני השליחה
  await callbackPage.takeScreenshot();

  // 4. שליחת הטופס
  await callbackPage.submitForm();

  // 5. אימותים רשמיים (Assertions) עם expect
  await expect(page).toHaveURL(/.*thank.*/i);
  await expect(callbackPage.thankYouHeading).toBeVisible();

  console.log('Reached the thank you page!');
});