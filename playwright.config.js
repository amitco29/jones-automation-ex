const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://test.netlify.app/',
    headless: false, // אפשר לשנות ל-true בריצה אוטומטית ב-CI/CD
    launchOptions: {
      slowMo: 500, // מאט קצת כדי שנוכל לראות את הפעולות בעין
    },
    screenshot: 'only-on-failure', // מצלם אוטומטית אם טסט נכשל
    trace: 'retain-on-failure',
  },
});