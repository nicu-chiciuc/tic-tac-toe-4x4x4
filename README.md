# Fourfold (retired)

Fourfold was a 4×4×4 tic-tac-toe game. [Score Four](https://insightful-crow-151.eu-west-1.convex.site)
replaces it. The game's code is in this repository's history, before the commit that retired it.

Its old address, https://majestic-cormorant-166.eu-west-1.convex.site, answers every page with a
301 to Score Four. `convex/http.ts` holds the redirect.

`alchemy.run.ts` deploys it to the existing production deployment `majestic-cormorant-166` in
Convex project `2587920`, through the shared Alchemy workflow, on a push to `main`. The project and
its old tables stay; the redirect needs the deployment.
