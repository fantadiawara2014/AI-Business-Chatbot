# Alfredo's Virtual Assistant — Demo Chatbot

A single-page, front-end-only demo of a customer-service chatbot for **Alfredo's
Italian Kitchen** in Somerville, MA.

> **Independent demonstration project.** This is not affiliated with, endorsed
> by, or operated by Alfredo's Italian Kitchen, and this project has not been
> approved or adopted by Alfredo's. It's a sample built to show how a simple
> restaurant chatbot could work.

## What this is

- A polished, restaurant-styled chat UI built with plain **HTML, CSS, and JavaScript**.
- **No API calls, no backend, no cost to run.** All responses are pre-written
  local content matched with simple keyword logic in `script.js`.
- Answers common questions about location, hours, phone number, online
  ordering, menu categories (Pizza and Salads, Dinner, Pasta), confirmed
  pizza/salad/pasta/vegetarian/seafood/dessert items, and catering, plus how
  to reach a real employee.
- Deliberately **refuses to guess** about delivery, kids meals, parking,
  payment methods, vegan/gluten-free/allergen prep, prices, refunds,
  ingredient substitutions, or current availability — for all of these it
  tells the customer to confirm directly with the restaurant, and surfaces a
  "Call the Restaurant" option.

See `knowledge-base.md` for the full list of topics and how matching works.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: header, disclaimer, chat window, suggested questions, input box, call-to-action banner |
| `styles.css` | Restaurant-themed, mobile-friendly styling |
| `script.js` | Local knowledge base, keyword matching, chat UI logic |
| `knowledge-base.md` | Documents what the bot can and cannot answer, and why |
| `README.md` | This file |

## Running the demo

No build step or server required. Options:

1. **Double-click `index.html`** to open it directly in a browser, or
2. Serve it locally for a cleaner experience, e.g. from this folder:

   ```
   npx serve .
   ```

   or with Python:

   ```
   python -m http.server 8000
   ```

   then visit `http://localhost:8000`.

## Confirmed restaurant info

`script.js` includes `RESTAURANT_INFO`, `HOURS`, and `MENU_ITEMS` at the
top, containing confirmed information for this demo:

- **Address** — 284 Broadway, Somerville, MA 02145
- **Phone** — (617) 623-7746
- **Online ordering / website** — https://alfredosomerville.com/
- **Hours** — Monday–Thursday & Sunday 10:30 AM–10:00 PM, Friday 10:30 AM–3:00 AM, Saturday 10:30 AM–3:30 AM
- **Menu categories** — Pizza and Salads, Dinner, Pasta
- **Menu items** — confirmed pizza, salad, pasta, vegetarian, seafood, and dessert items
- **Catering** — confirmed to offer catering appetizers, salads, hot trays, and pasta

Anything not listed above (specific ingredients, prices, delivery areas, kids
meals, parking, payment methods, allergens, etc.) is **not** confirmed, and
the bot is intentionally built to defer those questions to a phone call
instead of guessing. See `knowledge-base.md` for the full breakdown.

## Customizing

- **Add or edit answers:** update the `KNOWLEDGE_BASE` (safe to answer) or
  `OUT_OF_SCOPE` (must defer to a phone call) arrays in `script.js`. See
  `knowledge-base.md` for the pattern.
- **Add or edit menu items:** update the `MENU_ITEMS` object in `script.js`.
- **Change contact info:** edit `RESTAURANT_INFO` in `script.js` and the
  `tel:` links in `index.html`.
- **Restyle:** all visual styling lives in `styles.css`.

## Future direction (not implemented here)

This demo intentionally avoids any external API so it's free to run and easy
to share. A production version might connect this UI to a real LLM API (with
the same "don't guess" guardrails for hours/allergens/pricing/etc.) and pull
live data (hours, menu, prices) from the restaurant's actual systems instead
of hardcoded text.
