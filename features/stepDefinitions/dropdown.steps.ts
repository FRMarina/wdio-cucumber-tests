import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import dropdownPage from "../../test/pageobjects/dropdown.page";

Given("I open a Dropdown page", async () => {
  await dropdownPage.open();
});

When("I select the provided option", async () => {
  await dropdownPage.selectOptionByText("Option 1");
});

Then("I check the selected option", async () => {
  const selected = await dropdownPage.getSelectedOption();
  expect(selected).toBe("1");
});
