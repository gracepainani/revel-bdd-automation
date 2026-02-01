import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test} from "../fixture/fixtures";

const { Given, When, Then } = createBdd(test);


Given('El usuario abre la página de login', async ({ loginPage }) => {
  await loginPage.navigateToLogin();
});

When('Da clic en continuar con el correo electrónico', async ({ loginPage }) => {
  await loginPage.clickContinueEmailButton();
});

When('Ingresa su {string}: {string}', async ({ loginPage }, field: string, value: string) => {
  if (field.toLowerCase() === 'teléfono') {
    await loginPage.enterPhone(value);
  } else if (field.toLowerCase() === 'email') {
    await loginPage.enterEmail(value);
  } else {
    throw new Error(`Campo no soportado: ${field}`);
  }
});

When('Hace clic en continuar', async ({ loginPage }) => {
  await loginPage.clickContinue();
});

When('Ingresa el código OTP: {string}', async ({ loginPage }, otp: string) => {
  await loginPage.enterOtp(otp);
});


Then('Se muestra el pop-up de bienvenida', async ({loginPage}) => {
    await loginPage.expectWelcomePopup();
  });

Then('Debería ver un mensaje de error por formato no válido en el teléfono', async ({ loginPage}) => {
  await loginPage.isPhoneErrorVisible();
}); 

Then('Debería ver la página principal', async ({ loginPage }) => {
  expect(await loginPage.isHomePageVisible()).toBeTruthy();
});

