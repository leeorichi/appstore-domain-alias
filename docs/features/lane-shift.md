<!-- study-mode: true -->

## Game flow

Lane Shift is a60-second, three-lane HTML5 canvas game. Collect dots, avoid blocks, and finish or exhaust three lives. It supports arrow/A-D keys, pointer lane selection, on-screen movement buttons, pause/resume and blur/visibility pause. Keep animation stopped while paused/ready/finished.

## Local state and privacy

Only best score and theme preference are stored in this origin's localStorage. Storage failures must not prevent play. There are no external scripts/fonts, analytics, account flows or APK binaries. Keep the page lightweight (initial implementation about21KB) and links to https://leeorichi.cv clear.

## Validation

Six engine tests cover bounds, pause, scoring, damage grace/loss, completion/long frames and spawn lanes. Browser smoke covers320/375/700/1024/1440 widths, keyboard/pointer, pause/resume/blur, theme and JavaScript errors. Device/browser support still needs honest reporting; do not claim inaccessible browsers were tested.
