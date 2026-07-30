/* =========================================================================
   Alfredo's Virtual Assistant — DEMO ONLY
   ---------------------------------------------------------------------
   Independent, unofficial demonstration. Not affiliated with, endorsed by,
   or operated by Alfredo's Italian Kitchen — this project has not been
   approved or adopted by Alfredo's. All answers below are pre-written local
   content — there is no API call and no data leaves the browser.

   Contact details, hours, and menu categories below have been confirmed
   for this demo. Anything not covered here defers to a phone call rather
   than guessing.
   ========================================================================= */

const RESTAURANT_INFO = {
  name: "Alfredo's Italian Kitchen",
  city: "Somerville, MA",
  address: "284 Broadway, Somerville, MA 02145",
  phone: "(617) 623-7746",
  phoneHref: "+16176237746",
  website: "https://alfredosomerville.com/",
};

const MENU_CATEGORIES = ["Pizza and Salads", "Dinner", "Pasta"];

const HOURS = [
  { day: "Monday", hours: "10:30 AM–10:00 PM" },
  { day: "Tuesday", hours: "10:30 AM–10:00 PM" },
  { day: "Wednesday", hours: "10:30 AM–10:00 PM" },
  { day: "Thursday", hours: "10:30 AM–10:00 PM" },
  { day: "Friday", hours: "10:30 AM–3:00 AM" },
  { day: "Saturday", hours: "10:30 AM–3:30 AM" },
  { day: "Sunday", hours: "10:30 AM–10:00 PM" },
];

function getWeeklyHoursText() {
  return HOURS.map((h) => `${h.day}: ${h.hours}`).join("\n");
}

function getTodayHours() {
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayName = dayNames[new Date().getDay()];
  const todayEntry = HOURS.find((h) => h.day === todayName);
  return todayEntry.hours;
}

/* -------------------------------------------------------------------------
   Confirmed menu items, grouped by category. Used to build the chat
   responses below. Lists are trimmed to a representative sample in
   responses to keep chat bubbles concise — see `sample()`.
   ------------------------------------------------------------------------- */
const MENU_ITEMS = {
  pizza: [
    "Cheese and Tomato Sauce Pizza", "Buffalo Pizza", "BBQ Pizza", "Steak and Cheese Pizza",
    "Hawaiian Pizza", "Veggie Pizza", "Margherita Pizza", "Bianco Pizza", "Four Cheese Pizza",
    "Alfredo Pizza", "Shrimp Scampi Pizza", "Meat Lover's Pizza", "Chicken Fajita Pizza",
    "Mama Maria Pizza", "Caliente Pizza", "Primavera Pizza", "Deluxe Pizza", "Mediterranean Pizza",
  ],
  salads: [
    "Garden Salad", "Caesar Salad", "Greek Salad", "Chef Salad", "Antipasto Salad",
    "Tuna Salad", "Chicken Salad", "Buffalo Chicken Salad", "Caprese Salad",
  ],
  pasta: [
    "Pasta with Marinara Sauce", "Meatball Parmigiana Pasta", "Sausage Parmigiana Pasta",
    "Eggplant Parmigiana Pasta", "Chicken Parmigiana Pasta", "Veal Parmigiana Pasta",
    "Cheese Lasagna", "Toasted Ravioli", "Stuffed Shells", "Manicotti", "Scampi Style Pasta",
    "Alfredo Style Pasta", "Chicken, Ziti and Broccoli", "Chicken Cacciatore", "Chicken Piccata Pasta",
    "Chicken Venetian Pasta", "Chicken Abruzzo Pasta", "Chicken Siciliana Pasta",
    "Chicken Saltimbocca Pasta", "Shrimp Marinara", "Carbonara Style Pasta", "Pasta Primavera", "Baked Ziti",
  ],
  vegetarian: [
    "Veggie Pizza", "Margherita Pizza", "Bianco Pizza", "Four Cheese Pizza", "Mediterranean Pizza",
    "Veggie Calzone", "Eggplant Parmigiana Calzone", "Veggie Deluxe sub or wrap", "Greek Wrap",
    "Vegetarian Wrap", "Garden Salad", "Caesar Salad", "Greek Salad", "Pasta with Marinara Sauce",
    "Cheese Lasagna", "Toasted Ravioli", "Stuffed Shells", "Manicotti", "Alfredo Style Pasta",
    "Pasta Primavera", "Baked Ziti",
  ],
  desserts: ["Chocolate Cake", "Cheesecake", "Tiramisu", "Carrot Cake", "Pistachio Tiramisu"],
  seafood: ["Shrimp Scampi Pizza", "Shrimp Marinara"],
};

