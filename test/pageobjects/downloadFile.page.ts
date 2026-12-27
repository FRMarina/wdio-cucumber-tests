import { $, browser } from "@wdio/globals";
import Page from "./page.js";
import fs from "fs";
import path from "path";

class DownloadFile extends Page {
  private readonly fileName = "some-file.txt";

  public open() {
    return super.open("download");
  }

  public get selectFile() {
    return $(`a=${this.fileName}`);
  }

  public async downloadFile() {
    const link = await this.selectFile;
    await link.click();
  }

  public async waitForDownload() {
    const filePath = path.resolve(`./downloads/${this.fileName}`);
    await browser.waitUntil(
      () => fs.existsSync(filePath) && !fs.existsSync(filePath + ".crdownload"),
      {
        timeout: 10000,
        timeoutMsg: `File ${this.fileName} not found in downloads`,
      },
    );
    return filePath;
  }
}

export default new DownloadFile();
