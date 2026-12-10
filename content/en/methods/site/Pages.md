---
title: Pages
description: Returns a collection of all pages in the given site.
keywords: []
params:
  functions_and_methods:
    returnType: page.Pages
    signatures: [SITE.Pages]
---

The `Pages` method on a `Site` object returns all page [kinds](g) in the given site, in the [default sort order](g). That includes the home page, section pages, taxonomy pages, term pages, and regular pages.

In most cases you should use the [`RegularPages`][] method instead.

```go-html-template
{{ range site.Pages }}
  <h2><a href="{{ .RelPermalink }}">{{ .LinkTitle }}</a></h2>
{{ end }}
```

[`RegularPages`]: /methods/site/regularpages/
