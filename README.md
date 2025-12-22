# Currency Converter

A small React application for converting currencies.  
Built as a technical assessment with focus on architecture, component composition, and code quality.

![Currency Converter UI](./assets/Screenshot.png)

---

## What it does

- Converts an entered amount from one currency to another
- Allows selecting source and target currencies
- Supports swapping currencies
- Displays the result in a readable format

The application uses live data from the CurrencyBeacon API.

---

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- pnpm

---

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 20+)
- pnpm

---

### API Setup (CurrencyBeacon)

This project uses the **CurrencyBeacon API** to fetch available currencies and perform currency conversion.

To run the application locally, you need to create a free CurrencyBeacon account and generate an API key:

1. Go to https://currencybeacon.com/register
2. Create a free account
3. Log in to the dashboard
4. Copy your **API Key** from the *API Token Information* section

---

### Environment Variables

Create a local environment file from the example:

```bash
cp .env.example .env.local

Add your API key to .env.local:
VITE_CURRENCYBEACON_API_KEY=YOUR_API_KEY
```

---

### install Dependencies

```bash
pnpm install
```

---

### Run the Application

Production-like build (recommended)

```bash
pnpm build
pnpm preview
```

The application available on http://localhost:4173

Development mode (optional)

```bash
pnpm dev
```

## Assumptions & Decisions

- **Component library choice:** I used shadcn/ui (Radix primitives) + Tailwind to get accessible components quickly (keyboard navigation, focus management, ARIA) without spending time on custom UI.
- **Currency list performance:** Rendering ~160 currency options inside a native `Select` caused noticeable UI lag in the initial implementation.
- **Virtualization attempt:** I experimented with list virtualization, but for `Select` it introduces a UX issue: when the selected item gets virtualized out of the DOM, the trigger may lose the ability to render the selected label consistently (flickering/empty value while scrolling).
- **Final approach:** I switched to a `Popover` + searchable list (combobox-like) pattern. This keeps accessibility, improves interaction (search), and avoids the selected-label issue while keeping rendering cost low.
