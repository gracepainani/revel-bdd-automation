@login
Feature: Login en DriveRevel

  Background:
    Given El usuario abre la página de login

  Scenario: Login con teléfono registrado
    When Ingresa su "teléfono": "879542345"
    And Hace clic en continuar
    And Ingresa el código OTP: "8048"
    Then Debería ver la página principal

  Scenario: Login con email registrado
    When Da clic en continuar con el correo electrónico
    And Ingresa su "email": "jorge.diaz+casopractico@driverevel.com"
    And Hace clic en continuar
    And Ingresa el código OTP: "8048"
    Then Debería ver la página principal

  Scenario: Login con teléfono no registrado
    When Ingresa su "teléfono": "554345234"
    And Hace clic en continuar
    Then Se muestra el pop-up de bienvenida

  Scenario: Login con prefijo +34 (ESPAÑA) y teléfono de más de 9 digitos
    When Ingresa su "teléfono": "1234567899"
    And Hace clic en continuar
    Then Debería ver un mensaje de error por formato no válido en el teléfono


    # Los test de login con un telefono/email correcto están fallando ya que al ejecutarse por la auto sale un captcha.
    # Lo mejor en estos casos es hacer primero un login manual metiendo las credenciales por dotenv, guardar la sesión y reutilizarla posteriormente para los test.
    # Eso o consultar si el entorno maneja esto por variables y se puede activar/desactivar de esa forma.

    # Por otro lado aca abria que meter test donde se seleccione otro prefijo de pais
    # Incluso scenarios otline donde se pueda meter validaciones de formato segun el pais (Cantidad de digitos etc)
