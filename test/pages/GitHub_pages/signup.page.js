class SignUpPage {
  get inviteText() {
    return $("h1");
  }
  get signUpFormHeading() {
    return $("h2");
  }
  get emailInput() {
    return $("#email");
  }
  get passwordInput() {
    return $("#password");
  }
  get usernameInput() {
    return $("#login");
  }
  get countryListBtn() {
    return $("button[aria-labelledby='country-dropdown-label']");
  }
  get countryItems() {
    return $$(".ActionListItem-label");
  }
  get createAccountBTN() {
    return $(".js-octocaptcha-hide");
  }
  async enterValueToEmailInput(value) {
    await this.emailInput.setValue(value);
  }
  async enterValueToPasswordInput(value) {
    await this.passwordInput.setValue(value);
  }
  async enterValueToUsernameInput(value) {
    await this.usernameInput.setValue(value);
  }
  async clickOnCountryListBtn() {
    await this.countryListBtn.click();
  }
  async clickOnCountryListItem(countryName) {
    await browser.waitUntil(async () => (await this.countryItems).length > 0, {
      timeout: 5000,
      timeoutMsg: "Country list not loaded",
    });

    for (const item of await this.countryItems) {
      const text = await item.getText();

      if (text.trim() === countryName) {
        await item.scrollIntoView();
        await item.waitForClickable();
        await item.click();
        return;
      }
    }
    throw new Error(`Country "${countryName}" not found`);
  }
  async clickOnCreateAccountBtn() {
    await this.createAccountBTN.click();
  }
}
export default new SignUpPage();
