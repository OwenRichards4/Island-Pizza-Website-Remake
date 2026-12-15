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
   - An empty list [] shows a "No lunch/dinner special on ...s" note
     (like Friday dinner or Saturday lunch). */
const DAILY_SPECIALS = {
  monday: {
    lunch: [
      { name: "Small Hoagie with Fries", price: "$10.50" },
    ],
    dinner: [
      { name: "Family Stromboli", price: "$18.00" },
    ],
  },
  tuesday: {
    lunch: [
      { name: "Small Cheesesteak with Fries", price: "$11.50" },
    ],
    dinner: [
      { name: "Large Cheese Pizza", price: "$12.50" },
    ],
  },
  wednesday: {
    lunch: [
      { name: "Pork Sandwich with Fries", price: "$11.00" },
    ],
    dinner: [
      { name: "Large Boardwalk Pizza", price: "$12.50" },
      { name: "All Wings", price: "50% off" },
    ],
  },
  thursday: {
    lunch: [
      { name: "Cheeseburger with Fries", price: "$11.50" },
    ],
    dinner: [
      { name: "2 Large Cheesesteaks or 2 Personal Strombolis with Fries", price: "$22.00" },
    ],
  },
  friday: {
    lunch: [
      { name: "Small Parm Sandwich with Fries", price: "$11.50" },
    ],
    dinner: [],
  },
  saturday: {
    lunch: [],
    dinner: [
      { name: "Large Cheese Pizza & 12 Boneless Wings", price: "$21.00" },
    ],
  },
  sunday: {
    lunch: [],
    dinner: [
      { name: "Sicilian Pizza", price: "$15.50" },
    ],
  },
};

/* ---------- SEASONAL DRINK SPECIALS ----------
   Change "season" and swap the list when the menu changes. */
const DRINK_SPECIALS = {
  season: "Winter",
  drinks: [
    { name: "Sugar Cookie Martini",      ingredients: ["Vanilla vodka", "Baileys", "Amaretto", "Heavy cream", "Sugar rim"] },
    { name: "Eggnog Espresso Martini",   ingredients: ["Holla Vodka", "Kahlúa", "Espresso mix", "Eggnog"] },
    { name: "Salted Caramel Martini",    ingredients: ["Caramel vodka", "Baileys", "Heavy cream", "Caramel drizzle", "Salt rim"] },
    { name: "Cranberry Mule",            ingredients: ["Holla Vodka", "Ginger beer", "Cranberry juice", "Fresh lime juice"] },
    { name: "Cranberry Margarita",       ingredients: ["Hidden Still Tequila", "Triple sec", "Cranberry juice", "Fresh lime juice", "Agave syrup"] },
    { name: "Winter Cosmo",              ingredients: ["Holla Vanilla Vodka", "Cherry vodka", "Lime juice", "Cranberry juice", "Sugar rim"] },
    { name: "Rudolph Punch",             ingredients: ["Holla Vodka", "Fresh orange juice", "Cranberry juice", "Ginger ale"] },
    { name: "The Grinch",                ingredients: ["Melon liqueur", "Triple sec", "Lemonade", "Splash of grenadine"] },
    { name: "Gingerbread Man",           ingredients: ["Fireball", "Baileys", "Butterscotch schnapps", "Heavy cream"] },
    { name: "Blackberry Bourbon Smash",  ingredients: ["David E. Lee Bourbon", "Lime juice", "Blackberry purée", "Club soda"] },
    { name: "Peanut Butter White Russian", ingredients: ["Screwball Peanut Butter Whiskey", "Kahlúa", "Heavy cream"] },
    { name: "Orange Crush",              ingredients: ["Holla Vodka", "Triple sec", "Sprite", "Fresh-squeezed orange juice"] },
  ],
};

/* ---------- HOUSE FAVORITES (year-round drinks) ---------- */
const HOUSE_DRINKS = [
  { name: "Island Relaxer", ingredients: ["Holla Vodka", "Malibu", "Peach schnapps", "Pineapple juice", "Orange juice", "Grenadine"] },
  { name: "Island Jill",    ingredients: ["Rum", "Malibu", "Orange juice", "Pineapple juice", "Sprite", "Grenadine"] },
];
