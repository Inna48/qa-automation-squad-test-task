class SalariesPage {
  get kvartylText() {
    return $("#q1.item dws-block-header");
  }
  get workBtn() {
    return $("a[href='https://jobs.dou.ua/']");
  }

  async clickOnWorkBtn() {
    await this.workBtn.click()
}
}
export default new SalariesPage();
