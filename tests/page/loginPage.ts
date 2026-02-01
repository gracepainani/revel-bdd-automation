import { Page, Locator, expect} from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly URL_LOGIN: string = "https://driverevel.com/login";
    readonly continueEmailButton: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly continueButton: Locator;
    readonly otpInput: Locator;
    readonly homePageMarker: Locator;
    readonly phoneErrorMessage: Locator;
    readonly viewCarsButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.continueEmailButton = page.locator('button[type="button"]:has-text("Continúa con el correo electrónico")');
        this.emailInput = page.locator('input[name="email"]');
        this.phoneInput = page.locator('input[name="phone number"]');
        this.continueButton = page.locator('form button[type="submit"]');
        this.otpInput = page.locator('input[autocomplete="one-time-code"]');
        this.homePageMarker = page.locator('text=Dashboard');
        this.phoneErrorMessage = page.getByText('El número no tiene el formato correcto');
        this.viewCarsButton = page.locator('button', { hasText: 'Ver coches' });
    }

    async navigateToLogin() {
        await this.page.goto(this.URL_LOGIN);
    }

    async clickContinueEmailButton() {
        await this.continueEmailButton.click();
    }

    async enterEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async enterPhone(phone: string) {
        await this.phoneInput.fill(phone);
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async enterOtp(otp: string) {
        await this.otpInput.fill(otp);
    }

    async isPhoneErrorVisible(): Promise<boolean> {
        return await this.phoneErrorMessage.isVisible();
    }

    async isHomePageVisible(): Promise<boolean> {
        return await this.homePageMarker.isVisible();
    }

    async expectWelcomePopup() {
        await expect(this.viewCarsButton).toBeVisible();
  }

    }