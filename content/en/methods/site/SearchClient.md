---
title: SearchClient
description: Returns the embedded JavaScript search client resource for the current site, or nil if search is disabled.
keywords: []
params:
  functions_and_methods:
    returnType: resource.Resource
    signatures: [SITE.SearchClient]
---

{{< new-in 0.172.0 />}}

## Usage

The `SearchClient` method on a `Site` object returns the embedded JavaScript search client [resource](g) for the current site, or `nil` if [search][] is disabled.

> [!NOTE]
> Built-in search is experimental. The feature is here to stay, but the configuration settings and JavaScript client API may change before stabilizing.

Each site receives an ES module preconfigured with that site's language stemmer and search index path. Hugo publishes the module lazily when you call its `RelPermalink` or `Permalink` method, and you can transform it with [asset pipeline](g) functions such as `resources.Minify` and `resources.Fingerprint`.

The module exports a `createSearch` function that returns a client object with these methods:

`init`
: Loads `meta.json` for the current site. Calling `search` also initializes the client if needed.

`search`
: Runs a query against the index and returns a promise resolving to an object with `total` and `results` properties. Accepts a query string and an optional options object (`limit`, `offset`, `filters`, and `groupByPage`).

`filters`
: Returns a promise resolving to the available facet values and document counts when `facets` are configured.

## Examples

This example exposes the current site's search client URL on an HTML element so a single shared JavaScript bundle can load the matching language client at runtime:

```go-html-template {file="layouts/_partials/search.html"}
{{ with site.SearchClient }}
  {{ $client := . }}
  {{ if not hugo.IsDevelopment }}
    {{ $client = $client | minify | fingerprint }}
  {{ end }}
  <input type="search" data-search-client="{{ $client.RelPermalink }}" placeholder="Search">
{{ end }}
```

Loading the client on demand with a dynamic `import()` statement:

```js {file="assets/js/main.js"}
const input = document.querySelector('[data-search-client]');
if (input) {
  const { createSearch } = await import(input.dataset.searchClient);
  const client = createSearch();
  const { results } = await client.search('shortcodes', { limit: 10 });
}
```

> [!TIP]
> The search on this documentation site uses Hugo's built-in search. Try it in the header, or see the [Hugo documentation search implementation][] for a working example using Alpine.js.

[Hugo documentation search implementation]: https://github.com/gohugoio/hugoDocs/blob/master/assets/js/alpinejs/data/search.js
[search]: /configuration/search/
