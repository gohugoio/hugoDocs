---
title: Configure search
linkTitle: Search
description: Configure the client-side search index that Hugo generates for each site in your project.
---

{{< new-in 0.172.0 />}}

## Usage

The `search` key controls the static client-side search index that Hugo generates for each [site](g) in your project. Hugo publishes each site's index alongside an embedded JavaScript search client, which you access with the [`SearchClient`][] method on a `Site` object. To attach custom per-page metadata (such as thumbnails or computed values) to search results, create a [search metadata build hook][].

> [!NOTE]
> Built-in search is experimental. The feature is here to stay, but the configuration settings and JavaScript client API may change before stabilizing.

You can define these settings separately for each language, as described in [localized settings][].

## Settings

This is the default configuration:

{{< code-toggle config=search />}}

`chunkSize`
: (`int`) The target size, in bytes, of each chunk of the inverted index. When the entire index fits within this size, Hugo includes it in the `meta.json` file instead of splitting it into chunks. Default is `81920`.

`enable`
: (`bool`) Whether to generate the search index and enable the `SearchClient` method on a `Site` object. Default is `false`.

`excludes`
: (`slice`) A slice of [page matchers](#page-matchers) that select the pages to omit from the index. Exclusions take precedence over `includes`.

`facets`
: (`[]string`) A slice of [predefined front matter fields][] or [custom page parameters][] whose values you can use to filter search results.

  {{< new-in 0.173.0 >}}
  Use the `params` prefix to identify a page parameter in the `facets` setting.
  {{< /new-in >}}

  To filter by a page parameter, include the `params` prefix, such as `params.tags`. To filter by a nested page parameter, use dot notation, such as `params.book.genres`.

`fields`
: (`map`) A map of built-in fields or custom page parameters to index, where each value is a weight that determines how much a match in that field contributes to the ranking of a search result.

  These are the built-in fields:

  - `content`
  - `description`
  - `headings`
  - `keywords`
  - `linktitle`
  - `summary`
  - `title`

  Hugo indexes the `linktitle` field only when the page's link title differs from its title.

  {{< new-in 0.173.0 >}}
  Use the `params` prefix to identify a page parameter in the `fields` setting.
  {{< /new-in >}}

  To index a page parameter, include the `params` prefix, such as `params.tags`. To index a nested page parameter, use dot notation, such as `params.book.genres`.

  In the `fields` map, you can write the name as nested keys, so a `tags` key under a `params` key identifies the same page parameter as `params.tags`.

  Hugo does not index a parameter whose value is a map.

  Each weight is a positive number, and does not need to be an integer. A match in a field with a higher weight raises the ranking of a search result more than a match in a field with a lower weight. Only the ratios between the weights affect the ranking, so multiplying every weight by the same number does not change the ranking. Hugo omits a field with a weight of `0` or less from the index.

  A value you set for `fields` replaces the default value, so include each field that you want to index. If a [module](g) sets `fields` and your project does not, Hugo uses the value from the module. This configuration indexes the `params.tags` page parameter in addition to the default fields:

  {{< code-toggle file=hugo >}}
  [search.fields]
  content = 1
  description = 2
  headings = 3
  keywords = 3
  summary = 2
  title = 5
  [search.fields.params]
  tags = 2
  {{< /code-toggle >}}

  The `headings` field contains the link titles of the page's ancestor sections. When you index the `content` field or enable the `fragments` setting, it also contains the page's headings. If you omit the `headings` field or set its weight to `0`, Hugo does not index the link titles of the page's ancestor sections. When you also index the `content` field, Hugo indexes the page's headings as part of the `content` field.

`fragments`
: (`bool`) Whether to index each section of a page separately, splitting the rendered content at each heading or description term that has an `id` attribute. Hugo adds an `id` attribute to description terms only when you enable the [`parser.autoDefinitionTermID`][] setting. Default is `false`.

  When you enable this setting, Hugo indexes the text of each section heading as the title of the section, using the weight of the `title` field. If you do not index the `title` field, Hugo indexes the text of each section heading with the weight of the `headings` field, or with the weight of the `content` field if you do not index the `headings` field.

`includes`
: (`slice`) A slice of [page matchers](#page-matchers) that select the pages to include in the index. If you omit `includes`, Hugo indexes pages of kind `home`, `page`, and `section`.

`outputFormat`
: (`string`) The name of the [output format](g) to index. If Hugo does not render any pages in this output format, it does not generate the index, and does not report an error. Default is `html`.

`path`
: (`string`) The directory, relative to the root of each site, where Hugo publishes the search index and the search client. Default is `_search`.

`positions`
: (`bool`) Whether to store word positions in the index to support phrase search and proximity ranking. Default is `true`.

## Page matchers

The `includes` and `excludes` settings each accept a slice of page matchers. A page matches the slice if it matches any page matcher in the slice. Hugo indexes a page if it matches the `includes` slice, or you omit `includes`, and it does not match the `excludes` slice.

{{% include "/_common/page-matcher.md" %}}

## Cache headers

When you build your project in any [environment](g) other than `development`, Hugo includes a hash of the file content in the name of each chunk, record bucket, metadata bucket, and facet file in the search index, such as `c_004cd3a6e0.json`. Because the file name changes when the content changes, you can configure your server to cache these files indefinitely. Do not cache the `meta.json` file this way, because it lists the names of the current files.

For example, to set cache headers for these files when you deploy to Netlify:

```toml {file="netlify.toml"}
[[headers]]
for = "/_search/c_*.json"
[headers.values]
Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
for = "/_search/r_*.json"
[headers.values]
Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
for = "/_search/m_*.json"
[headers.values]
Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
for = "/_search/f_*.json"
[headers.values]
Cache-Control = "public, max-age=31536000, immutable"
```

If you change the [`path`](#path) setting, change the paths in these headers to match.

Hugo does not remove index files created by previous builds. To remove these stale files before you deploy, clear the `public` directory before you build, or build with the `--cleanDestinationDir` flag or the [`cleanDestinationDir`][] configuration option enabled.

> [!WARNING]
> In the `development` environment, Hugo uses sequential file names such as `c_0.json`, and the content of each file changes between builds. Do not deploy a project built in the `development` environment with these cache headers. Visitors would continue to use outdated files, and search would return incorrect results.

## Examples

This example enables search, indexes each section of a page separately, and limits the index to pages of kind `page`:

{{< code-toggle file=hugo >}}
[search]
enable = true
fragments = true
[[search.includes]]
kind = 'page'
{{< /code-toggle >}}

[`SearchClient`]: /methods/site/searchclient/
[`cleanDestinationDir`]: /configuration/build/#clean-destination-directory
[`parser.autoDefinitionTermID`]: /configuration/markup/#parserautodefinitiontermid
[custom page parameters]: /content-management/front-matter/#parameters
[localized settings]: /configuration/languages/#localized-settings
[predefined front matter fields]: /content-management/front-matter/#fields
[search metadata build hook]: /build-hooks/search-meta/