function sample(items, count) {
  return items.slice(0, count).join(", ");
}

/* -------------------------------------------------------------------------
   Knowledge base: topics the bot IS allowed to answer confidently.
   Each entry has keyword triggers, a response (string or a function that
   returns a string), and an optional cta ("call" | "order" | null).
   ------------------------------------------------------------------------- */
const KNOWLEDGE_BASE = [
  {
    topic: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    response:
      `Hi there! 👋 I'm the (demo) virtual assistant for ${RESTAURANT_INFO.name} in ${RESTAURANT_INFO.city}. ` +
      `I can help with our location, hours, phone number, online ordering, and menu categories — ${MENU_CATEGORIES.join(", ")}. What can I help with?`,
    cta: null,
  },
  {
    topic: "location",
    keywords: ["location", "address", "where are you", "where is", "directions", "find you", "located"],
    response: `We're located at ${RESTAURANT_INFO.address}.`,
    cta: null,
  },
  {
    topic: "hours",
    keywords: ["hours", "open", "close", "closing", "opening time", "what time"],
    response: (text) => {
      if (text.includes("today")) {
        return `Today's hours are ${getTodayHours()}.`;
      }
      return `Here are our hours:\n${getWeeklyHoursText()}`;
    },
    cta: null,
  },
  {
    topic: "phone",
    keywords: ["phone", "number", "call you", "telephone", "contact number"],
    response: `You can reach ${RESTAURANT_INFO.name} at ${RESTAURANT_INFO.phone}.`,
    cta: "call",
  },
  {
    topic: "ordering",
    keywords: ["order online", "online order", "order ahead", "place an order", "how can i order", "website order"],
    response: `You can order online anytime at ${RESTAURANT_INFO.website}.`,
    cta: "order",
  },
  {
    topic: "menu-categories",
    keywords: ["menu categories", "menu category", "what's on the menu", "whats on the menu", "categories"],
    response:
      `Our menu is organized into three categories: ${MENU_CATEGORIES.join(", ")}. ` +
      `You can view the full menu and order online at ${RESTAURANT_INFO.website}.`,
    cta: "order",
  },
  {
    topic: "vegetarian",
    keywords: ["vegetarian"],
    response:
      `We have several vegetarian options, including ${sample(MENU_ITEMS.vegetarian, 6)}, and more. ` +
      `Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm ingredients, substitutions, cross-contact, and preparation for dietary restrictions.`,
    cta: "call",
  },
  {
    topic: "pizza",
    keywords: ["pizza", "pizzas", "slice"],
    response:
      `Yes! We offer pizzas like ${sample(MENU_ITEMS.pizza, 6)}, and more. Call ${RESTAURANT_INFO.phone} for the full menu.`,
    cta: "order",
  },
  {
    topic: "salads",
    keywords: ["salad", "salads"],
    response:
      `Yes! Our salads include ${sample(MENU_ITEMS.salads, 6)}, and more — many available with grilled chicken or steak tips. ` +
      `Call ${RESTAURANT_INFO.phone} for the full list.`,
    cta: "order",
  },
  {
    topic: "pasta",
    keywords: ["pasta", "pastas"],
    response:
      `Yes! Our pasta dishes include ${sample(MENU_ITEMS.pasta, 7)}, and more. Call ${RESTAURANT_INFO.phone} for the full menu.`,
    cta: "order",
  },
  {
    topic: "dinner",
    keywords: ["dinner"],
    response:
      `Yes, we serve Dinner — it's one of our menu categories. For the full dinner menu, ` +
      `order online at ${RESTAURANT_INFO.website} or call us at ${RESTAURANT_INFO.phone}.`,
    cta: "order",
  },
  {
    topic: "seafood",
    keywords: ["seafood", "shrimp", "fish"],
    response:
      `Yes, we have a few seafood dishes, like ${MENU_ITEMS.seafood.join(" and ")}. ` +
      `Call ${RESTAURANT_INFO.phone} or order online for the full menu.`,
    cta: "order",
  },
  {
    topic: "desserts",
    keywords: ["dessert", "desserts", "sweet", "sweets"],
    response:
      `Yes! We offer desserts like ${MENU_ITEMS.desserts.join(", ")}. Call ${RESTAURANT_INFO.phone} or order online for availability.`,
    cta: "order",
  },
  {
    topic: "catering",
    keywords: ["catering", "cater", "large order", "party order", "event order"],
    response:
      `We offer catering appetizers, salads, hot trays, and pasta. For availability, quantities, pricing, and advance ordering, ` +
      `please call Alfredo's at ${RESTAURANT_INFO.phone}.`,
    cta: "call",
  },
  {
    topic: "employee",
    keywords: ["talk to a person", "speak to someone", "human", "employee", "manager", "staff", "real person", "talk to someone", "speak with"],
    response:
      `Of course! This demo bot can't connect you to a live person, but the fastest way to reach the team at ${RESTAURANT_INFO.name} is by phone: ${RESTAURANT_INFO.phone}.`,
    cta: "call",
  },
];

