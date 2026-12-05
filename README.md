# Black and Muslim: A Dual Minority

An interactive un-essay on the history of African American Muslims, from enslaved West African Muslims on the Georgia and South Carolina coast to today.

By Maryam Zoweil, for Intro to African American History (UT Austin, Fall 2026).

## How the site is organized

| File | What it does |
|---|---|
| `index.html` | The page layout: thesis, timeline, course connections, sources |
| `data/eras.js` | **All the content.** Each era's text, quote, image, the two identity bars (with the evidence behind each), and its map places and routes |
| `css/style.css` | Colors, fonts and layout |
| `js/main.js` | Builds the cards and moves the map and bars as you scroll |

## The two bars

Each era has two values from 0 (race) to 100 (religion):

- `identity.self`: how the community presented itself
- `identity.outside`: how outsiders treated it

Every value has a `note` and a `cite`. Change a number only if you can point to evidence for the new position.

## Editing on GitHub

1. Open a file (for example `data/eras.js`) and click the pencil icon.
2. Make your change.
3. Click **Commit changes** and write a short note on what you changed.
4. The live site updates within a minute or two.
