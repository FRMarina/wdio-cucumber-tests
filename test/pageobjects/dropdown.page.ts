import { $ } from "@wdio/globals";
import Page from "./page.js";

class DropdownPage extends Page {
  public open() {
    return super.open("dropdown");
  }

  public get dropdown() {
    return $("#dropdown");
  }

  public async selectOptionByText(text: string) {
    const select = await this.dropdown;
    await select.selectByVisibleText(text);
  }

  public async getSelectedOption() {
    const select = await this.dropdown;
    return select.getValue();
  }
}

export default new DropdownPage();
