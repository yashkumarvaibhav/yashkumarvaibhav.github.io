# Yash Kumar Vaibhav — portfolio

Live website: https://yashkumarvaibhav.in/

The current implementation is the static `index.html` page and `assets/`, with no browser framework required. It includes nine projects, a reversible project-card deck on roomy desktop screens, individual project/lab views, compact Skills/Experience/Education scenes, eight unique award/certification cards, ten hero milestones and all profile/contact links.

The opening is an original orange galaxy/planets canvas sequence. It plays once per browser session, skips direct section visits and reduced-motion visitors, and has Skip, Pause and Replay controls. The hero canvas shows backend services, distributed data and cooperating AI agents. Motion can be disabled at any time. Small/short windows keep full project entries in ordinary flow.

## Build and preview

`npm run build` uses Node.js 20 or newer. It checks every shipped JavaScript file, checks direct HTML asset paths, and copies the static site to `dist/`. It does not require dependency installation for the build itself.

Preview with `python3 -m http.server 8766 --bind 127.0.0.1 --directory dist` after building. The historical React source and dependencies remain in Git for reference; they are not the current build entry.

## Publishing

The existing GitHub Actions workflow builds pushes to `main` and deploys `dist/` to GitHub Pages. `CNAME` preserves `yashkumarvaibhav.in`. The legacy résumé URL `/resume_yashkumarvaibhav.pdf` is retained alongside `/assets/current-resume.pdf`.

Supplied credentials and the provisional academic transcript are copied unchanged. Recognition uses one Cisco card rather than separate duplicate award and certificate entries. Image/logo attribution is in `ASSET-SOURCES.md`.
