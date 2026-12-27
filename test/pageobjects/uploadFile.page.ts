import { $ } from "@wdio/globals";
import Page from "./page.js";
import path from "node:path";

class UploadFile extends Page {
  public open() {
    return super.open("upload");
  }

  public get selectFile() {
    return $("#file-upload");
  }

  public get uploadButton() {
    return $("#file-submit");
  }

  public get uploadedFile() {
    return $("#uploaded-files");
  }

  public async uploadFile(fileName: string) {
    const filePath = path.resolve(
      import.meta.dirname,
      "../../fixtures",
      fileName,
    );
    await this.selectFile.setValue(filePath);
    await this.uploadButton.click();
  }

  public async getUploadedFileName(): Promise<string> {
    return await this.uploadedFile.getText();
  }
}

export default new UploadFile();
