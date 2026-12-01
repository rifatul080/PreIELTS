# PreIELTS

A free, static IELTS preparation website. No login or account is required.

## Structure
- `index.html`: home page with the four sections and how the overall band is calculated
- `listening/`: score-to-band table, test format, question types, basics
- `reading/`: Academic and General Training score tables, format, question types, True/False/Not Given, basics
- `writing/`: band criteria (band picker), Task 1 and Task 2 basics, common mistakes
  - `writing/topic-map.html`: Writing Task 2 essay topic map
- `speaking/`: band criteria (band picker), test format, basics
  - `speaking/topic-map.html`: Speaking topic map
- `assets/site.css`, `assets/site.js`: shared styles and the band picker

Everything is plain HTML, CSS and JavaScript with no build step, so it can be hosted on GitHub Pages or any static host.
