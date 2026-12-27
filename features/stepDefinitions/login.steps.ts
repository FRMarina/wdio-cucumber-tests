import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import LoginPage from "../../test/pageobjects/login.page";
import SecurePage from "../../test/pageobjects/secure.page";

Given("I'm on login page", async () => {
  await LoginPage.open();
});

When(
  "I login with {string} and {string}",
  async (username: string, password: string) => {
    await LoginPage.login(username, password);
  },
);

Then(
  "I should see a flash message saying {string}",
  async (message: string) => {
    await expect(SecurePage.flashAlert).toBeExisting();
    await expect(SecurePage.flashAlert).toHaveText(
      expect.stringContaining(message),
    );
  },
);
