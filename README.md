# Alfredo's Virtual Assistant — Demo Chatbot

A single-page, front-end-only demo of a customer-service chatbot for **Alfredo's
Italian Kitchen** in Somerville, MA.

> **Independent demonstration project.** This is not affiliated with, endorsed
> by, or operated by Alfredo's Italian Kitchen. It's a sample built to show how
> a simple restaurant chatbot could work.

## What this is

- A polished, restaurant-styled chat UI built with plain **HTML, CSS, and JavaScript**.
- **No API calls, no backend, no cost to run.** All responses are pre-written
  local content matched with simple keyword logic in `script.js`.
- Answers common questions about location, phone number, online ordering, and
  menu categories (pizza, subs/sandwiches, salads/appetizers, pasta/dinner
  plates), plus how to reach a real employee.
- Deliberately **refuses to guess** about hours, allergens/gluten-free prep,
  delivery areas, prices, refunds, ingredient substitutions, or current
  availability — for all of these it tells the customer to confirm directly
  with the restaurant, and surfaces a "Call the Restaurant" option.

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

## Important: placeholder data

`script.js` includes a `RESTAURANT_INFO` object at the top. The **phone number**
is verified: (617) 623-7746. The **address** and **online ordering** note are
still placeholders — they are **not real values** — so the demo is fully
functional out of the box.

Before this is ever shown to real customers or used to represent the actual
restaurant, replace the remaining placeholders in `RESTAURANT_INFO` with
verified, current information supplied by Alfredo's Italian Kitchen.

## Customizing

- **Add or edit answers:** update the `KNOWLEDGE_BASE` (safe to answer) or
  `OUT_OF_SCOPE` (must defer to a phone call) arrays in `script.js`. See
  `knowledge-base.md` for the pattern.
- **Change contact info:** edit `RESTAURANT_INFO` in `script.js` and the
  `tel:` links in `index.html`.
- **Restyle:** all visual styling lives in `styles.css`.

## Future direction (not implemented here)

This demo intentionally avoids any external API so it's free to run and easy
to share. A production version might connect this UI to a real LLM API (with
the same "don't guess" guardrails for hours/allergens/pricing/etc.) and pull
live data (hours, menu, prices) from the restaurant's actual systems instead
of hardcoded text.
