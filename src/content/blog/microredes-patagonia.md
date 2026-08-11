---
title: "Simulación de Microredes Híbridas para la Patagonia Nordeste"
description: "Un análisis sobre la combinación de energía eólica y fotovoltaica en sistemas aislados utilizando el System Advisor Model (SAM) del NREL."
pubDate: 2026-07-20
tags: ["Energías Renovables", "SAM", "Patagonia", "Eólica", "Solar"]
featured: true
---

# Simulación de Microredes Híbridas para la Patagonia Nordeste

La Patagonia argentina es reconocida mundialmente por su excepcional recurso eólico. Sin embargo, en el diseño de microredes aisladas para abastecimiento de puestos rurales, estaciones meteorológicas o nodos de comunicación en Río Negro, confiar en una única fuente renovable puede resultar ineficiente o requerir bancos de baterías excesivamente costosos.

## La Complementariedad Eólico-Fotovoltaica

En la Zona Atlántica y la Línea Sur rionegrina, la correlación entre la radiación solar y la velocidad del viento muestra una clara complementariedad estacional y diaria:

* **Verano / Horas Diurnas:** Alta irradiancia solar compensa períodos de menor intensidad eólica.
* **Invierno / Horas Nocturnas:** Vientos constantes sostienen la generación eléctrica cuando la energía solar disminuye drásticamente.

## Modelado con System Advisor Model (SAM)

Utilizando el paquete **System Advisor Model (SAM)** desarrollado por el NREL (National Renewable Energy Laboratory), es posible simular con precisión:

1. **Cálculo del LCOE (Costo Nivelado de Energía):** Optimización del balance entre metros cuadrados de paneles fotovoltaicos, potencia del aerogenerador y capacidad en kWh del banco de baterías.
2. **Curvas de Descarga:** Evaluación de la vida útil de baterías en función de la profundidad de descarga esperada en invierno.
3. **Integración con Python:** Automatización de escenarios mediante los bindings de PySAM para barridos de parámetros agroclimáticos locales.

---

> El desarrollo de microredes autónomas es un pilar fundamental para el arraigo rural y la sustentabilidad energética en la región patagónica.
