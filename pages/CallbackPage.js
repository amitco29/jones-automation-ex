class CallbackPage {
  constructor(page) {
    this.page = page;

    // Locators - מרוכזים במקום אחד לשימוש חוזר ותחזוקה קלה
    this.nameInput = page.getByRole('textbox', { name: /name/i });
    this.emailInput = page.getByRole('textbox', { name: /email/i });
    this.phoneInput = page.getByRole('textbox', { name: /phone/i });
    this.companyInput = page.getByRole('textbox', { name: /company/i });
    this.websiteInput = page.getByRole('textbox', { name: /website/i });
    this.employeesDropdown = page.getByLabel(/number of employees/i);
    this.submitButton = page.getByRole('button', { name: /request a call back/i });
    this.thankYouHeading = page.getByRole('heading', { name: /thank you/i });
  }

  async goto() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  async fillForm(data) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.employeesDropdown.selectOption({ label: data.employeeRange });
  }

  async takeScreenshot(path = 'test-results/before_callback_request.png') {
    await this.page.screenshot({ path, fullPage: true });
  }

  async submitForm() {
    await this.submitButton.click();
  }
}

module.exports = { CallbackPage };