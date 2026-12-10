# CS 333 Final Project: CI/CD for the LiDAR Foot-Traffic Map

**Student:** Andre Jimenez (team "Git Happens")
**Project:** LiDAR foot-traffic monitoring map for the UNR campus
**Central repository:** https://github.com/Nate2005/LiDAR-Foot-Traffic-Tracking
**Pipeline definition:** `.github/workflows/ci-cd.yml` (branch `website`)

## Stack under test
ESP32 + TF-Luna LiDAR sensor, Raspberry Pi FastAPI backend (SQLite), Vue 3 + MapLibre frontend.

## Rubric mapping

| Requirement | Evidence |
|---|---|
| Unit test coverage of 75% or more | Backend: 122 pytest tests, 99% coverage (run #12 on `website`, Backend job, "Run tests with coverage report" step). Frontend: 161 Vitest tests (same run, job summary). |
| 5 or more integration tests | 12 frontend integration tests (Vitest + Vue Test Utils) in the frontend test suite, run on every push. |
| Central repository | https://github.com/Nate2005/LiDAR-Foot-Traffic-Tracking |
| Automated testing on commit or merge, outside the dev environment, failing test ends the workflow | The workflow runs on GitHub-hosted Ubuntu runners for every push and pull request. Deploy `needs` both test jobs, so a failure skips it. Demo run with a deliberately failing test: Frontend red, Deploy skipped: https://github.com/Nate2005/LiDAR-Foot-Traffic-Tracking/actions/runs/48469586226 |
| One-click deployment | The Deploy job publishes the built site (`frontend-dist` artifact) with `rsync` to the target machine and finishes with a smoke test. It runs on a self-hosted runner, either automatically on a push to `website` or manually with Run workflow. Successful demo run (CI/CD #1, Backend, Frontend, Deploy all green): see the Actions tab of https://github.com/Andre-S-Jimenez/LiDAR-Foot-Traffic-Tracking/actions |
| Source control triggered by pushing | Run #12 on `website` was triggered by the push from merging PR #21: https://github.com/Nate2005/LiDAR-Foot-Traffic-Tracking/pull/21 |

## Pipeline overview
1. **Backend job:** installs dependencies, runs `pytest` with coverage, uploads results.
2. **Frontend job:** `npm ci`, Vitest with coverage, type-check, production build, uploads the `frontend-dist` artifact.
3. **Deploy job:** runs only after both jobs pass, only on `website` or a manual run. It downloads the artifact, runs `rsync` to the deploy folder, and smoke-tests the result.

The deploy target is configurable through repository variables (`DEPLOY_RUNNER_LABELS`, `DEPLOY_ROOT`, `SMOKE_URL`). The production default is the project's Raspberry Pi.

## Deployment demo
I am not an admin on the team repository, so I could not register a runner there. I forked the repository, registered a self-hosted runner on my Mac, and set the three variables on the fork. The pipeline then deployed to a local folder served at http://localhost:8080. The runner log shows the Deploy job "Succeeded" and the server log shows `GET / 200`.
