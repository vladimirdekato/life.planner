# UI work with Open UI

For any task that changes this planner's interface or interaction:

1. Treat `21ar/open-ui` as a **reference library**, not a runtime dependency. Do not add it to npm, a CDN, or the production bundle.
2. Before designing, read the upstream [AI.md](https://github.com/21ar/open-ui/blob/main/AI.md) and search [guides/index.json](https://github.com/21ar/open-ui/blob/main/guides/index.json). Select at least two relevant references when the interaction is non-trivial.
3. Read the selected `DESIGN.md` files and inspect the linked recording/frames. Record the trigger, persistent visual anchor, intermediate states, settle/cancel behavior, and accessibility alternative.
4. Adapt the behavior to this project's existing single-file HTML, CSS and vanilla JavaScript architecture. Reuse existing CSS custom properties (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--red`, `--olive`) and current components. Do not introduce a framework or animation dependency for a small interaction.
5. Preserve existing layout, tabs, routing, data model, local/cloud persistence and all unrelated behavior. Make the smallest local change that satisfies the task. Do not rewrite `index.html` wholesale.
6. Test narrow and wide layouts, touch, keyboard/focus, cancellation/interrupted gestures, and `prefers-reduced-motion`. Keep a button/keyboard alternative for gestures.
7. In the completion note, list changed files, behavior tested, and Open UI reference codes/links. Distinguish observed reference behavior from implementation decisions.

Project-specific examples and vanilla HTML/CSS/JS patterns: [docs/OPEN-UI.md](docs/OPEN-UI.md).
