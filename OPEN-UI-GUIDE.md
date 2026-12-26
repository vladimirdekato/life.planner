# Open UI — design reference workflow for Life Planner

This project uses [21ar/open-ui](https://github.com/21ar/open-ui) as a **design and interaction reference**, not as a runtime dependency.

## Important: what Open UI is (and is not)

Open UI is a curated archive of real interface recordings, interaction guides, storyboards and examples. It is not a React/Vue component package, CSS framework, npm dependency or drop-in UI kit. There is no package to install into this single-file HTML app. Do not add a CDN script or bundle the archive into the deployed planner: that would add weight without providing runtime components.

Use it by finding a close interaction, reading its `DESIGN.md`, studying the recording, and translating the behavior into the planner's existing HTML/CSS/JavaScript and design tokens.

Primary sources:
- Repository: https://github.com/21ar/open-ui
- Agent workflow: https://github.com/21ar/open-ui/blob/main/AI.md
- Guide index: https://github.com/21ar/open-ui/blob/main/guides/index.json
- Gallery: https://openui.lol/

## How to choose a reference

1. Describe the user action and the desired result (for example: tap a date, open details).
2. Search the app or interaction tags in Open UI.
3. Read the selected app guide and at least one entry guide.
4. Identify: trigger, persistent visual anchor, intermediate state, final state, cancellation and focus behavior.
5. Rebuild the behavior using existing planner tokens (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--red`) and existing helpers (`el()`, `btn()`, `save()`, `render()`).
6. Test desktop and mobile, keyboard operation, reduced motion, long labels and repeated/rapid activation.

## Concrete examples for Life Planner

### 1. Calendar date → publication details

Reference:
- [Apple Calendar app guide](https://github.com/21ar/open-ui/blob/main/guides/apps/calendar-adab5090/DESIGN.md)
- [Apple Calendar Buttons Morph Interaction — 1637014975](https://github.com/21ar/open-ui/blob/main/guides/references/1637014975/DESIGN.md)

Observed pattern: selecting an event transitions to a focused detail view. Utility navigation fades/defocuses while the back control and details appear; the selected event remains the visual anchor.

Adaptation:
- Keep the selected day cell or publication card visually identifiable.
- Open publication details in a focused panel/sheet rather than replacing the entire calendar abruptly.
- Fade secondary controls; bring details in with a short translate/fade.
- On close, restore the calendar and keyboard focus to the originating date/event.
- Under `prefers-reduced-motion: reduce`, remove travel and use an immediate state change.

### 2. Add button → quick action choices

Reference:
- [Amie app guide](https://github.com/21ar/open-ui/blob/main/guides/apps/amie-d9d84d01/DESIGN.md)
- [Amie Actions — 1999661265](https://github.com/21ar/open-ui/blob/main/guides/references/1999661265/DESIGN.md)

Observed pattern: one pill-shaped add control expands into several actions; the background dims; tapping again reverses the transition.

Adaptation:
- In the planner, a single “＋” can reveal “Задача”, “Публикация”, “Идея”.
- Keep the action group anchored to the add button.
- Use a subtle scale/fade and a light backdrop; close on Escape, backdrop tap or action selection.
- Keep ordinary buttons as an accessible alternative to any gesture.

### 3. Project/idea list → contextual menu

Reference:
- [Amie List Accordion and Menu Sheet — 1317709420](https://github.com/21ar/open-ui/blob/main/guides/references/1317709420/DESIGN.md)

Observed pattern: a list header expands to reveal nested items; a separate options control opens a bottom sheet with a dimmed background.

Adaptation:
- A project card can expand to show its ideas without navigating away.
- A separate “…” action opens project options in a bottom sheet on mobile and a compact popover on desktop.
- Keep the selected project title visible as the anchor.
- Return focus to the options button when the sheet closes.

## Small implementation recipes

These are adaptation examples, not copied source from Open UI.

### A. Respect reduced motion

```css
.ui-transition {
  transition: opacity 180ms ease, transform 220ms cubic-bezier(.2,.8,.2,1);
}
@media (prefers-reduced-motion: reduce) {
  .ui-transition { transition: none !important; }
}
```

### B. Expand a quick-action group

```css
.quick-actions {
  display: flex;
  gap: 8px;
  transform-origin: right center;
  transition: opacity 160ms ease, transform 220ms cubic-bezier(.2,.8,.2,1);
}
.quick-actions[hidden] {
  display: flex;
  opacity: 0;
  transform: translateY(6px) scale(.96);
  pointer-events: none;
}
```

Use a real button to toggle the group and update `aria-expanded`; do not rely on hover alone.

### C. Animate a detail panel while preserving its source

```css
.detail-panel {
  animation: detail-in 200ms ease both;
}
@keyframes detail-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .detail-panel { animation: none; }
}
```

## Prompt for OpenCode

Use this prompt when asking an agent to apply an Open UI reference:

> Use 21ar/open-ui as a reference archive, not as a dependency. Read its AI.md and guides/index.json. Find two relevant interaction examples for the requested change. Read their DESIGN.md files and inspect the recordings. Explain the trigger, persistent anchor, transition and cancellation behavior. Adapt the pattern to the existing Life Planner HTML/CSS/JavaScript and current design tokens. Do not introduce a framework or rewrite unrelated sections. Preserve all existing data and behavior. Add keyboard support and reduced-motion behavior. Test desktop and mobile, then report the exact files and interactions changed.

## Licensing and reuse

The repository is a reference archive and its root README does not define a package API or installation process. Before copying any media, code, screenshots or branded assets, check the current repository license and the rights for the individual source material. Prefer implementing the general interaction principle with original planner styles and assets.
