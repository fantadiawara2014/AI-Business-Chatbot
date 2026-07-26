# Knowledge Base — Alfredo's Virtual Assistant (Demo)

This document describes what the demo chatbot in `script.js` knows, how it decides
what to answer, and — just as important — what it deliberately refuses to guess about.

This is an **independent demonstration**, not an official product of Alfredo's Italian
Kitchen. Nothing in this file should be treated as verified, current information about
the real restaurant.

## How matching works

`script.js` uses simple local keyword matching — no API, no external calls:

1. The user's message is lowercased and checked against a list of **out-of-scope**
   keyword sets first (hours, allergens, delivery area, prices, refunds,
   substitutions, availability). If any match, the bot refuses to guess and
   points the customer to the phone number.
2. If nothing out-of-scope matched, the message is scored against each
   **in-scope** knowledge base entry by counting keyword hits. The
   highest-scoring entry's canned response is returned.
3. If no keywords match anything, the bot returns a generic fallback and
   surfaces the "call the restaurant" option.

## Topics the bot WILL answer (pre-written, fixed responses)

| Topic | Example trigger phrases |
|---|---|
| Greeting | "hi", "hello", "hey" |
| Location | "location", "address", "where are you" |
| Phone number | "phone", "number", "contact number" |
| Online ordering | "order online", "delivery app", "doordash" |
| Pizza | "pizza", "slice", "pepperoni" |
| Subs & sandwiches | "sub", "sandwich", "hoagie", "grinder" |
| Salads & appetizers | "salad", "appetizer", "starter" |
| Pasta & dinner plates | "pasta", "spaghetti", "ziti", "lasagna" |
| Talk to an employee | "talk to a person", "human", "manager" |

These answers are intentionally general (e.g., "we typically serve classic
Italian-American pizza") rather than specific menu-item claims, since the demo
has no verified, current menu data.

## Topics the bot will NOT guess about

The bot is explicitly programmed to **never fabricate** answers on these
topics, and instead directs the customer to call the restaurant:

- **Hours of operation** — can change seasonally/holidays; only the restaurant knows today's hours.
- **Allergens & gluten-free preparation** — a food-safety issue; wrong guesses could cause real harm.
- **Delivery areas / zones** — varies by platform and changes over time.
- **Prices** — menu pricing changes and varies by channel (dine-in vs. delivery apps).
- **Refunds / order issues** — requires human judgment and account/order access the bot doesn't have.
- **Ingredient substitutions** — depends on daily kitchen stock and chef discretion.
- **Current availability** ("is X in stock today?") — real-time information the bot cannot know.

## Verified vs. placeholder data

`RESTAURANT_INFO` in `script.js`:

- **Phone number** — verified: (617) 623-7746.
- **Street address** — still a **placeholder**.
- **Online ordering link/note** — still a **placeholder**.

The remaining placeholders must be replaced with verified, real information
before this demo is ever used as a real customer-facing tool. See
`README.md` for details.

## Extending this demo

To add a new in-scope topic, add an entry to the `KNOWLEDGE_BASE` array in
`script.js` with a `topic` name, an array of `keywords`, and a fixed `response`
string. To mark a topic as something the bot should never guess about, add it
to `OUT_OF_SCOPE` instead.
