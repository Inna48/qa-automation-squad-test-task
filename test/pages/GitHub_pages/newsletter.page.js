class NewsletterPage {
  get heading() {
    return $("h1");
  }
  get workEmailInput() {
    return $("#form-field-emailAddress");
  }
  get countryList() {
    return $("#form-field-country");
  }
  get checkboxBtn() {
    return $(
     ".Primer_Brand__Checkbox-module__Checkbox___T8FJa").parentElement() ;
  }
  //get subscribeButton() {return $("button[type='submit']")}
  get subscribeButton() {return $(".Primer_Brand__Button-module__Button__text___Z3ocU").parentElement()}
  async enterValueToWorkEmailInput(value) {
    await this.workEmailInput.setValue(value);
  }
  async clickOnCountryList() {
    await this.countryList.click();
  }
  async clickOnCheckboxBtn() {
    await this.checkboxBtn.click();
  }
  
  async clickOnSubcribeButton() {
    await this.subscribeButton.click();
  }
}
export default new NewsletterPage();
