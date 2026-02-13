class CopilotProPage {

    get tryCopilotHeading() {return $("h1.text-center")}
    get tryNowBtn() {return $("button.Button--primary.Button--large.Button.Button--fullWidth.mt-3")}


    async clickOnTryNowBtn(){
        await this.tryNowBtn.waitForDisplayed();
        await this.tryNowBtn.click();
    }
}
export default new CopilotProPage();