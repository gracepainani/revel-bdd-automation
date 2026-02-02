@filters
Feature: Filtrar coches

  Background:
    Given El usuario abre la página de coches
    And Acepta el pop-up de cookies

  Scenario: Mas de un filtro aplicado: Por tipo de combustible y cambio
    When Selecciona el filtro de combustible: "Gasolina"
    And Selecciona el filtro de cambio: "Automático"
    Then La URL debería contener los siguientes parámetros:
      | fuelTypes    | gasoline  |
      | transmission | automatic |
    And Cada tarjeta de coche listado mostrará etiquetas que contengan "Gasolina", "Híbrido" y "Automático" 

  Scenario: Un solo filtro aplicado: Por permanencia
    When Selecciona el filtro de permanencia: "12 meses"
    Then La URL debería contener los siguientes parámetros:
      | permanence | 12  |
    And Debería ver al menos un coche listado
    When El usuario elimina el filtro aplicado
    Then La URL debería ser "https://driverevel.com/coches"

Scenario: Mas de un filtro aplicado: Sin resultados
    When Selecciona el filtro de combustible: "Gasolina"
    And Selecciona el filtro de cambio: "Automático"
    And Selecciona el filtro de color: "Azul"
    Then El listado de coches muestra el mensaje: "¿No encuentras lo que buscas?"
