# Eaint Thwin Kyaw | Python Backend Developer Portfolio

Static portfolio presenting Python backend and enterprise software experience, professional case studies, and independent engineering demo projects.

## Personal demo projects

Each project card includes its flow diagram and a link to its source repository:

- **Deliver Order Robot System** — restaurant ordering and simulated robotic delivery demo. [GitHub repository](https://github.com/Kailli/deliver_order_robot_system)
- **CloudSentinel** — cloud monitoring and incident visibility demo. [GitHub repository](https://github.com/Kailli/cloudSentinel)
- **LedgerSync** — financial data import and reconciliation workflow demo. [GitHub repository](https://github.com/Kailli/ledgersync)

The diagrams are conceptual project flow illustrations. They do not by themselves indicate that every component is implemented or deployed.

## Local preview

Run this command from the repository:

```bash
python3 -m http.server 8097 --bind 127.0.0.1
```

Open [http://localhost:8097/](http://localhost:8097/). The site is static and has no build step.

## Files

- `index.html` contains profile content, project cards, experience, and SEO metadata.
- `styles.css` contains the visual theme and responsive layouts.
- `script.js` enhances mobile navigation and the introduction video dialog.
- `professional_photo.jpg` and `professional_photo-480.jpg` are the profile portrait variants; `favicon.svg` supplies the icon.
- `deliver-order-diagram.png`, `cloudSentinel-diagram.png`, and `LedgerSync-diagram.png` are the personal demo project flow diagrams.
- `fonts/` contains local Inter and Instrument Serif font files with their SIL Open Font Licenses.

## Checks

There is no framework build or automated test command. Run `node --check script.js` for a JavaScript syntax check, then use a browser to review navigation, project links and diagrams, case studies, and the introduction video.
