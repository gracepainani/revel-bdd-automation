import { Page, Locator, expect } from '@playwright/test';

export class CarsPage {
    readonly page: Page;
    readonly URL_CARS: string = "https://driverevel.com/coches";
    readonly permanenceFilterButton: Locator;
    readonly fuelFilterButton: Locator;
    readonly transmissionFilterButton: Locator;
    readonly colorFilterButton: Locator;
    readonly carCards: Locator;
    readonly acceptCookiesButton: Locator;
    readonly rejectCookiesButton: Locator;
    readonly clearFilterButton: Locator;
    readonly noResultsMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.permanenceFilterButton = page.locator('div.FilterShortcutButton_filter__button__ZCF57:has-text("Permanencia")'); // coloco este pero debería pedirse un dataTestID
        this.fuelFilterButton = page.locator('div.FilterShortcutButton_filter__button__ZCF57:has-text("Combustible")'); // coloco este pero debería pedirse un dataTestID
        this.transmissionFilterButton = page.locator('div.FilterShortcutButton_filter__button__ZCF57:has-text("Cambio")'); // coloco este pero debería pedirse un dataTestID
        this.colorFilterButton = page.locator('div.FilterShortcutButton_filter__button__ZCF57:has-text("Color")');
        this.carCards = page.locator('.CarCard_card__zqiZ4, .CarCardMobile_card__8RWpE').filter({ visible: true }).filter({ hasNot: page.getByText('¿No encuentras lo que buscas?') });
        this.acceptCookiesButton = page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll');
        this.rejectCookiesButton = page.locator('#CybotCookiebotDialogBodyButtonDecline');
        this.clearFilterButton = page.locator('div[class*="FilterShortcutButton_filter__button__reset"]'); 
        this.noResultsMessage = page.locator('p[class*="Text_displayS__semibold"]').filter({ hasText: '¿No encuentras lo que buscas?' }); 
    }

    async navigateToCars() {
        await this.page.goto(this.URL_CARS);
        await this.handleCookiesPopup();

    }

    async handleCookiesPopup() {
        try {
        await this.acceptCookiesButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.acceptCookiesButton.click();
        
        await expect(this.acceptCookiesButton).toBeHidden();
    } catch (error) {
        console.log("El pop-up de cookies no apareció o ya fue aceptado.");}
    }

    // coloco ese selector pero debería pedirse un dataTestID
    async selectPermanence(option: string) {
        await this.permanenceFilterButton.click();
        const permanenceOption = this.page.locator(`div[class*="PermanenceFilterShortcut_modal__button"]:has-text("${option}")`).first();
        await permanenceOption.click();
    }

    // coloco ese selector pero debería pedirse un dataTestID
    async selectFuel(option: string) {
        await this.fuelFilterButton.click();
        const fuelOption = this.page.locator(`div[class*="FuelTypeFilterShortcut_button"]:has-text("${option}")`).first();
        await fuelOption.click();
    }

    // coloco ese selector pero debería pedirse un dataTestID
    async selectTransmission(option: string) {
        await this.transmissionFilterButton.click();
        const transmissionOption = this.page.locator(`div[class*="TransmissionFilterShortcut_modal__button__wrapper"]:has-text("${option}")`).first();
        await transmissionOption.click();
    }

     async selectColor(option: string) {
        await this.colorFilterButton.click();
        const colorOption = this.page.locator(`div[class*="ColorsFilterShortcut_button"]:has(p:has-text("${option}"))`).first();
        await colorOption.click();
    }

    async expectUrlContainsParams(params: Record<string, string>) {
        const url = this.page.url();
        for (const [key, value] of Object.entries(params)) {
            if (!url.includes(`${key}=${value}`)) {
                throw new Error(`La URL no contiene el parámetro esperado: ${key}=${value}. URL actual: ${url}`);
            }
        }
    }

    async expectAtLeastOneCarCard() {
        const firstCard = this.carCards.first();
        await expect(firstCard).toBeVisible({ timeout: 10000 });
        await firstCard.scrollIntoViewIfNeeded();

        const count = await this.carCards.count();
        expect(count).toBeGreaterThan(0);
    }

    async rejectCookies() {
        if (await this.rejectCookiesButton.isVisible({ timeout: 3000 })) {
            await this.rejectCookiesButton.click();
        }
    }

    async expectAllCarCardsContain(fuel1: string, fuel2: string, transmission: string) {
        const firstCard = this.carCards.first();
        await expect(firstCard).toBeVisible({ timeout: 10000 });
        await firstCard.scrollIntoViewIfNeeded();

        const count = await this.carCards.count();
        console.log(`Tarjetas visibles encontradas: ${count}`);
    
    for (let i = 0; i < count; i++) {
        const card = this.carCards.nth(i);
        const cardText = await card.innerText();

        await expect(card).toContainText(transmission);

        const hasCorrectFuel = cardText.includes(fuel1) || cardText.includes(fuel2);
        
        if (!hasCorrectFuel) {
            throw new Error(
                `La tarjeta nro ${i} no contiene ni "${fuel1}" ni "${fuel2}". \nTexto encontrado: ${cardText}`
            );
        }
    }
}

    async clearFilters() {
        await this.clearFilterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async expectExactUrl(expectedUrl: string) {
        await expect(this.page).toHaveURL(expectedUrl, { timeout: 7000 });
    }

    async expectMessageInList(message: string) {
        await expect(this.noResultsMessage).toBeVisible({ timeout: 10000 });
        await expect(this.noResultsMessage).toContainText(message);
    }
    
}
