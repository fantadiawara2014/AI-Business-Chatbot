/* =========================================================================
   Alfredo's Virtual Assistant — DEMO ONLY
   ---------------------------------------------------------------------
   Independent, unofficial demonstration. Not affiliated with or approved
   by Alfredo's Italian Kitchen. All answers below are pre-written local
   content — there is no API call and no data leaves the browser.

   RESTAURANT_INFO values are PLACEHOLDERS. Before using this for a real
   restaurant, replace them with verified, up-to-date information.
   ========================================================================= */

const RESTAURANT_INFO = {
  name: "Alfredo's Italian Kitchen",
  city: "Somerville, MA",
  address: "[Placeholder address — replace with the restaurant's real street address in Somerville, MA]",
  phone: "(617) 623-7746",
  phoneHref: "+16176237746",
  orderingNote: "[Placeholder — replace with the real online ordering link, e.g. the restaurant's website or a delivery platform page]",
};

/* -------------------------------------------------------------------------
   Knowledge base: topics the bot IS allowed to answer confidently.
   Each entry has keyword triggers and a fixed response.
   ------------------------------------------------------------------------- */
const KNOWLEDGE_BASE = [
  {
    topic: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    response:
      `Hi there! 👋 I'm the (demo) virtual assistant for ${RESTAURANT_INFO.name} in ${RESTAURANT_INFO.city}. ` +
      `I can help with questions about our location, phone number, online ordering, and our menu — like pizza, subs, salads, appetizers, and pasta. What can I help with?`,
  },
  {
    topic: "location",
    keywords: ["location", "address", "where are you", "where is", "directions", "find you"],
    response:
      `We're located in ${RESTAURANT_INFO.city}. ${RESTAURANT_INFO.address}\n\n` +
      `(This is a demo — please confirm the exact address by calling the restaurant before visiting.)`,
  },
  {
    topic: "phone",
    keywords: ["phone", "number", "call you", "telephone", "contact number"],
    response:
      `You can reach ${RESTAURANT_INFO.name} at ${RESTAURANT_INFO.phone}.`,
  },
  {
    topic: "ordering",
    keywords: ["order online", "online order", "order ahead", "place an order", "delivery app", "doordash", "ubereats", "grubhub", "website order"],
    response:
      `Yes — online ordering is typically available for pickup (and sometimes delivery through third-party apps). ` +
      `${RESTAURANT_INFO.orderingNote}\n\nFor the current ordering link, please check the restaurant's official channels or give them a call.`,
  },
  {
    topic: "pizza",
    keywords: ["pizza", "pizzas", "slice", "cheese pizza", "pepperoni"],
    response:
      `We serve classic Italian-American pizza — think cheese, pepperoni, and specialty pies with a variety of toppings, by the slice or whole pie. ` +
      `Exact varieties and current specials can change, so for today's full pizza menu it's best to confirm with the restaurant directly.`,
  },
  {
    topic: "subs",
    keywords: ["sub", "subs", "sandwich", "sandwiches", "hoagie", "grinder"],
    response:
      `We offer a range of Italian subs and sandwiches — classics like meatball, chicken parm, and Italian cold cuts are typical menu staples. ` +
      `For the full, current sub and sandwich lineup, please check with the restaurant.`,
  },
  {
    topic: "salads",
    keywords: ["salad", "salads", "appetizer", "appetizers", "starter", "starters", "app"],
    response:
      `We have salads (like garden or Caesar-style) and Italian appetizers such as garlic bread, mozzarella sticks, or fried calamari as common options. ` +
      `For the exact current selection, please confirm with the restaurant.`,
  },
  {
    topic: "pasta",
    keywords: ["pasta", "spaghetti", "ziti", "fettuccine", "lasagna", "dinner plate", "dinner plates", "entree", "entrees", "baked ziti", "penne"],
    response:
      `Our dinner menu includes classic Italian pasta plates — think spaghetti, baked ziti, and other traditional entrees, usually served with sides like bread or salad. ` +
      `For the full, current pasta and dinner menu, please confirm directly with the restaurant.`,
  },
  {
    topic: "employee",
    keywords: ["talk to a person", "speak to someone", "human", "employee", "manager", "staff", "real person", "talk to someone"],
    response:
      `Of course! This demo bot can't connect you to a live person, but the fastest way to reach the team at ${RESTAURANT_INFO.name} is by phone: ${RESTAURANT_INFO.phone}.`,
  },
];

