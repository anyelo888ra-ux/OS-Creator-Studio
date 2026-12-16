# Copilot Task — OS Creator Studio Phase 1 Audit and Polish

Read `.github/copilot-instructions.md`, `AI_TEAM.md`, `AGENTS.md` and `README.md` first.

You are working in `anyelo888ra-ux/OS-Creator-Studio` on `main`. The owner requires direct commits to `main`; do not create branches or pull requests.

## Goal
Audit and polish the existing Phase 1 experience without redesigning it from scratch or removing any working feature.

## Inspect first
- `src/App.tsx`
- `src/styles.css`
- `package.json`
- all files under `.github/workflows/`
- current GitHub Actions results

## Required checks
1. Confirm first-run onboarding saves company name and default OS base.
2. Confirm returning visits skip onboarding and restore workspace data.
3. Confirm the project creation dialog uses the saved default OS base when generating a project name or template.
4. Confirm tutorial steps, skip, finish and navigation all work.
5. Confirm every office-map hotspot has a real destination/action.
6. Confirm the map remains usable on mobile and with reduced motion.
7. Confirm malformed localStorage data does not crash the app.
8. Confirm GitHub Pages uses the repository base path.
9. Run `npm run build` and fix errors caused by your changes.
10. Review Actions workflows for missing files, permissions, lockfile assumptions and duplicate work.

## Implementation guidance
- Keep the current visual identity: dark navy, turquoise accents, clean studio layout.
- Improve existing code incrementally; avoid a full rewrite.
- Use strict TypeScript and existing `lucide-react` icons.
- Keep all data local and disclose that it is not cloud-synced.
- Do not claim to emulate real operating systems.
- Do not add a backend, authentication, analytics or heavy 3D library.
- Make controls accessible and keyboard-operable.
- Do not fabricate tests or deployment status.

## Completion report
Summarize the audit findings, exact files changed, build/test results, remaining limitations and commit SHA. If you cannot run a test, say so explicitly.