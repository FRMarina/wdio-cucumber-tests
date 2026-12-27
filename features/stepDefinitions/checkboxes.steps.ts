import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import checkboxesPage from "../../test/pageobjects/checkboxes.page";

Given("I open the checkboxes page", async () => {
  await checkboxesPage.open();
});

When("I check the first checkbox", async () => {
  await checkboxesPage.checkFirstCheckbox();
});

Then("the first checkbox should be checked", async () => {
  expect(await checkboxesPage.isFirstCheckboxSelected()).toBe(true);
});
