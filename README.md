# Boeing study hangar

An offline web app for studying Boeing airliners: 787-9, 777-300ER, 777-9, 737-800, 737 MAX 8, 747-8, 757-200 and 767-300ER.

- **Aircraft:** scale drawings with selectable parts, specifications, systems, variants and accident case studies
- **3D models:** every aircraft in 3D, with cutaway, pull-apart and moving parts, plus close views of the engine, wing, landing gear, fuselage, flight deck and tail
- **Science:** 12 lessons, 9 with an interactive lab or comparison
- **Compare:** two aircraft overlaid at the same scale
- **Practice:** quizzes and flashcards that come back on a schedule

There is no build step and nothing is loaded from other sites. Progress stays in the browser.

## Open it on this computer

Double-click `index.html`. To test the installable offline version, run `node tools/serve.js` and open http://localhost:8123/study/.

## Publish with GitHub Pages

1. Push these files to a GitHub repository.
2. Open Settings, then Pages. Choose "Deploy from a branch", `main` and `/ (root)`.
3. Visit the address once while online. After that it works offline, and you can install it from the browser menu.

## Change it

Aircraft and glossary: `js/data.js`. Lessons: `js/lessons.js`. Labs: `js/labs.js`. 3D: shapes in `js/models.js`, part explanations in `js/view3d.js`, drawing in `js/gl.js`.
**After any change, raise `VERSION` in `sw.js`**, or returning visitors keep the old copy.
If you add an aircraft fact, also add its wrong answers to `FACT_WRONG` in `js/app.js`.

## iPad

iPadOS blurs whatever scrolls under its status bar. `style.css` (`.ios` and `.app`) keeps scrolling below the header and leaves a plain band at the top of the Home Screen app.

## Accuracy

Main dimensions, weights, fuel, engine data, build totals and certification status were checked against Wikipedia and Boeing figures in December 2026, and are rounded. Smaller details, such as some variant rows, system descriptions and case studies, were written from general knowledge and not checked line by line. They vary by engine and configuration. The drawings are generated from real length, span, wing area and sweep, but their detail is simplified. The 3D models add approximate gear positions and fuselage heights. Inside parts are placed for study, not measured. Fan blade and stage counts for the GE90, GE9X, LEAP and most of the CFM56 were checked. The rest, including the CF6 and RB211, are from general knowledge. Lift-to-drag and fuel-use values in the labs are estimates. With them, the range lab lands within 11% of published range for all eight aircraft.

This is an independent study aid, not affiliated with Boeing. Never use it for flight or maintenance.
