# 🎂 Birthday Surprise Website

A passcode-locked, interactive birthday surprise. Built with React, Vite and Framer Motion.

```
lock → "wanna see it?" → yay → Happy Birthday 🎉 → menu (📷 💌 📼) → ending
          ↘ No (runs away!) → "how dare you" ↩
```

## Run it

```bash
npm install      # first time only
npm run dev      # open http://localhost:5173
```

**Shortcut while editing:** add `?screen=NAME` to the address to jump straight to a screen,
e.g. `http://localhost:5173/?screen=letter`. This only works in dev mode, so your friend can't skip the passcode.
Screen names: `lock` `ask` `refused` `yay` `reveal` `menu` `gallery` `letter` `music` `end`

## Personalise it: everything is in `src/content.js`

| What | Where |
|---|---|
| Names / nicknames | `names: [...]` (first is the main name, the rest rotate) |
| Passcode(s) | `passcodes: [...]` (any of them unlocks) |
| Hints and wrong-code messages | `lock.hints`, `lock.wrongMessages`, `lock.hintsAfter` |
| Photos and videos | put files in `public/photos/`, list them in `gallery.photos` |
| Cover photo on the birthday screen | `reveal.photo` |
| The letter | `letter.paragraphs` (one string per paragraph) |
| Song | put an mp3 in `public/music/`, set `music.src`, `title`, `artist` |
| When music starts | `music.startOn`: `"unlock"` or `"reveal"` |
| Your own dog/pet instead of the cartoon | `mascot` (see comments in the file) |
| Colours | `theme` |

Every list can hold as many items as you like. Missing photos or songs show a placeholder telling you
exactly which file to add, so you can see what's left to do.

**Photo tips:** square-ish photos look best. Resize big phone photos to ~1200px wide first
(e.g. squoosh.app) so the site loads quickly on mobile data.

## Publish it (free)

1. `npm run build` creates a `dist/` folder.
2. Go to **app.netlify.com/drop** and drag the `dist` folder onto the page. You'll get a link instantly.
   (Or push to GitHub and import it on vercel.com for a nicer custom name.)
3. Send your friend the link **and** a hint about the passcode 😉

> ⚠️ The passcode stops casual peeking, but it isn't real security: anyone who digs through
> the page's code could find it. Don't put anything truly private in here.

## How the code is organised

```
src/
  content.js        ← all your text, photos, passcode, colours
  App.jsx           ← decides which screen is showing + owns the music
  hooks.js          ← useAudio (music player) and useTypewriter (typing effect)
  styles.css        ← all the styling (colours come from content.js)
  components/       ← reusable bits: Puppy, Button, Screen transition, Media, Decor
  screens/          ← one file per screen
```
