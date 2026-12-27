import { $, browser } from "@wdio/globals";
import Page from "./page.js";

class DynamicLoading extends Page {
  public open() {
    return super.open("dynamic_loading/1");
  }

  public async clickStart() {
    await $("#start button").click();
  }

  public async getPhrase() {
    const text: string = await $("#finish>h4").getText();
    return text;
  }
  public async loadingPage() {
    await browser.waitUntil(
      async () => {
        const text = await this.getPhrase();
        return text === "Hello World!";
      },
      { timeout: 10000, timeoutMsg: "error of loading method" },
    );
  }
}

export default new DynamicLoading();
