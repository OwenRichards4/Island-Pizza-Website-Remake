# Island Pizza Bar & Grill: Website Remake

A modernized, mobile-friendly rebuild of islandpizzabarandgrill.com. Plain HTML, CSS and JavaScript, with no build step.

## Updating specials and hours

Everything that changes regularly is in **[js/data.js](js/data.js)**:

- `HOURS`: kitchen and bar hours. These also drive the "Open now" badge.
- `DAILY_SPECIALS`: dinner and lunch specials for each day. A day with no specials is hidden.
- `DRINK_SPECIALS`: the seasonal cocktail list. Change `season` and swap the drinks.
- `HOUSE_DRINKS`: year-round house drinks.

## Viewing it

Open `index.html` in a browser, or turn on GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.

## Files

```
index.html        page content
css/styles.css    all styling
js/data.js        hours, specials, drinks (edit this)
js/main.js        page behavior (open/closed status, menus)
images/           optimized photos and logo
```
