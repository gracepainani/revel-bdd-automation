import { test as base } from "playwright-bdd";
import { LoginPage } from "../page/loginPage";
import { CarsPage } from "../page/carsPage";

type Fixtures = {
    loginPage: LoginPage;
    carsPage: CarsPage;
}

export const test = base.extend<Fixtures>({
    loginPage: async({page}, use) => {
        const loginObject = new LoginPage(page);
        await use(loginObject);
    },

    carsPage: async ({ page }, use) => {
        const carsObject = new CarsPage(page);
        await use(carsObject);
  },

})
