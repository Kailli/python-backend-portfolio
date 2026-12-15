# Eaint Thwin Kyaw | Software Engineer Portfolio

A static portfolio focused on Python backend engineering, enterprise applications, API integration, and production deployment.

## Local preview

Run this command from the repository:

```bash
python3 -m http.server 8097 --bind 127.0.0.1
```

Open [http://localhost:8097/](http://localhost:8097/). The site uses relative asset URLs and runs as a GitHub Pages project site under `/se_portfilo/` with no build step.

## Content and links

- `index.html` contains the profile, skills, project case studies, experience, and metadata. Update both the visible profile and the relevant social or structured metadata when changing professional details.
- Update the CV and video destinations on the `cv-link` and `video-link` anchors in `index.html`. The other buttons reuse those URLs. The video preview is derived from the Google Drive file view URL.
- `styles.css` contains the palette, type, and responsive layouts. `script.js` enhances the mobile navigation and opens the video dialog.
- `professional_photo.jpg` is the supplied portrait. `professional_photo-480.jpg` is its smaller responsive variant, and `favicon.svg` supplies the ETK icon.
- `fonts/` contains the local Inter and Instrument Serif font subsets with their SIL Open Font Licenses.

## Checks

The repository has no framework build, linter, or automated test command. Run `node --check script.js` for a JavaScript syntax check and use a browser to check navigation, case studies, and the introduction modal.
