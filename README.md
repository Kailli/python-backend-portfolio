# Eaint Thwin Kyaw | Python Backend Developer Portfolio

Static portfolio presenting Python backend and enterprise software experience, professional case studies, and independent engineering demo projects.

## Personal demo projects

Each card includes its tech stack, a dashboard illustration or app screenshot, and a link to the full-size architecture diagram.

- [LedgerSync](https://github.com/Kailli/ledgersync) validates synthetic statements, suggests ledger matches and records review decisions.
- [CloudSentinel](https://github.com/Kailli/cloudSentinel) schedules HTTP checks, tracks incidents and retries failed notifications.
- [Deliver Order Robot System](https://github.com/Kailli/deliver_order_robot_system) demonstrates authentication, kitchen access and menu suggestions. The cart is held in memory. Order persistence and robot delivery are planned.

The diagrams show the current restaurant architecture, CloudSentinel system architecture and LedgerSync reconciliation flow.

## Local preview

Run this command from the repository:

```bash
python3 -m http.server 8097 --bind 127.0.0.1
```

Open [http://localhost:8097/](http://localhost:8097/). The site is static and has no build step.

## Files

- `index.html` contains profile content, project cards, experience, and SEO metadata.
- `styles.css` contains the visual theme and responsive layouts.
- `script.js` enhances mobile navigation and contact links.
- `professional_photo.jpg` and `professional_photo-480.jpg` are the profile portrait variants; `favicon.svg` supplies the icon.
- The three `*-diagram.png` files contain the project diagrams. The linked CV is `EaintThwinKyaw_PythonDeveloperCV.pdf`.
- `fonts/` contains local Inter and Instrument Serif font files with their SIL Open Font Licenses.

## Checks

There is no framework build or automated test command. Run `node --check script.js` for a JavaScript syntax check, then use a browser to review navigation, project links and diagrams, case studies, and the CV.
