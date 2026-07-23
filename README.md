# Auto.Hunt — Multilingual Car Import Website

Professional turnkey car import website inspired by trans-auto.pl with Auto.Hunt design.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS 4**
- **next-intl** — multilingual (PL, RU, EN, UK)
- **Framer Motion** — animations
- **React Hook Form + Zod** — forms

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/pl` by default.

## Languages

Locale без префикса в URL (`localePrefix: never`) — cookie `NEXT_LOCALE`.

| Code | Language |
|------|----------|
| pl   | Polski (default) |
| cs   | Čeština |
| de   | Deutsch |
| sk   | Slovenčina |

Переключатель языка в шапке. Города и валюты: `GET /api/cities` (+ `src/data/cities.ts`).

## Features

- Hero carousel with featured cars
- Filterable car catalog (brand, location, price, category)
- Services, about, deposit protection sections
- 8-step import process
- Customer reviews carousel
- Contact information
- Consultation / quote modal forms
- Floating CTA button
- Newsletter subscription
- Fully responsive design

## Project Structure

```
src/
├── app/[locale]/     # Localized pages
├── components/       # UI components & sections
├── data/             # Cars & reviews data
├── i18n/             # Internationalization config
└── messages/         # Translation files (pl, ru, en, uk)
```

## Build

```bash
npm run build
npm start
```

## Production

Домен: [autohunt.monocode.app](https://autohunt.monocode.app)

Полный гайд по установке на сервер (пакеты → Nginx → SSL → PM2): [DEPLOY.md](./DEPLOY.md)
