---
title: "klinic.ar & kabot — Plataforma SaaS Multi-Tenant en Producción"
description: "Co-desarrollador y Arquitecto de Software de una plataforma SaaS multi-tenant en producción y su bot asistente kabot. Backend en Rust/Python, frontend Vue/TypeScript, PostgreSQL, Meilisearch e infraestructura Linux contenerizada."
category: "Desarrollo & SaaS"
tags: ["SaaS", "Multi-Tenant", "Rust", "Python", "kabot", "PostgreSQL"]
stack: ["Rust (Axum/Tokio)", "Python (Flask/Django)", "Vue.js / TypeScript", "PostgreSQL", "Meilisearch", "Podman / Caddy"]
featured: false
githubUrl: "https://github.com/niunmango"
demoUrl: "https://klinic.ar"
order: 4
---

# klinic.ar & kabot — Arquitectura SaaS Multi-Tenant

Plataforma SaaS multi-tenant en producción diseñada con foco en rendimiento, aislamiento lógico por organización, alta disponibilidad y automatización inteligente mediante su asistente **kabot**.

## Arquitectura y Alcance Técnico

* **Backend & Concurrencia:** Servicios en Rust (`Axum`, `Tokio`) y Python (`Flask`, `Django`) junto con búsqueda instantánea en `Meilisearch` y persistencia en `PostgreSQL`.
* **Asistente Integrado (`kabot`):** Automatización operativa y flujos agénticos acoplados a la plataforma.
* **Infraestructura Linux:** Despliegue contenerizado con `Podman`/`Docker`, proxy inverso y certificados TLS automáticos con `Caddy`.
