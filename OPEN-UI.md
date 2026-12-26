# Open UI — design reference workflow

This project uses [21ar/open-ui](https://github.com/21ar/open-ui) as a **design and interaction reference**, not as a runtime dependency.

## Important: do not install it as an npm package

Open UI is a curated archive of real interface recordings, design guides, indexes and reference snippets. It does not expose a documented JavaScript package/API for this HTML planner. There is no package to add to `package.json`, and copying the full archive into this project would add a large amount of unrelated media.

Use the repository remotely and retrieve only the relevant `AI.md`, index entries, and individual `DESIGN.md` guides when working on a specific interaction.

## Project constraints

- The app is currently a standalone HTML application. The main entry point is `index.html`; styles and application code are kept in that file.
- Prefer small, local changes to the existing component and its CSS. Do not rewrite the page or migrate frameworks as part of a design task.
- Preserve all existing behavior, tabs, data, persistence, synchronization, responsive behavior and keyboard interactions unless the task explicitly asks to change them.
- Reuse the current CSS custom properties and visual system in `index.html` (for example `--bg`, `--card`, `--ink`, `--mut`, `--line`, `--red`, `--olive`). Do not introduce a competing design-token system.
- Keep the established light/dark theme behavior and the existing red accent where applicable.
- Do not copy third-party screenshots, videos, app assets or source code into the product. Study the interaction and implement an original version that fits this project.

## Workflow for every UI change

1. Read [Open UI's agent guide](https://github.com/21ar/open-ui/blob/main/AI.md).
2. Look up relevant examples in [guides/index.json](https://github.com/21ar/open-ui/blob/main/guides/index.json) or [interaction tags](https://github.com/21ar/open-ui/blob/main/browse/tags.md).
3. Select two references: one close to the requested interaction and one that demonstrates a different constraint (for example, mobile layout or dismissal).
4. Read both `DESIGN.md` guides and inspect their linked recordings/frames. Do not infer exact timing or easing from sparse metadata.
5. Write down: trigger, resting state, persistent visual anchor, intermediate state, commit/cancel behavior, and final focus target.
6. Adapt the behavior to existing HTML/CSS/JavaScript and existing tokens. Do not copy an iOS/Swift implementation into this web app.
7. Test desktop and narrow/mobile widths, touch, keyboard-only operation, focus restoration, interrupted/cancelled interaction, and `prefers-reduced-motion`.
8. Run the checks available in the project and report the exact files and behaviors changed.

## References selected for this planner

### 1. Calendar date → selected-day details

- [Apple Calendar Buttons Morph Interaction — reference 1637014975](https://github.com/21ar/open-ui/blob/main/guides/references/1637014975/DESIGN.md)
- [Calendar app guide](https://github.com/21ar/open-ui/blob/main/guides/apps/calendar-adab5090/DESIGN.md)

Use this when improving the transition from a calendar date/event to its details. Keep the selected date as the visual anchor; reduce unrelated navigation controls while the detail surface comes into focus. In this planner, retain the current date selection and existing day-detail behavior. Use a subtle fade/slide rather than copying the iOS appearance.

### 2. Add publication → focused sheet/form

- [X Create New Folder Sheet Interaction — reference 1129711171](https://github.com/21ar/open-ui/blob/main/guides/references/1129711171/DESIGN.md)
- [Amie app guide](https://github.com/21ar/open-ui/blob/main/guides/apps/amie-d9d84d01/DESIGN.md)

Use this as a reference for an add-publication form: dim the background, bring the form into focus, keep labels and validation visible when the mobile keyboard opens, preserve entered values, trap focus while modal, and return focus to the opener on close. Adapt the surface to the planner's existing theme and form fields.

### 3. Compact calendar on mobile

- [Amie Drag to Calendar Morph — reference 1847992053](https://github.com/21ar/open-ui/blob/main/guides/references/1847992053/DESIGN.md)
- [Amie Calendar View Picker Sheet — reference 1551272824](https://github.com/21ar/open-ui/blob/main/guides/references/1551272824/DESIGN.md)

Use these references when making the calendar more compact without losing access to it. A larger calendar/settings surface may collapse to a compact control and expand again. Provide a visible button alternative to dragging; preserve the selected date and calendar state. Disable movement for reduced-motion preferences.

## Reusable task prompt

When asked to improve a screen or interaction, use this instruction:

> Read `OPEN-UI.md` and the linked Open UI agent guide. Inspect the current implementation in `index.html` before editing. Find two relevant Open UI references, read their `DESIGN.md` guides and inspect the recordings. Explain which interaction details are useful, then implement only the requested local change using existing project tokens and components. Preserve all unrelated functionality and data behavior. Test desktop, mobile, keyboard, touch and reduced motion. Report files changed and checks performed. Do not add a package dependency unless the task explicitly requires a real runtime library.
