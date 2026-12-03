# Choir BBQ plan page

A mobile-first, Nepali-only event page for the church choir BBQ at Dolphin Park, Abu Dhabi (moved from Al Wathba Lake).

- `shell.html` is the page template (styles, views, owner-only admin).
- `data_block.js` is the starter plan data. `build` step: replace the `/*DATA*/` marker in `shell.html` with this file to produce `index.html`.
- `index.html` is the built page that gets published.
- `img/` holds the menu photos.

Build:

    python3 -c "s=open('shell.html').read();open('index.html','w').write(s.replace('/*DATA*/',open('data_block.js').read()))"

The photos were supplied by the event organiser. Their licences have not been verified.
