import { $$ } from "@wdio/globals";
import Page from "./page.js";

class CheckboxesPage extends Page {
  public open() {
    return super.open("checkboxes");
  }

  public get checkboxes() {
    return $$('input[type="checkbox"]');
  }

  public async checkFirstCheckbox() {
    const boxes = await this.checkboxes;
    await boxes[0].click();
  }

  public async isFirstCheckboxSelected() {
    const boxes = this.checkboxes;
    return boxes[0].isSelected();
  }
}

export default new CheckboxesPage();
