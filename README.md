# Spear Family Meal Schedule

A shared, live meal board. Anyone with the link can add or remove meals, and
changes save for everyone until a meal is deleted.

## Deploy on Netlify

1. Go to https://app.netlify.com and log in.
2. Click **Add new site → Deploy manually**.
3. Drag this entire folder (not zipped) onto the upload area.
   - Netlify needs to see `netlify.toml`, `package.json`, the `public/`
     folder, and the `netlify/functions/` folder at the top level.
4. Wait ~30 seconds for the deploy to finish, then open the site URL Netlify
   gives you.
5. That's your shareable link — send it to anyone you want on the board.

## Add to phone home screen

- **iPhone**: open the link in Safari → Share → "Add to Home Screen"
- **Android**: open the link in Chrome → ⋮ menu → "Add to Home Screen" / "Install app"

## How it works

- `public/index.html` — the app itself (plain HTML + React from a CDN, no
  build step).
- `netlify/functions/meals.js` — a small serverless function that stores the
  meal list in Netlify Blobs (Netlify's built-in key-value storage) and
  returns it on request.
- The app polls the function every 5 seconds, so if your wife adds a meal on
  her phone, it shows up on yours shortly after, without a refresh.

## Notes

- Anyone with the link can view **and edit** the board — there's no login.
- If two people save at the exact same moment, the later save wins.
- Data lives in Netlify Blobs tied to this site — if you delete the Netlify
  site, the data goes with it.
