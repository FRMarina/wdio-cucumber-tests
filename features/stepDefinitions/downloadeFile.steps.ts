import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import downloadFilePage from "../../test/pageobjects/downloadFile.page";
import fs from "fs";
Given("I am on download file page", async () => {
  await downloadFilePage.open();
});

When("I select the file to download", async () => {
  await downloadFilePage.downloadFile();
});

Then("the file is downloaded", async () => {
  const file = await downloadFilePage.waitForDownload();
  expect(fs.existsSync(file)).toBe(true);
});