/* -------------------------------------------------------------------------
   Explicitly out-of-scope topics: the bot should never guess here.
   It should always defer to calling the restaurant.
   ------------------------------------------------------------------------- */
const OUT_OF_SCOPE = [
  {
    topic: "hours",
    keywords: ["hours", "open", "close", "closing", "opening time", "what time"],
    response:
      `I don't have reliable, up-to-date hours to share in this demo, and I don't want to guess. ` +
      `Please call the restaurant to confirm today's hours.`,
  },
  {
    topic: "allergens",
    keywords: ["allergy", "allergies", "allergen", "gluten", "gluten-free", "celiac", "nut", "peanut", "dairy-free", "vegan", "vegetarian"],
    response:
      `For food safety, I can't guess about allergens, gluten-free prep, or ingredient substitutions — this demo doesn't have verified data on that. ` +
      `Please contact the restaurant directly so they can confirm current ingredients and kitchen practices.`,
  },
  {
    topic: "delivery-area",
    keywords: ["delivery area", "deliver to", "do you deliver", "delivery radius", "delivery zone", "delivery range"],
    response:
      `I'm not able to confirm delivery areas or zones in this demo. Please check directly with the restaurant or the delivery platform you're using.`,
  },
  {
    topic: "prices",
    keywords: ["price", "prices", "cost", "how much", "$", "pricing"],
    response:
      `I don't have current, accurate pricing in this demo, so I won't guess. Please confirm menu prices directly with the restaurant.`,
  },
  {
    topic: "refunds",
    keywords: ["refund", "refunds", "cancel my order", "cancel order", "wrong order", "missing item", "money back"],
    response:
      `I can't process or confirm refunds in this demo. For order issues, please contact the restaurant directly by phone.`,
  },
  {
    topic: "substitutions",
    keywords: ["substitute", "substitution", "swap", "instead of", "replace the", "can i get without"],
    response:
      `I'm not able to confirm ingredient substitutions in this demo — kitchens vary day to day. Please ask the restaurant directly.`,
  },
  {
    topic: "availability",
    keywords: ["available today", "in stock", "sold out", "still available", "out of", "currently have"],
    response:
      `I don't have real-time availability information in this demo. Please call the restaurant to confirm what's available right now.`,
  },
];

const FALLBACK_RESPONSE =
  `I'm not sure about that one — this is just a demo with a limited set of pre-written answers. ` +
  `For anything I can't help with, the best move is to call the restaurant directly.`;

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
    return { response: outOfScopeHit.response, needsCall: true };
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
    return { response: best.response, needsCall: false };
  }

  return { response: FALLBACK_RESPONSE, needsCall: true };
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

  if (options.needsCall) {
    const cta = document.createElement("a");
    cta.href = `tel:${RESTAURANT_INFO.phoneHref}`;
    cta.className = "msg-cta";
    cta.textContent = `📞 Call ${RESTAURANT_INFO.name}`;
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
  const { response, needsCall } = findBestMatch(text);

  // Small delay to feel conversational; purely cosmetic, no network call.
  window.setTimeout(() => {
    hideTypingIndicator();
    appendMessage(response, "bot", { needsCall });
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
    `Welcome to ${RESTAURANT_INFO.name}! I'm a demo virtual assistant — ask me about our location, phone number, online ordering, or menu items like pizza, subs, salads, and pasta.`,
    "bot"
  );
});
