# Devi Vilas GenZ Beauty Parlour — design sample

*A neat haircut at a fair price.*

A single-page website for a neighbourhood men-only beauty parlour with a home (mobile) service, built for middle-class
families — including older visitors and people who rarely use websites.

> **Demonstration project.** The shop timing and address are sample text —
> change them in `src/data/i18n.js`. The name, phone number, services and prices are the real brief.

## Run it

```bash
npm install
npm run dev        # http://localhost:5193
npm run build      # production build in dist/
```

## What it does

- **Three languages:** English, മലയാളം (Malayalam) and தமிழ் (Tamil), switched with big buttons at the very top
  (and again in the footer). The choice is remembered on the device. Malayalam and Tamil service names also show
  the English name underneath, since many customers know them that way.
- **Text size buttons (A− / A+)** with three reading sizes, also remembered.
- **Prices:** every service shows the shop price and the home price side by side.
- **Home service:** 3 numbered steps, the rule written as a sum (shop price + ₹50 per service + petrol), and
  big Call / WhatsApp buttons. WhatsApp opens with a ready-made message in the chosen language.
- **Total checker:** tap services to see the total at the shop and at home.
- **Call bar** fixed to the bottom of the screen on phones.

## Editing

| What | Where |
| --- | --- |
| Phone, WhatsApp number, prices, home extra (₹50) | `src/data/site.js` |
| All words in all three languages | `src/data/i18n.js` |
| Colours, sizes | `src/styles/global.css` |

## Design choices for older and non-tech users

- Base text is 20px (up to 26px with A+); buttons are at least 64px tall.
- High contrast: near-black on cream, mustard call buttons with a black outline.
- One idea per section, no sliders, pop-ups or hidden menus. Every action is a visible button with words, not
  just an icon.
- Fonts: Baloo 2 / Baloo Chettan 2 / Baloo Thambi 2 for headings (one family across all three scripts) and Noto
  Sans for reading text.

Photo: Unsplash (free licence). If it fails to load, a scissors illustration is shown instead.
