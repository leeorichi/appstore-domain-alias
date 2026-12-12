# Hà Văn Long landing page

Independent lightweight landing page for https://havanlong.cv with Lane Shift, a local HTML5 canvas game, and prominent links to https://leeorichi.cv. This repository is intentionally public. It no longer mirrors the AppStore.

The static `site/` folder is committed locally; GitHub Pages only deploys it. Keep `site/CNAME` set to `havanlong.cv`. No external scripts, fonts, analytics or release APKs are included. The game saves only the best score and color preference in local browser storage, pauses when hidden, and stops animation outside an active round.

Run `node --test tests/engine.test.mjs`. Serve `site/` with a static HTTP server for browser tests. The AppStore's mirror helper now guards this domain so future AppStore releases preserve this landing page.
