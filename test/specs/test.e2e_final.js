import { expect } from "@wdio/globals";
import { Key } from "webdriverio";
import MainPage from "../pages/GitHub_pages/main.page.js";
import SignUpPage from "../pages/GitHub_pages/signup.page.js";
import NewsletterPage from "../pages/GitHub_pages/newsletter.page.js";
import SearchResultsPage from "../pages/GitHub_pages/searchresults.page.js";
import ConfirmSubscribePage from "../pages/GitHub_pages/confirmsubscribe.page.js";
import PricingPage from "../pages/GitHub_pages/pricing.page.js";
import CopilotProPage from "../pages/GitHub_pages/copilotpro.page.js"

describe("Final Home task", () => {
  beforeEach(async () => {
    await browser.url("https://github.com");
    await browser.setWindowSize(1440, 900);
  });

  it("this test should show final test #1", async () => {
    await MainPage.clickOnSignUpBtn();
    expect(SignUpPage.inviteText).toHaveText("Create your free account");
    expect(SignUpPage.inviteText).toHaveText("Sign up for GitHub");
    expect(SignUpPage.emailInput).toHaveAttribute("required");
    expect(SignUpPage.emailInput).toHaveAttribute("required");
    expect(SignUpPage.emailInput).toHaveAttribute("required");
    const email = "testinna2871@yopmail.com";
    await SignUpPage.enterValueToEmailInput(email);
    expect(SignUpPage.emailInput).toHaveValue(email);
    const password = "superPassword2871!";
    await SignUpPage.enterValueToPasswordInput(password);
    expect(SignUpPage.passwordInput).toHaveValue(password);
    const username = "superUser2871";
    await SignUpPage.enterValueToUsernameInput(username);
    expect(SignUpPage.usernameInput).toHaveValue(username);
    await SignUpPage.countryListBtn.scrollIntoView();
    await SignUpPage.countryListBtn.waitForClickable();
    await SignUpPage.clickOnCountryListBtn();
    await SignUpPage.clickOnCountryListItem("Ukraine");
    await expect(SignUpPage.countryListBtn).toHaveText("Ukraine");
  });

  it("this test should show final test #2", async () => {
    await MainPage.millionsHeading.scrollIntoView();
    await MainPage.tryGithubCopilotlink.waitForDisplayed({ timeout: 5000 });
    await expect(MainPage.tryGithubCopilotlink).toBeDisplayed();
    await MainPage.clickOnTryGithubCopilotlink();
    await expect(CopilotProPage.tryCopilotHeading).toHaveText("Try Copilot Pro for 30 days free");
    await CopilotProPage.clickOnTryNowBtn()
  });

  it("this test should show final test #3", async () => {
    await MainPage.subscribeBtn.scrollIntoView();
    await MainPage.subscribeBtn.isDisplayed();
    await MainPage.subscribeBtn.isClickable();
    await MainPage.clickOnSubscribeBtn();
    const currentUrl = await browser.getUrl();
    await expect(currentUrl).toContain("/newsletter");

    await NewsletterPage.enterValueToWorkEmailInput("testinna2871@yopmail.com");
    await NewsletterPage.clickOnCountryList();
    await NewsletterPage.countryList.selectByVisibleText("Ukraine");
    await NewsletterPage.clickOnCheckboxBtn();
    await NewsletterPage.subscribeButton.waitForClickable();
    await NewsletterPage.clickOnSubcribeButton();
    await ConfirmSubscribePage.checkConfirmMessage();
  });

  it("this test should show final test #4", async () => {
    await MainPage.clickOnSearchInput();
    await MainPage.enterQueryInSearchQuery("SSH");
    await browser.keys(Key.Enter);
    await browser.waitUntil(
      async function () {
        return (
          (await browser.getTitle()) === "Repository search results · GitHub"
        );
      },
      {
        timeout: 5000,
        timeoutMsg: "expected title to be different after 5s",
      },
    );
    const currentUrl = await browser.getUrl();
    await expect(currentUrl).toContain("/search");
    await SearchResultsPage.checkResultsOfSearch("ssh");
  });

  it("this test should show final test #5", async () => {
    await MainPage.clickOnPricingLink();

    await PricingPage.checkPricingHeading();
    await PricingPage.compareAllFeaturesLink.scrollIntoView();
    await PricingPage.clickOnCompareAllFeaturesLink();
    await expect(PricingPage.compareFeaturesText).toHaveText(
      "Compare features",
    );
  });
});
