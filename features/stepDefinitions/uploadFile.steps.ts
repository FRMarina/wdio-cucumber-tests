import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "expect-webdriverio";
import uploadFilePage from "../../test/pageobjects/uploadFile.page";

Given("I am on uploading file page", async () => {
  await uploadFilePage.open();
});

When("I select the file {string} to be uploaded", async (fileName: string) => {
  await uploadFilePage.uploadFile(fileName);
});

Then("the file {string} is uploaded successfully", async (fileName: string) => {
  const uploadedName = await uploadFilePage.getUploadedFileName();
  expect(uploadedName).toBe(fileName);
});
