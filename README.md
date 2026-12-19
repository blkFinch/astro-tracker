# astro-tracker
small app for checking astrological information

A single static page showing the current moon phase, moon age, the zodiac sign the
moon is in (tropical), and the next full and new moon. Styled after
[blkfinch.github.io](https://blkfinch.github.io).

No build step: open `index.html` in a browser, or serve the folder with any static
host (e.g. GitHub Pages). Astronomical calculations use the vendored
[Astronomy Engine](https://github.com/cosinekitty/astronomy) (`vendor/`, MIT).
