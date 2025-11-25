import { logStep } from "../../utils/logStep";
import { SalesPortalPage } from "./salesPortal.page";

class LoginPage extends SalesPortalPage {
  readonly emailInput = "#emailinput";
  readonly passwordInput = "#passwordinput";
  readonly loginButton = "button.btn-lg";

  @logStep("Fill credentials on Login Page")
  async fillCredentials(credentials: { username: string; password: string }) {
    await this.setValue(this.emailInput, credentials.username);
    await this.setValue(this.passwordInput, credentials.password);
  }

  @logStep("Click login button on Login Page")
  async submit() {
    await this.click(this.loginButton);
  }
}

export default new LoginPage();
