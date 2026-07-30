# Knowledge Base — Alfredo's Virtual Assistant (Demo)

This document describes what the demo chatbot in `script.js` knows, how it decides
what to answer, and — just as important — what it deliberately refuses to guess about.

This is an **independent demonstration**, not an official product of Alfredo's Italian
Kitchen, and this project has not been approved or adopted by Alfredo's. The contact
details, hours, and menu items below have been confirmed for this demo; anything
else should be treated as unverified.

## How matching works

`script.js` uses simple local keyword matching — no API, no external calls:

1. The user's message is lowercased and checked against a list of **out-of-scope**
   keyword sets first (delivery, allergens/vegan/gluten-free, kids meals, parking,
   payment, prices, refunds, substitutions, availability). If any match, the bot
   refuses to guess and points the customer to the phone number.
2. If nothing out-of-scope matched, the message is scored against each
   **in-scope** knowledge base entry by counting keyword hits. The
   highest-scoring entry's response is returned.
3. If no keywords match anything, the bot returns a generic fallback and
   surfaces the "call the restaurant" option.

## Topics the bot WILL answer (confirmed information)

| Topic | Example trigger phrases |
|---|---|
| Greeting | "hi", "hello", "hey" |
| Location | "location", "address", "where are you located" |
| Hours | "hours", "what time", "what are your hours today" |
| Phone number | "phone", "number", "contact number" |
| Online ordering | "order online", "how can i order" |
| Menu categories | "menu categories", "what's on the menu" |
| Vegetarian options | "vegetarian" |
| Pizza | "pizza", "slice" |
| Salads | "salad", "salads" |
| Pasta | "pasta" |
| Dinner | "dinner" |
| Seafood | "seafood", "shrimp", "fish" |
| Desserts | "dessert", "desserts", "sweet" |
| Catering | "catering", "cater" |
| Talk to an employee | "talk to a person", "human", "employee", "manager" |

Hours responses are generated dynamically: asking about hours "today" returns
that day's hours; a general hours question returns the full weekly schedule.
Menu-item responses (pizza, salads, pasta, vegetarian, seafood, desserts) pull
from the confirmed `MENU_ITEMS` lists in `script.js` and show a representative
sample rather than the full list, to keep chat bubbles concise.

The **vegetarian** response always lists a sample of confirmed vegetarian
items *and* appends: "Please call Alfredo's at (617) 623-7746 to confirm
ingredients, substitutions, cross-contact, and preparation for dietary
restrictions." Items are only ever described as "vegetarian" — never as
vegan, gluten-free, allergy-safe, halal, or otherwise, since none of that is
confirmed.

## Topics the bot will NOT guess about

The bot is explicitly programmed to **never fabricate** answers on these
topics, and instead directs the customer to call the restaurant at
(617) 623-7746:

- **Delivery** — availability and delivery areas aren't confirmed for this demo.
- **Vegan / gluten-free / allergens** — a food-safety issue; wrong guesses could cause real harm. (Vegetarian items *are* confirmed — see above.)
- **Kids meals** — not confirmed for this demo.
- **Parking** — not confirmed for this demo.
- **Payment methods** — which cards/payment types are accepted isn't confirmed.
- **Prices** — menu pricing changes and varies by channel (dine-in vs. delivery apps).
- **Refunds / order issues** — requires human judgment and account/order access the bot doesn't have.
- **Ingredient substitutions** — depends on daily kitchen stock and chef discretion.
- **Current availability** ("is X in stock today?") — real-time information the bot cannot know.

## Verified data

`RESTAURANT_INFO`, `HOURS`, and `MENU_ITEMS` in `script.js` are confirmed for this demo:

- **Address** — 284 Broadway, Somerville, MA 02145.
- **Phone number** — (617) 623-7746.
- **Online ordering / website** — https://alfredosomerville.com/.
- **Hours** — Monday–Thursday and Sunday 10:30 AM–10:00 PM, Friday 10:30 AM–3:00 AM, Saturday 10:30 AM–3:30 AM.
- **Menu categories** — Pizza and Salads, Dinner, Pasta.
- **Menu items** — confirmed pizza, salad, pasta, vegetarian, seafood, and dessert items in `MENU_ITEMS`.
- **Catering** — confirmed to offer catering appetizers, salads, hot trays, and pasta (specifics like availability, quantities, pricing, and advance ordering still require a call).

Anything not covered by the above (specific ingredients, prices, delivery
areas, kids meals, parking, payment methods, etc.) is unverified and the bot
defers to a phone call rather than guessing. See `README.md` for more on the
disclaimer.

## Extending this demo

To add a new in-scope topic, add an entry to the `KNOWLEDGE_BASE` array in
`script.js` with a `topic` name, an array of `keywords`, a `response` (a string,
or a function of the lowercased input text for dynamic answers like hours), and
an optional `cta` ("call", "order", or `null`). To add confirmed menu items,
extend `MENU_ITEMS` and reference it with the `sample()` helper. To mark a
topic as something the bot should never guess about, add it to `OUT_OF_SCOPE`
instead.
