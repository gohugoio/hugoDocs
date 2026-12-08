---
title: Configure search
linkTitle: Search
description: Configure Hugo's built-in client-side search index.
keywords: []
---

{{< new-in 0.172.0 />}}

Hugo can generate a static, chunked client-side search index for each [site](g) in your project alongside an embedded JavaScript search client.

> [!NOTE]
> Built-in search is experimental. The feature is here to stay, but the configuration settings and JavaScript client API may change before stabilizing.

## Configuration

These are the default search configuration settings:

{{< code-toggle config=search />}}

> [!TIP]
> The search on this documentation site uses Hugo's built-in search. Try it in the header, or see the [Hugo documentation search implementation][] for a working example using Alpine.js.

`chunkSize`
: (`int`) The target raw JSON size in bytes for each inverted-index chunk. When the full index fits within this limit, Hugo inlines it into `meta.json`. Default is `81920`.

`enable`
: (`bool`) Whether to generate the search index and enable the [`SearchClient`][] method on a `Site` object. Default is `false`.

`excludes`
: (`[]map`) A slice of [page matchers](#page-matcher) excluding matching pages from the index. Exclusions take precedence over `includes`.

`facets`
: (`[]string`) A slice of taxonomy or page parameter names to expose as filterable facets in the index.

`fields`
: (`map`) A map of page field names to ranking weights. Supported built-in fields are `title`, `linktitle`, `summary`, `description`, `keywords`, `content`, and `headings`. Other keys match page parameters. Set a field's weight to `0` to omit it.

`fragments`
: (`bool`) Whether to split rendered HTML content into sub-page records on anchored headings (`h1` through `h6` with an `id` attribute) and `dt` elements with an `id` attribute. Default is `false`.

`includes`
: (`[]map`) A slice of [page matchers](#page-matcher) selecting which pages to include. When empty, Hugo indexes pages of kind `page`, `section`, and `home`.

`outputFormat`
: (`string`) The [canonical output format](g) to index. Default is `html`.

`path`
: (`string`) The directory path under each site's root where Hugo publishes the search index files and client module. Default is `_search`.

`positions`
: (`bool`) Whether to store word positions in the index to support phrase search and proximity ranking. Default is `true`.

## Page matcher

Use `includes` and `excludes` to select which pages Hugo indexes.

{{% include "/_common/page-matcher.md" %}}

## Setup

Enable search in your project configuration and select which pages to index. This example enables fragment indexing and restricts the index to regular pages:

{{< code-toggle file=hugo >}}
[search]
  enable = true
  fragments = true
  [[search.includes]]
    kind = 'page'
{{< /code-toggle >}}

Use the [`SearchClient`][] method on a `Site` object to publish the embedded ES module for the current site. In a multilingual project, each site receives its own client module preconfigured with that site's language stemmer and index path. Rather than bundling the search client into your main script or building a separate bundle per language, pass the client URL at runtime via an HTML data attribute and load it with a dynamic `import()` statement:

```go-html-template {file="layouts/_partials/search.html"}
{{ with site.SearchClient }}
  {{ $client := . }}
  {{ if not hugo.IsDevelopment }}
    {{ $client = $client | minify | fingerprint }}
  {{ end }}
  <input type="search" data-search-client="{{ $client.RelPermalink }}" placeholder="Search">
{{ end }}
```

In your shared JavaScript bundle, import the client module on demand when a visitor interacts with the search input:

```js {file="assets/js/main.js"}
const input = document.querySelector('[data-search-client]');
if (input) {
  let clientPromise;
  const getClient = () => {
    if (!clientPromise) {
      clientPromise = import(input.dataset.searchClient).then(async ({ createSearch }) => {
        const client = createSearch();
        await client.init();
        return client;
      });
    }
    return clientPromise;
  };

  input.addEventListener('focus', () => getClient(), { once: true });
  input.addEventListener('input', async () => {
    const client = await getClient();
    const { results } = await client.search(input.value, { limit: 20 });
    // Render results.
  });
}
```

[Hugo documentation search implementation]: https://github.com/gohugoio/hugoDocs/blob/master/assets/js/alpinejs/data/search.js
[`SearchClient`]: /methods/site/searchclient/
