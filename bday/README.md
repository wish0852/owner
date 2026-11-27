# Happy Birthday, Sumaiya ❤️

A premium, romantic, single-page birthday experience for **Sumaiya Shabir**, made with love by **Musaib Shakeel**.

## Open it

Double-click `index.html`, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Everything editable in one place

Open **`script.js`** — the `CONFIG` object at the very top holds:

- names and the birthday date
- the subtitle, surprise text, cake messages, finale message and final surprise
- the full letter (salutation, paragraphs, signature)
- all gallery image paths, captions and alt text
- the hidden-heart message
- the music file and volume

Nothing else needs to change when you personalise the words or photos.

## Replace the photos

1. Drop your own JPGs into `assets/images/`.
2. In `CONFIG.gallery`, change each `src` to your new filename.
3. Update `caption` and `alt` to whatever you like.

The 12 included images are aesthetic, royalty-free placeholders from Pexels. They are **not** presented as personal photographs — swap them for your own whenever you're ready.

## Music

`assets/music/a-little-dream.wav` is a soft, original ambient piano-style loop created for this gift. It only plays after you press the **Sound** button. Change `CONFIG.music.src` to use your own track instead.

## Accessibility & performance

- Keyboard-friendly navigation, lightbox (arrow keys / Esc) and focus handling
- `prefers-reduced-motion` support
- Lazy-loaded, locally stored, optimised images
- Locally hosted fonts (Playfair Display, Cormorant Garamond, Great Vibes, DM Sans)
- No external CDNs or runtime dependencies