/* -------------------------------------------------------------------------
   Explicitly out-of-scope topics: the bot should never guess here.
   It should always defer to calling the restaurant.
   ------------------------------------------------------------------------- */
const OUT_OF_SCOPE = [
  {
    topic: "delivery",
    keywords: ["deliver", "doordash", "ubereats", "grubhub"],
    response: `I don't have confirmed delivery information for this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm delivery availability and areas.`,
  },
  {
    topic: "dietary",
    keywords: ["allergy", "allergies", "allergen", "gluten", "gluten-free", "celiac", "nut", "peanut", "dairy-free", "vegan"],
    response: `For food safety, I can't guess about allergens, vegan options, or gluten-free preparation. Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm.`,
  },
  {
    topic: "kids-meal",
    keywords: ["kids meal", "kids menu", "children's menu", "childrens menu", "kid's menu"],
    response: `I don't have confirmed kids menu information for this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to ask about kids meals.`,
  },
  {
    topic: "parking",
    keywords: ["parking", "park"],
    response: `I don't have confirmed parking information for this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to ask about parking.`,
  },
  {
    topic: "payment",
    keywords: ["credit card", "credit cards", "debit", "cash only", "payment", "pay with", "accept cards"],
    response: `I don't have confirmed payment method information for this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm accepted payment methods.`,
  },
  {
    topic: "prices",
    keywords: ["price", "prices", "cost", "how much", "$", "pricing"],
    response: `I don't have current, accurate pricing in this demo, so I won't guess. Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm menu prices.`,
  },
  {
    topic: "refunds",
    keywords: ["refund", "refunds", "cancel my order", "cancel order", "wrong order", "missing item", "money back"],
    response: `I can't process or confirm refunds in this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} directly for order issues.`,
  },
  {
    topic: "substitutions",
    keywords: ["substitute", "substitution", "swap", "instead of", "replace the", "can i get without"],
    response: `I'm not able to confirm ingredient substitutions in this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to ask.`,
  },
  {
    topic: "availability",
    keywords: ["available today", "in stock", "sold out", "still available", "out of", "currently have"],
    response: `I don't have real-time availability information in this demo. Please call Alfredo's at ${RESTAURANT_INFO.phone} to confirm what's available right now.`,
  },
];

