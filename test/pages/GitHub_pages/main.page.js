class MainPage {
  get signUpBtn() {
    return $(
      "a[href='/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F&source=header-home'",
    );
  }
  get subscribeBtn() {
    return $(".btn-mktg.mb-4.btn-muted-mktg");
  }
  get searchInput() {
    return $(".search-input");
  }
  get searchQuery() {
    return $("#query-builder-test");
  }
  get pricingLink() {
    return $(
      ".MarketingNavigation-module__list__tFbMb a[href='https://github.com/pricing']",
    );
  }

  get millionsHeading() {
    return $(
      "//h2[normalize-space()='Millions of developers and businesses call GitHub home']",
    );
  }
  get tryGithubCopilotlink() {
    return $(".CtaForm.CTAForm-footer a");
  }

  async clickOnSignUpBtn() {
    await this.signUpBtn.click();
  }
  async clickOnSubscribeBtn() {
    await this.subscribeBtn.click();
  }

  async clickOnSearchInput() {
    await this.searchInput.click();
  }
  async enterQueryInSearchQuery(value) {
    await this.searchQuery.waitForDisplayed();
    await this.searchQuery.setValue(value);
  }
  async clickOnPricingLink() {
    await this.pricingLink.click();
  }
  async clickOnTryGithubCopilotlink() {
    await this.tryGithubCopilotlink.click();
  }
}
export default new MainPage();
