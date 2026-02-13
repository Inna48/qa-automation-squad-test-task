class PricingPage {
  get pricingHeading() {
    return $("//h1[normalize-space()='Try the Copilot-powered platform']");
  }
  get compareAllFeaturesLink() {
    return $(".mt-6.mt-md-7 a");
  }
get compareFeaturesText() {return $(".h1")}

  async checkPricingHeading() {
    await this.pricingHeading.waitForExist({ timeout: 5000 });
    await expect(this.pricingHeading).toBeDisplayed();
    await expect(this.pricingHeading).toHaveText(
      "Try the Copilot-powered platform",
    );
  }
  async clickOnCompareAllFeaturesLink() {
    await this.compareAllFeaturesLink.click();
  }
   
}
export default new PricingPage();
