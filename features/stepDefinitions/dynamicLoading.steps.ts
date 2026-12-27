import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import DynamicLoading from "../../test/pageobjects/dynamicLoading.page.js";

Given("I am on the Dynamic loading page", async () => {
  await DynamicLoading.open();
});

When(
  "I click on the button Start and waiting when the text is loaded",
  async () => {
    await DynamicLoading.clickStart();
  },
);

Then("the text {string} is loaded successfully", async (expected: string) => {
  await DynamicLoading.loadingPage();
  expect(await DynamicLoading.getPhrase()).toBe(expected);
});
