# From a brief to a working project

1. Choose one ID from the [index](README.md). Open a learning task and put it in Todo. Move it to In Progress when you start.
2. Branch from main, for example `git switch -c feat/d01-sorting`. Add implementation files in the project's src folder. Use synthetic examples.
3. Replace the planning note in the project README with verified setup and execution steps. Add a reproducible test in tests and record the observed outcome in tests/Acceptance.md. Tick each check only after it passes.
4. Run the commands below. The progress script counts a project only when it has source, a test file and all acceptance boxes checked. Review the generated totals and include README.md in the same change.
5. Link the pull request to the issue with `Closes #N`. Explain one design choice and paste the test result. Move the task to Done after merging and verifying the result.

```sh
python3 scripts/check.py
python3 -m unittest discover -s tests
python3 scripts/progress.py
git diff --stat
```

Use descriptive commits such as `feat: animate insertion sort` or `test: preserve repeated values`. Keep fixes to guides separate when possible. Never commit credentials, real customer data or local virtual environments.

The Pages workflow calculates the same totals on main and builds the directory from the source files. The tracker checks for evidence on disk. Each project still needs its own functional test run.
