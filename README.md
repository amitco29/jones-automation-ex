# Jones Automation Exercise

End-to-end (E2E) test automation built with **Playwright Test** (`@playwright/test`) using the **Page Object Model (POM)** design pattern to fill out, capture a screenshot of, and submit the callback request form.

## Project Structure
```text
├── playwright.config.js   # Global configuration (baseURL, headless, reporter, timeouts)
├── data/
│   └── testData.json      # Externalized test data
├── pages/
│   └── CallbackPage.js    # Page Object containing locators and page actions
└── tests/
    └── callback.spec.js   # Test spec using Playwright Test runner and expect assertions