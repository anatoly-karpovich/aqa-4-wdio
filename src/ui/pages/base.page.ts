type Element = WebdriverIO.Element | string;

export class BasePage {
  private isSelector(selector: Element): selector is string {
    return typeof selector === "string";
  }
  async findElement(element: Element) {
    if (this.isSelector(element)) {
      const found = await $(element).getElement();
      return found;
    }
    return element;
  }

  async waitForDisplayed(
    selector: Element,
    options: { timeout?: number; interval?: number; reverse?: boolean; timeoutMsg?: string } = {
      timeout: 5000,
      interval: 500,
      timeoutMsg: "Element is not displayed",
      reverse: false,
    }
  ) {
    const { timeout, interval, timeoutMsg, reverse } = options;
    const element = await this.findElement(selector);
    await element.waitForDisplayed({
      timeout: timeout || 5000,
      interval: interval || 500,
      timeoutMsg: timeoutMsg || "Element is not displayed",
      reverse: reverse || false,
    });
    return element;
  }

  async waitForEnabled(
    selector: Element,
    options?: { timeout?: number; interval?: number; reverse?: boolean; timeoutMsg?: string }
  ) {
    const element = await this.waitForDisplayed(selector, options);
    await element.waitForEnabled();
    return element;
  }

  async click(selector: Element) {
    const element = await this.waitForEnabled(selector);
    await element.click();
  }

  async setValue(selector: Element, text: string | number) {
    const element = await this.waitForEnabled(selector);
    await element.setValue(text);
  }

  async getText(selector: Element) {
    const element = await this.waitForDisplayed(selector);
    return await element.getText();
  }
}
