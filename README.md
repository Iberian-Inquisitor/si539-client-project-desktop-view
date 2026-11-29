# SI 539 Client Project: Tablet/Desktop View

A UMSI Engaged Learning resource guide for the SI 539 tablet/desktop deliverable (Deliverable #3). It builds on the mobile-first site from Deliverable #2: the default CSS is the phone layout, and larger screens are styled with `min-width` media queries at 48rem (768px) and 64rem (1024px).

Website: https://iberian-inquisitor.github.io/si539-client-project-desktop-view/

Pages: Home, Preparing, Starting, During, Feedback, and a custom 404 page.

## What changed for tablet and desktop

- **Header**: logo and navigation share one row from 1024px; navigation items are equal width at every size.
- **Home**: Swiss-style layout with poster-size headline and an asymmetric 12-column grid of brand color blocks for the three stages; image, video, and text sit side by side.
- **Preparing, Starting, During**: a sticky stage rail lists all five lifecycle stages and highlights the section being read. Ordered steps form a numbered timeline; unordered topics are plain cards.
- **Feedback**: a new page with an accessible form (error summary, inline errors, character counter, submission without leaving the page). The form sits beside a sticky introduction on desktop.
- **404**: a branded page with a large 404, a home button, links to each stage, and a contact email. Root-relative paths keep it styled at nested missing URLs.
- **Footer**: the copyright year updates automatically with JavaScript.
- **Typography**: Montserrat headings and Atkinson Hyperlegible body text, both from the U-M brand typography recommendations.

## Sources and assistance

- Course starter: https://github.com/UMSIComplexWebDesign/client_project_starter_f26
- Content reuses the student's earlier client-project deliverables.
- CSS reset: HTML5 Doctor Reset Stylesheet v1.6.1, Richard Clark, http://html5doctor.com/html-5-reset-stylesheet/
- Branding and color: https://brand.umich.edu/ and the SI 539 Digital Asset Portal color palette
- Fonts: https://brand.umich.edu/design-resources/typography/, loaded from Google Fonts
- Layout references: GOV.UK step by step (https://www.gov.uk/learn-to-drive-a-car), Swissted (https://www.swissted.com), Pentagram (https://www.pentagram.com)
- Form patterns: GOV.UK Design System error summary and error message components; form handling by Formspree; the form started from the student's SI 539 W11 discussion form
- Images were supplied for this course project and are not offered as reusable assets.
- OpenAI Codex assisted with the mobile deliverable (Grid sizing, rem values, accessibility fixes).
- Claude Code (Anthropic) assisted with this deliverable: requirement specs in `specs/`, HTML/CSS/JavaScript implementation, validation, and testing. The student chose the layout directions, typography, and content decisions and reviewed the work. Source comments in each file identify this assistance and the references used.

## Checks

W3C HTML and CSS validation pass with no errors on all six pages. Layouts were checked at 320px, 768px, 1024px, and 1280px with no horizontal scrolling, and keyboard navigation and visible focus were checked on the stage rail, form, and 404 page. WAVE and Axe results for every page are in the writeup appendix.
