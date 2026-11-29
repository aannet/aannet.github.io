# Changelog

Semver: PATCH = fixes, MINOR = feature or content, MAJOR = 1.0 when the full game ships. The version shown on the title screen comes from `js/version.js`.

## 0.9.0 — 2026-11-29

First numbered version. Summary of what exists:

- 2 stages (Neo-Tokyo street, abandoned Kyū-Shinjuku metro), 4 zones each, bosses ONI and KAGE, arcade run.
- Combat: jab/cross/hook combo, kick, Charged Punch, smash, jump attacks, roll, weapons, throwable trash cans.
- Fixed: **grabs now work in real fights**. Push into any enemy that is not attacking (instant when stunned, a short push when standing). Before, only stunned enemies within 0.78 m could be grabbed, and the jab pushback plus the short stun meant it almost never triggered.
- Fixed: **trash cans are easier to lift**: wider reach, and an enemy only blocks the lift when right in front of you. A glint and a first-time tip show a can is in reach.
- Guard run, CRT/glitch effects, physics debris, swinging lanterns, 11 bug fixes and a perf pass (see `docs/HOWTODEV.md`).
