import { logStep } from "../../utils/logStep";
import { BasePage } from "./base.page";

export class SalesPortalPage extends BasePage {
  readonly spinner = ".spinner-border";

  @logStep("Wait for spinners to disappear")
  async waitForSpinners() {
    await browser.waitUntil(
      async () => {
        const spinneres = await $$(".spinner-border").getElements();
        return !spinneres.length;
      },
      {
        timeout: 10000,
        interval: 300,
        timeoutMsg: "Spinners are still displayed",
      }
    );
  }

  async openPortal() {
    await browser.url("https://anatoly-karpovich.github.io/aqa-course-project/#/login");
  }
}
