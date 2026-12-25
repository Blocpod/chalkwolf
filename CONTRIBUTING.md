# Contributing to ChalkWolf

You can help with lesson corrections, original practice problems, accessibility, illustrations or code. To report a lesson issue, include the field, subject, lesson and what you expected. Omit private learner information.

1. Fork the repository and create a branch from `main`.
2. Use Node 24. Run `npm run build` and open `index.html`.
3. Edit the sources in `src/`. For curriculum changes, see the [developer notes](README.md#develop) and update the [catalog](CURRICULUM.md) where needed.
4. Run `npm run build` and `npm test`. Try the affected lesson or activity in a browser. Check feedback for both correct and incorrect answers.
5. Open a pull request explaining the learner benefit and your checks. Include screenshots for visual changes and sources for subject corrections.

Use examples you have permission to share. Keep assessment prompts answerable from the lesson. Include units for calculations, and check that alternative answers are unambiguous. Keep electrical and robotics exercises on paper or in simulation.

Keep credentials, profile databases and learner backups out of commits. The build regenerates `index.html` and `src/packs.json` automatically.
