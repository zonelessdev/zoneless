---
name: implement-issue
description: Implement one GitHub issue of this repo and open a pull request for it, without merging
argument-hint: [issue-number]
disable-model-invocation: true
---

Implement GitHub issue #$0 in this repo and open a pull request for it.

Read the issue first with `gh issue view $0`. Its "Done when" line is the definition of done. If the issue is labelled `needs-decision`, or asks for a choice that is not yours to make, stop and say so instead of implementing it.

Read `AGENTS.md` before changing anything and follow it. Work on a new branch from `main`, and keep the change to what the issue asks for.

After changing a schema, a shared type or a route, regenerate what depends on it, in this order:

```sh
npx nx run openapi:generate
npx nx run python-sdk:generate
npx nx run node-sdk:generate
npx nx run docs:generate-reference
```

Before opening the pull request, run these and fix what fails:

```sh
npx nx run-many -t test -p openapi docs node-sdk api
npx nx run-many -t lint -p openapi docs node-sdk api
npm run format:check
```

When the change affects how money moves, also run `npx nx e2e api-e2e`. If MongoDB or the Python environment is missing here, say so in the pull request instead of skipping the check silently. CI runs both.

Do not change `package.json` or `package-lock.json`, and do not bump a version, unless the issue asks for it.

Open the pull request against `main` with a Conventional Commits title. Fill in the template, and put `Closes #$0` in the description. Describe the general change only.

Do not merge the pull request and do not turn on auto-merge. Stop once it is open and report what you changed, which checks you ran with their results, and anything you were unsure of.
