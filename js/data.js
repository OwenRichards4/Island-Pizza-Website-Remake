/* ==========================================================================
   ISLAND PIZZA — EVERYTHING YOU'LL NEED TO EDIT LIVES IN THIS FILE
   --------------------------------------------------------------------------
   - Hours, daily food specials and drink specials are all below.
   - Keep the punctuation as-is: text goes inside "quotes", items are
     separated by commas, and lists live inside [ square brackets ].
   - To remove a special, delete its whole { ... } line.
   - A day with an empty list [] is simply hidden on the site.
   ========================================================================== */

/* ---------- HOURS ----------
   24-hour times ("21:30" = 9:30 PM). A closing time after midnight is
   written past 24:00, so 1:30 AM is "25:30". */
const HOURS = {
  sunday:    { open: "10:30", kitchen: "21:30", bar: "23:30" },
  monday:    { open: "10:30", kitchen: "21:30", bar: "23:30" },
  tuesday:   { open: "10:30", kitchen: "21:30", bar: "23:30" },
  wednesday: { open: "10:30", kitchen: "21:30", bar: "23:30" },
  thursday:  { open: "10:30", kitchen: "22:00", bar: "23:30" },
  friday:    { open: "10:30", kitchen: "22:30", bar: "25:30" },
  saturday:  { open: "10:30", kitchen: "22:30", bar: "25:30" },
};

/* ---------- LUNCH / DINNER TIMES ----------
   Lunch specials run from lunchStarts to lunchEnds; dinner runs from
   lunchEnds until the kitchen closes. */
const MEAL_TIMES = { lunchStarts: "10:30", lunchEnds: "15:00" };

/* ---------- DAILY FOOD SPECIALS ----------
   Each day has a lunch list and a dinner list.
   - Lunch only shows on days that have a lunch special.
   - Dinner always shows; an empty dinner list shows a friendly
     "no dinner special" note (like Fridays). */
const DAILY_SPECIALS = {
  monday: {
    lunch: [
      { name: "???", price: "???" },
    ],
    dinner: [
      { name: "Family Stromboli", price: "$18.00" },
    ],
  },
  tuesday: {
    lunch: [
      { name: "Cheesesteak & Fries", price: "$11.50" },
    ],
    dinner: [
      { name: "Large Cheese Pizza", price: "$12.50" },
    ],
  },
  wednesday: {
    lunch: [
      { name: "Hoagie & Fries", price: "$12.50" },
    ],
    dinner: [
      { name: "Half-Price Wings", price: "50% off" },
      { name: "Large Boardwalk Pizza", price: "$15.00" },
    ],
  },
  thursday: {
    lunch: [
      { name: "Cheeseburger & Fries", price: "$11.50" },
    ],
    dinner: [
      { name: "2 Calzones or Strombolis", price: "$19.00" },
      { name: "2 Large Cheesesteaks & Fries", price: "$24.00" },
    ],
  },
  friday: {
    lunch: [
      { name: "Cuban & Fries", price: "$10.50" },
    ],
    dinner: [],
  },
  saturday: {
    lunch: [
      { name: "???", price: "???" },
    ],
    dinner: [
      { name: "Cheesesteak & Large Pizza", price: "$22.00" },
    ],
  },
  sunday: {
    lunch: [
      { name: "???", price: "???" },
    ],
    dinner: [
      { name: "Sicilian Pizza", price: "$15.50" },
    ],
  },
};

/* ---------- SEASONAL DRINK SPECIALS ----------
   Change "season" and swap the list when the menu changes. */
const DRINK_SPECIALS = {
  season: "Fall",
  drinks: [
    { name: "Apple Crush",             ingredients: ["Cinnamon-sugar rim", "Vodka", "Apple cider", "Ginger ale"] },
    { name: "Fall Margarita",          ingredients: ["Cinnamon-sugar rim", "Tequila", "Triple sec", "Agave", "Apple cider", "Ginger ale"] },
    { name: "Maple Old Fashioned",     ingredients: ["Maple Knob Creek", "Bitters", "Simple syrup", "Orange slice", "Cherries"] },
    { name: "Pumpkin White Russian",   ingredients: ["Caramel vodka", "Heavy whipping cream", "Pumpkin flavoring"] },
    { name: "Caramel Mule",            ingredients: ["Caramel vodka", "Ginger beer", "Apple cider", "Lime & lemon wedges", "Cinnamon stick"] },
    { name: "Caramel Apple Creamsicle", ingredients: ["Caramel vodka", "Apple cider", "Heavy whipping cream"] },
  ],
};

/* ---------- HOUSE FAVORITES (year-round drinks) ---------- */
const HOUSE_DRINKS = [
  { name: "Island Relaxer", ingredients: ["Rum", "Malibu", "Orange juice", "Pineapple juice", "Grenadine"] },
  { name: "Island Jill",    ingredients: ["Rum", "Pineapple juice", "Orange juice", "Sprite", "Grenadine"] },
];
