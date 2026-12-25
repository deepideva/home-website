# DeepiDeva Kids Quiz — prototype
A standalone, mobile-friendly quiz for Classes 4–8. All five classes use the same ten-question bank in this prototype. Quiz and answer order are shuffled per attempt.

## Try locally
Extract the ZIP and open `index.html` in a modern browser. No server, installation, API key, login, or internet connection is required for the quiz itself. A browser/device speech engine is optional and may require its own connection.

## GitHub Pages deployment (only when approved)
Copy `index.html`, `styles.css`, and `quiz.js` into a new `quiz/` directory inside the existing GitHub Pages publishing source. Keep existing files and the CNAME unchanged. Commit and push through your normal workflow. If your site uses a build step, check that the folder is included. Then check the URL `https://deepideva.in/quiz/`. This prototype has not changed or published anything to your site.

## Customise
- Questions, choices, correct answer index (zero-based), English and Tanglish explanations: `QUESTIONS` at the top of `quiz.js`.
- Colours, mobile layout, and certificate print layout: `styles.css`.
- Page structure and brand: `index.html`.

## Privacy and limitations
Quiz data stays in page memory; refreshing clears it. Use the generated nickname instead of real details. No account, location, email, analytics, external assets, cookies, database, or network requests are built in. Speech is provided by the device/browser (voice behaviour and processing depend on it); default automatic speech is off. Tanglish is Tamil transliterated into English letters and its voice pronunciation may vary. For privacy, use the text-only mode.

The printable certificate is generated locally. You can choose Print or Save as PDF in the browser print dialog. Scores are calculated in the browser, not independently verified; this is a practice challenge, not a secure ranked competition. A real public leaderboard would need a separate privacy and server-side design. No live AI API is integrated.
