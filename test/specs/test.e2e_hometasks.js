import { expect } from "@wdio/globals";
import { Key } from "webdriverio";
import MainPage from "../pages/dou_pages/main.page.js";
import SalariesPage from "../pages/dou_pages/salaries.page.js";
import WorkPage from "../pages/dou_pages/work.page.js";
import VacanciesPage from "../pages/dou_pages/vacancies.page.js";

describe.skip("Home task Page Object", () => {
  it("this test should show home task1", async () => {
    await browser.url("https://dou.ua");
    await MainPage.clickOnSalariesBtn();
    await browser.pause(2000);
    expect(SalariesPage.kvartylText).toBeDisplayed();
    expect(SalariesPage.kvartylText).toHaveText("I Квартиль");
    await SalariesPage.clickOnWorkBtn();
    await browser.pause(2000);
    expect(WorkPage.searchBtn).toBeDisplayed();
    await WorkPage.clickOnSearchBtn();
    expect(VacanciesPage.textFastRedirect).toBeDisplayed();
    expect(VacanciesPage.textFastRedirect).toHaveText("Швидкий перехід");
  });
});

describe.skip("Home task 1-2", () => {
  it("this test should show home task1", async () => {
    await browser.url("https://webdriver.io");

    const apiItem = await $("nav a[href='/docs/api']");
    await apiItem.click();
    const hrefApiItem = await apiItem.getAttribute("href");
    await expect(browser).toHaveUrl("https://webdriver.io" + hrefApiItem);

    const introductionHead = await $("h1");
    await expect(introductionHead).toHaveText("Introduction");

    const currentBreadCrumb = await $(
      "nav[aria-label='Breadcrumbs'] .breadcrumbs__item--active .breadcrumbs__link",
    );
    await expect(currentBreadCrumb).toHaveText("Introduction");

    const webDriverLink = await $("p a[href='/docs/api/webdriver']");
    await expect(webDriverLink).toHaveHref("/docs/api/webdriver");

    const buttonSearch = await $(".DocSearch-Button-Placeholder");
    await buttonSearch.click();
    let inputSearch = await $("#docsearch-input");
    await inputSearch.addValue("all is done");
    await expect(inputSearch).toHaveValue("all is done");

    await browser.$('button[aria-label="Clear the query"]').click();
    await expect(inputSearch).toHaveValue("");
  });

  it("this test should show home task2", async () => {
    await browser.url("https://webdriver.io");
    const apiItem = await $("nav a[href='/docs/api']");
    await apiItem.click();
    const blogLink = await $(".footer__link-item[href='/blog']");
    await blogLink.scrollIntoView();
    await expect(blogLink.isDisplayed());

    const protocolCommandsButton = await $("a[href='/docs/api/protocols']");
    await protocolCommandsButton.isEnabled();
    await protocolCommandsButton.click();
    const webDriverProtocolHead = await $("#webdriver-protocol");
    await browser.waitUntil(
      async () => {
        return (await webDriverProtocolHead.getText()) === "WebDriver Protocol";
      },
      {
        timeout: 2000,
        timeoutMsg: "expected text to be different after 2s",
      },
    );
    await browser.waitUntil(
      async () => {
        return webDriverProtocolHead.isDisplayed();
      },
      2000,
      "expected text is not displayed",
    );
  });
});

describe.skip("Sign in form testing", () => {
  it("TC-001 User should login with valid email and password", async () => {
    await browser.url("https://github.com");

    const signInLink = await $(
      ".HeaderMenu-link.HeaderMenu-link--sign-in.HeaderMenu-button",
    );
    await signInLink.isVisible();
    await signInLink.click();
    let loginInput = await $("#login_field");
    await loginInput.isEnabled();

    await loginInput.addValue("test@test.mail");
    let passwordInput = await $("#password");
    await passwordInput.isEnabled();
    await passwordInput.addValue("passworD_1!");
    const signInButton = await $(
      ".btn.btn-primary.btn-block.js-sign-in-button",
    );
    await signInButton.click();
         });

  it("TC-002 User should not login with incorrect password", async () => {
    await browser.url("https://github.com");

    const signInLink = await $(
      ".HeaderMenu-link.HeaderMenu-link--sign-in.HeaderMenu-button",
    );
    await signInLink.click();
    let loginInput = await $("#login_field");
    await loginInput.addValue("test@test.mail");
    let passwordInput = await $("#password");
    await passwordInput.addValue("password_1!");

    const signInButton = await $(
      ".btn.btn-primary.btn-block.js-sign-in-button",
    );
    await signInButton.click();
    const signInErrorMessage = await $(".js-flash-alert");
    await expect(signInErrorMessage).toBeDisplayed();
    await expect(signInErrorMessage).toHaveText(
      "Incorrect username or password.",
    );
  });

  it("TC-003 User should not login with empty password", async () => {
    await browser.url("https://github.com");

    const signInLink = await $(
      ".HeaderMenu-link.HeaderMenu-link--sign-in.HeaderMenu-button",
    );
    await signInLink.click();
    let loginInput = await $("#login_field");
    await loginInput.addValue("test@test.mail");
    let passwordInput = await $("#password");

    const signInButton = await $(
      ".btn.btn-primary.btn-block.js-sign-in-button",
    );
    await signInButton.click();
    await expect(passwordInput).toHaveAttribute("required");
    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/login");
  });

  it("TC-004 User should be redirected to the 'Sign up' page after clicking on the 'Create an account' link on the 'Sign in' form", async () => {
    await browser.url("https://github.com");

    const signInLink = await $(
      ".HeaderMenu-link.HeaderMenu-link--sign-in.HeaderMenu-button",
    );
    await signInLink.click();

    const createAccountLink = await $(
      "a[data-ga-click='Sign in, switch to sign up']",
    );
    await createAccountLink.click();

    const currentUrl = await browser.getUrl();
    expect(currentUrl).toContain("/signup");
  });
});

describe.skip("Search field testing", () => {
  it("TC-005 Search by the key words works correctly", async () => {
    await browser.url("https://github.com");
    const searchInput = await $(".search-input");
    await searchInput.click();
    let searchQuery = await $("#query-builder-test");
    await searchQuery.waitForDisplayed();
    await searchQuery.setValue("SSH");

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
    const searchResults = await $$(".Box-sc-62in7e-0.Kygaz");
    for (const result of searchResults) {
      const text = await result.getText();
      await expect(text.toLowerCase()).toContain("ssh");
    }
  });

  it("TC-006 User should be able to learn more about search syntax tips", async () => {
    await browser.url("https://github.com");
    const searchInput = await $(".search-input");
    await searchInput.click();
    let searchQuery = await $("#query-builder-test");
    await searchQuery.waitForDisplayed();
    const searchSyntaxTipsLink = await $(
      ".Link.color-fg-accent.text-normal.ml-2",
    );
    await expect(searchSyntaxTipsLink).toBeDisplayed();
    await expect(searchSyntaxTipsLink).toBeClickable();
    await searchSyntaxTipsLink.click();
    const handles = await browser.getWindowHandles();

    await browser.switchToWindow(handles[handles.length - 1]);

    const title = await browser.getTitle();
    await expect(title.toLowerCase()).toContain("syntax");
    const currentUrl = await browser.getUrl();
    await expect(currentUrl).toContain(
      "/understanding-github-code-search-syntax",
    );
    const heading = await $("h1");
    await expect(heading).toBeDisplayed();
    await expect(heading).toHaveText("Understanding GitHub Code Search syntax");
  });
});
