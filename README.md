# Proyecto de Tests Automatizado con Playwright-BDD

Este repositorio contiene la automatización de tests para la web DriveRevel, usando Playwright-BDD. Los tests incluyen login por teléfono y email.

## Requisitos previos

- **Node.js** (versión >= 18) y npm: [https://nodejs.org/](https://nodejs.org/)  
- Git para clonar el repositorio.

 TypeScript se instala automáticamente con las dependencias del proyecto.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo
```

### Instalar dependencias:

```bash
npm install
```


### Instalar Playwright y browsers:

```bash
npx playwright install
```


### Instalar Playwright-BDD:

```bash
npm i -D playwright-bdd 
```

## Comandos para ejecutar tests

```bash
npx playwright test
```


### Ejecutar un test específico en este caso el tag de Login

```bash
npx bddgen --tags "@login" && npx playwright test
```


### Mostrar el último reporte HTML:

```bash
npx playwright show-report
```


# Login con OTP Dinámico en Playwright-BDD

En el word del ejercicio se comenta que el OTP es con Twilio e investigando un poco, existe Twilio Sandbox que permite enviar mensajes SMS a números de prueba.

Por lo que leí en internet y consultando con la IA el Flujo del test sería:

1. Abrir la página de login: el test abre la página de login de la aplicación.

2. Ingresar el teléfono: el step Ingresa su teléfono completa el número de prueba.

3. Enviar OTP: se hace clic en continuar para que la aplicación genere un OTP.

4. Obtener OTP desde Twilio Sandbox:

    - El test usa la API de Twilio para consultar los últimos mensajes enviados al número de prueba.

    - Extrae automáticamente el código OTP del SMS.

5. Ingresar OTP: el test ingresa el código dinámico en el formulario.

6. Verificar login exitoso: se comprueba que la página principal o dashboard es visible.

## Qué se necesita para poder realizar el flujo:

- TWILIO_ACCOUNT_SID
- TWILIO_AUTH_TOKEN
- TWILIO_PHONE_NUMBER (sandbox number)

Estos valores se guardan como secretos en GitHub Actions.

1. Instalar SDK de Twilio

```bash
    npm install twilio
```

2. Función para obtener el OTP más reciente:

```bash
import Twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID!;
const authToken = process.env.TWILIO_AUTH_TOKEN!;
const fromNumber = process.env.TWILIO_PHONE_NUMBER!;

const client = Twilio(accountSid, authToken);

export async function getLatestOtp(toNumber: string): Promise<string> {
  const messages = await client.messages.list({
    to: toNumber,
    from: fromNumber,
    limit: 5, // lee los últimos mensajes
  });

  if (!messages.length) throw new Error('No se encontró OTP');

  // Supongamos que el OTP está en el mensaje como números de 4 dígitos
  const otpMatch = messages[0].body?.match(/\d{4}/);
  if (!otpMatch) throw new Error('OTP no encontrado en el mensaje');

  return otpMatch[0];
}
```

3. Usar en tu step BDD:

```bash
When('Ingresa el código OTP para {string}', async ({ loginPage }, phoneNumber: string) => {
  const otp = await getLatestOtp(phoneNumber); // obtenemos OTP desde Twilio
  await loginPage.enterOtp(otp);
});
```

Aquí phoneNumber sería el número al que envías el OTP en tu test.

Esto permite que tus tests lean el OTP real dinámicamente y funcionen en CI/CD.

4. Configuración en GitHub Actions

Guardas los secretos: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER.

Tu workflow puede ejecutar:

```bash
env:
  TWILIO_ACCOUNT_SID: ${{ secrets.TWILIO_ACCOUNT_SID }}
  TWILIO_AUTH_TOKEN: ${{ secrets.TWILIO_AUTH_TOKEN }}
  TWILIO_PHONE_NUMBER: ${{ secrets.TWILIO_PHONE_NUMBER }}

steps:
  - uses: actions/checkout@v3
  - name: Setup Node
    uses: actions/setup-node@v3
    with:
      node-version: 20
  - run: npm install
  - run: npx playwright test
  ```


El workflow de GitHub Actions (.github/workflows/playwright-otp-example.yml) incluye lo siguiente:

- Instalación de Node.js y dependencias.

- Ejecución de los tests con Playwright.

- Acceso seguro a Twilio para obtener el OTP dinámico.

Esto permite que los tests se ejecuten automáticamente sin intervención manual, obteniendo el OTP real de manera confiable.

# Pruebas a automatizar en Login y Filtros:

Para el Login:
- OTP incorrecto
- Teléfono incompleto (2 digitos por ejemplo)
- Email con formato erróneo
- Distintos prefijos (Quizás paises con mas importancia o donde mas se usa revel)

Para el filtro:
- Filtro aplicado desde la opción "Filtros"
- Filtros aplicados desde los filtros rapidos.
- Filtro por cuota mensual

Nota: Por el tema del captcha y aceptar las cookies lo que se puede hacer ya mas avanzado es guardar en un json un archivo
de tipo json con un storage state como un setup, asi no se tiene que aceptar en cada test.