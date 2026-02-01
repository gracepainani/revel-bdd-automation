import { test as base } from "playwright-bdd";
import { LoginPage } from "../page/loginPage";

type Fixtures = {
    loginPage: LoginPage;
}

export const test = base.extend<Fixtures>({
    loginPage: async({page}, use) => {
        const loginObject = new LoginPage(page);
        await use(loginObject);
    }

})
