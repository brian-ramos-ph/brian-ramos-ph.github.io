# Isla Liwanag: how to build an area

Isla Liwanag is a story adventure game for a young learner (around Grade 2), played in a
browser on an **old iPad**. An island has lost its colors and songs. The player and Tala the
tarsier bring them back by helping in six places. Each place is one learning area.

Live path once merged: `/island/`. Open `island/index.html` directly in a browser to test.

## Rules that every area must follow

1. **It is a game, not a quiz.** Every task is something the player does *in the story* to help
   someone or fix something (open a gate, run a store, grow a plant). Chapters continue a plot.
   No bare question lists. No timers, no losing: a wrong try just lets the player try again.
2. **Old-device code only (ES5).** No `let`/`const`, arrow functions, template strings, classes,
   `fetch`, modules, `async`, spread, default parameters, `NodeList.forEach`, `Array.includes`,
   `Object.assign`. CSS: no variables, no grid, no `gap`; prefix flexbox with `-webkit-`.
   No libraries, no build step, no external requests (no fonts, CDNs, analytics).
3. **Stay small.** The device has almost no free storage. Draw with inline SVG, emoji and CSS.
   No photos or video. No sound files unless asked; use `Island.say`.
4. **Privacy.** This repository is public. Never put a real child's name, photo, school, town or
   any personal detail in any file, commit message or comment. The player's chosen name lives
   only in the device's own storage.
5. **Two languages.** Every piece of text is `{ en: '...', fil: '...' }`. Filipino must be simple,
   correct, everyday Filipino. Do not use Hiligaynon.
6. **Short sessions.** A chapter takes about 5 to 10 minutes: roughly 8 to 14 scenes.
7. **Touch only, big targets.** Use `<button>` elements at least 60px tall. No hover, no keyboard
   needed (except typing the hero name), no drag that cannot also be done by tapping.
8. **Only edit your own files.** Each area owns `areas/<its file>.js` and, if needed,
   `areas/<area>/` for extra files and `css/<area>.css` (add your own `<link>`/`<script>` tag
   lines to `index.html`, touching nothing else there). Do **not** change `js/core.js` or
   `css/game.css`. If the engine is missing something, add it inside your own file
   (for example a new `Island.sceneTypes.myType`) and note it in your final report.

## Files

| File | Owner |
|---|---|
| `js/core.js`, `css/game.css`, `index.html`, `check.html` | the base (do not edit) |
| `areas/reading.js` | base: the Library Tree and its first chapter |
| `areas/reading-en.js` | Reading, English track |
| `areas/reading-fil.js` | Reading, Filipino track |
| `areas/math.js` | The Market |
| `areas/science.js` | Garden and Sky |
| `areas/village.js` | The Village (feelings, self-awareness, consent, safety) |
| `areas/studio.js` | The Studio (drawing, music, fashion) |
| `areas/plaza.js` | The Plaza (movement) |

## The engine in one page

An area registers itself. Chapters unlock in order. Finishing a chapter gives 1 to 3 stars
(fewer mistakes, more stars) and the first finished chapter brings the area's color back on the map.

```js
Island.registerArea({
  id: 'math',
  name: { en: 'The Market', fil: 'Ang Palengke' },
  icon: '&#127822;',            // one emoji that exists on old iOS
  color: '#e8853a',
  intro: { en: '...', fil: '...' },   // what Tala says on the area screen
  chapters: [
    { id: 'first-day', title: { en: '...', fil: '...' }, scenes: [ /* scenes */ ] }
  ]
});
```

Chapter ids are saved on the device, so never rename one after it ships.
The two reading tracks use `Island.addTrack('reading', { id, name, chapters })` instead.

### Scene types

```js
// Someone speaks. Tap Next.
{ type: 'story', who: 'Tala', art: Island.art.emoji('&#128218;'), text: { en: '', fil: '' } }

// Pick one. `ok: true` marks right answers. `open: true` accepts every answer (feelings, imagining).
// `hear` is a word to listen to. `passage` is a short text to read first.
{ type: 'choose', prompt: { en: '', fil: '' }, hear: { text: 'thin', lang: 'en' },
  options: [ { label: 'chin', lang: 'en' }, { label: 'thin', lang: 'en', ok: true, reply: { en: '', fil: '' } } ] }

// Build a word from pieces. Include look-alike pieces so guessing does not work.
{ type: 'build', prompt: { en: '', fil: '' },
  target: { text: 'bata', lang: 'fil', say: 'bah-tah', parts: ['ba', 'ta'] },
  tiles: [ { t: 'ba', say: 'bah' }, { t: 'ta', say: 'tah' }, { t: 'bo', say: 'boh' } ] }

// Your own mini-game. Draw into `el`. Call api.done() when finished, api.mistake() on a wrong try.
{ type: 'custom', render: function (el, api) {
    el.innerHTML = '<button class="btn big" data-act="tap">...</button>';
    api.on('tap', function (buttonEl) { api.done(); });
} }
```

Most of an area should be `custom` mini-games that fit its story. Use `story` between them to
move the plot, and `choose` with `open: true` for "imagine what would happen" moments.
Use `{name}` in any text to insert the hero's name.

### Helpers

- `Island.t(obj)` picks the current language. `Island.esc(text)` makes text safe for HTML.
- `Island.say(text, lang, { say, clip })` speaks. `lang` is `'en'` or `'fil'`. Most devices have
  no Filipino voice, so give Filipino words a `say` spelling the English voice can pronounce
  (`'bah-toh'`). `clip` is a path to a sound file that is used first when present.
- `Island.areaData('math')` returns a saved object for your own extra progress. Call
  `Island.save()` after changing it.
- `Island.shuffle(list)`, `Island.heroSvg(Island.state.hero, size)`, `Island.art.tala`.
- Buttons with `data-act="name"` call the handler registered for that name.
- Shared CSS classes: `btn`, `btn big`, `btn go`, `btn opt`, `btn tile`, `bubble`, `line`,
  `stage`, `options`, `feedback`, `row`. Put area-specific styles in `css/<area>.css`.

## Before you report done

1. `node --check` every file you wrote, and search them for `=>`, backticks, `let ` and `const `.
2. Play every chapter start to finish with Playwright (Chromium is installed; do not install
   browsers) at 1024x768 and 768x1024, in English and in Filipino. Confirm there are no console
   errors, and look at screenshots to confirm nothing is cut off or overlapping.
3. Clear the save and confirm a brand-new player can reach and finish your chapters.
4. Commit and push to your own branch only. Do not open a pull request.
