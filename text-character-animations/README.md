# Text Character Animations (from Codrops)

Assets extracted from [codrops/TextCharacterAnimations](https://github.com/codrops/TextCharacterAnimations) (MIT License).

## Included here

- `css/base.css` — base styles, CSS variables, **typography** (Plus Jakarta Sans + Host Grotesk) and **dark background** (`#0b0b0b` + grain overlay + radial gradients)
- `css/variations/cursor-scramble.css` — styles for the Cursor Scramble effect
- `js/variations/cursorScramble.js` — the Cursor Scramble animation class (uses GSAP + SplitText)
- Font license files (OFL)

## Binary files you still need to download

Place them in the same relative structure:

```
text-character-animations/
  fonts/
    PlusJakartaSans-Latin.woff2
    HostGrotesk-Latin.woff2
  img/
    grain.png
```

Direct raw links (right-click → Save As):

- https://raw.githubusercontent.com/codrops/TextCharacterAnimations/main/fonts/PlusJakartaSans-Latin.woff2
- https://raw.githubusercontent.com/codrops/TextCharacterAnimations/main/fonts/HostGrotesk-Latin.woff2
- https://raw.githubusercontent.com/codrops/TextCharacterAnimations/main/img/grain.png

## Other variations

The original repo has **19** character-by-character effects (not 16).
All are under `css/variations/` and `js/variations/`.

If you want more effects copied here, tell me which ones (e.g. proofread, overtype, loupe, telegram, etc.).

## Dependencies

- GSAP 3 (now free including SplitText, Flip, ScrollTrigger, ScrollSmoother)
- Prefer loading from the official CDN or npm instead of the minified copies in the original repo.

Example:

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/SplitText.min.js"></script>
```

## Usage sketch (Cursor Scramble)

```html
<div class="variation__text" data-effect="cursor-scramble">
  <p data-line>First line of text here.</p>
  <p data-line>Second line goes here.</p>
</div>
```

```js
import {CursorScramble} from "./js/variations/cursorScramble.js";

const el = document.querySelector('[data-effect="cursor-scramble"]');
const effect = new CursorScramble(el);
effect.play();
```

Keep the original copyright notice when using substantial portions.
