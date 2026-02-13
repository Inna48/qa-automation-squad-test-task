class ConfirmSubscribePage {
  get confirmMessage() {
    return $("#hero-section-brand-heading");
  }

  async checkConfirmMessage() {
    await this.confirmMessage.waitForExist({ timeout: 5000 });
    await expect(this.confirmMessage).toBeDisplayed();
    
    await expect(this.confirmMessage).toHaveText("Thanks for subscribing");
  }
}
export default new ConfirmSubscribePage();
