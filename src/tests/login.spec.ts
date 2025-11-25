import loginApi from "../api/apiClients/api/login.api";
import { loginPage, homePage } from "../ui/pages";

describe("[Sales Portal] [Login]", () => {
  it.skip("Should login with valid credentials - basic", async function () {
    await browser.url("https://anatoly-karpovich.github.io/aqa-course-project/#/login");
    //#emailinput
    //#passwordinput
    //"button.btn-lg"

    const welcome = $(".welcome-text");
    const emailInput = await $("#emailinput").getElement();
    await emailInput.setValue("student19@gmail.com");
    await $("#passwordinput").setValue("12345678");
    await $("button.btn-lg").click();

    await welcome.waitForDisplayed({ timeout: 5000 });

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

    //1
    const actualText = await welcome.getText();
    expect(actualText).toBe("Welcome to Sales Management Portal");

    //2
    await expect(welcome).toHaveText("Welcome to Sales Management Portal1");
  });

  it("Should login with valid credentials", async function () {
    await loginPage.openPortal();
    await loginPage.fillCredentials({ username: process.env.USER_NAME!, password: process.env.USER_PASSWORD! });
    await loginPage.submit();
    await homePage.waitForDisplayed(homePage.welcomeMessage);
    await homePage.waitForSpinners();
    // await expect($(homePage.welcomeMessage)).toHaveText("Welcome to Sales Management Portal1");
    const actualText = await homePage.getText(await $(homePage.welcomeMessage).getElement());
    expect(actualText).toBe("Welcome to Sales Management Portal");
  });

  it("Should login via api with valid credentials", async function () {
    const response = await loginApi.login({ username: process.env.USER_NAME!, password: process.env.USER_PASSWORD! });
    expect(response.status).toBe(200);
    expect(response.body.IsSuccess).toBe(true);
    expect(response.body.ErrorMessage).toBe(null);
    console.log(response.body);
  });
});
