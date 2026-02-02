import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test} from "../fixture/fixtures";

const { Given, When, Then } = createBdd(test);

Given('El usuario abre la página de coches', async ({ carsPage }) => {
    await carsPage.navigateToCars();
});

When('Acepta el pop-up de cookies', async ({ carsPage }) => {
    await carsPage.handleCookiesPopup();
});

When('Selecciona el filtro de permanencia: {string}', async ({ carsPage }, option: string) => {
    await carsPage.selectPermanence(option);
});

When('Selecciona el filtro de combustible: {string}', async ({ carsPage }, option: string) => {
    await carsPage.selectFuel(option);
});

When('Selecciona el filtro de cambio: {string}', async ({ carsPage }, option: string) => {
    await carsPage.selectTransmission(option);
});


When('Selecciona el filtro de color: {string}', async ({ carsPage }, option: string) => {
    await carsPage.selectColor(option);
});

When('El usuario elimina el filtro aplicado', async ({ carsPage }) => {
    await carsPage.clearFilters();
});

Then('La URL debería contener los siguientes parámetros:', async ({ carsPage }, dataTable) => {
    const params: Record<string, string> = {};

    const rows = dataTable.rows();
    for (const [key, value] of rows) {
        params[key] = value;
    }
    await carsPage.expectUrlContainsParams(params);
});

Then('Debería ver al menos un coche listado', async ({ carsPage }) => {
    await carsPage.expectAtLeastOneCarCard();
});

Then('Cada tarjeta de coche listado mostrará etiquetas que contengan {string}, {string} y {string}', 
  async ({ carsPage }, tag1: string, tag2: string, tag3: string) => {
    await carsPage.expectAllCarCardsContain(tag1, tag2, tag3);
});

Then('La URL debería ser {string}', async ({ carsPage }, expectedUrl: string) => {
    await carsPage.expectExactUrl(expectedUrl);
});

Then('El listado de coches muestra el mensaje: {string}', async ({ carsPage }, expectedMessage: string) => {
    await carsPage.expectMessageInList(expectedMessage);
});
