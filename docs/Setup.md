# Local setup

[Study guide](Home.md)

Open the root README in a Markdown viewer. No packages or accounts are needed for reading. The optional structure checker uses Python 3.9+ and the standard library.

From the parent of this collection, run the following commands in a POSIX shell to recreate the directory layout and check the documentation.

```sh
cd 100-days-of-building
sh scripts/create-folders.sh
python3 scripts/check.py
```

The shell script only creates directories. The checker validates project IDs, Spanish manuals, example metadata, the index and relative Markdown links. The [D01 visualizer](../labs/algorithm-playground/sorting-visualizer/README.md) runs in a browser. Install Node.js 20 or later to run its tests and the full course suite.

## First publication checklist

- [ ] Review author attribution, licensing and sample data.
- [ ] Run the documentation checker and preview the README links.
- [ ] Decide whether to publish the collection together or extract standalone projects first.
- [ ] Inspect staged files with `git diff --cached --stat` before committing.
- [ ] Publish only the reviewed files and label unfinished projects as planned.