const FALLBACK_RESPONSE =
  `I'm not sure about that one — this is just a demo with a limited set of pre-written answers. ` +
  `For anything I can't help with, please call Alfredo's at ${RESTAURANT_INFO.phone}.`;

/* -------------------------------------------------------------------------
   Matching logic: simple keyword scoring across knowledge base entries.
   Out-of-scope topics are checked first so the bot never guesses on them.
   ------------------------------------------------------------------------- */
function findBestMatch(userText) {
  const text = userText.toLowerCase();

  const outOfScopeHit = OUT_OF_SCOPE.find((entry) =>
    entry.keywords.some((kw) => text.includes(kw))
  );
  if (outOfScopeHit) {
    return { response: outOfScopeHit.response, cta: "call" };
  }

  let best = null;
  let bestScore = 0;
  for (const entry of KNOWLEDGE_BASE) {
    const score = entry.keywords.reduce(
      (sum, kw) => sum + (text.includes(kw) ? 1 : 0),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best) {
    const response = typeof best.response === "function" ? best.response(text) : best.response;
    return { response, cta: best.cta || null };
  }

  return { response: FALLBACK_RESPONSE, cta: "call" };
}

/* -------------------------------------------------------------------------
   UI wiring
   ------------------------------------------------------------------------- */
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const suggestions = document.getElementById("suggestions");

function scrollToBottom() {
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function appendMessage(text, sender, options = {}) {
  const bubble = document.createElement("div");
  bubble.className = `msg ${sender}`;
  bubble.textContent = text;

  if (options.cta === "call") {
    const cta = document.createElement("a");
    cta.href = `tel:${RESTAURANT_INFO.phoneHref}`;
    cta.className = "msg-cta";
    cta.textContent = `📞 Call ${RESTAURANT_INFO.name}`;
    bubble.appendChild(document.createElement("br"));
    bubble.appendChild(cta);
  } else if (options.cta === "order") {
    const cta = document.createElement("a");
    cta.href = RESTAURANT_INFO.website;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.className = "msg-cta";
    cta.textContent = "🛒 Order Online";
    bubble.appendChild(document.createElement("br"));
    bubble.appendChild(cta);
  }

  chatWindow.appendChild(bubble);
  scrollToBottom();
}

function showTypingIndicator() {
  const typing = document.createElement("div");
  typing.className = "typing";
  typing.id = "typingIndicator";
  typing.innerHTML = "<span></span><span></span><span></span>";
  chatWindow.appendChild(typing);
  scrollToBottom();
}

function hideTypingIndicator() {
  const typing = document.getElementById("typingIndicator");
  if (typing) typing.remove();
}

function handleUserMessage(rawText) {
  const text = rawText.trim();
  if (!text) return;

  appendMessage(text, "user");
  userInput.value = "";

  showTypingIndicator();
  const { response, cta } = findBestMatch(text);

  // Small delay to feel conversational; purely cosmetic, no network call.
  window.setTimeout(() => {
    hideTypingIndicator();
    appendMessage(response, "bot", { cta });
  }, 450);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleUserMessage(userInput.value);
});

suggestions.addEventListener("click", (e) => {
  const btn = e.target.closest(".suggestion-btn");
  if (!btn) return;
  handleUserMessage(btn.dataset.question);
});

// Greet the customer on load.
window.addEventListener("DOMContentLoaded", () => {
  appendMessage(
    `Welcome to ${RESTAURANT_INFO.name}! I'm a demo virtual assistant — ask me about our location, hours, phone number, ` +
      `online ordering, or menu categories like ${MENU_CATEGORIES.join(", ")}.`,
    "bot"
  );
});
