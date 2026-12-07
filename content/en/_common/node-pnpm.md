---
_comment: Do not remove front matter.
---

If you use pnpm instead of npm, set [`nodeLinker`][] to `hoisted` in the `pnpm-workspace.yaml` file in the root of your project. Otherwise, the function fails.

```yaml {file="pnpm-workspace.yaml"}
nodeLinker: hoisted
```

[`nodeLinker`]: https://pnpm.io/settings/node-modules#nodelinker
