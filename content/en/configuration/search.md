---
title: Configure search
linkTitle: Search
description: Configure the client-side search index that Hugo generates for each site in your project.
---

{{< new-in 0.172.0 />}}

## Usage

The `search` key controls the static client-side search index that Hugo generates for each [site](g) in your project. Hugo publishes each site's index alongside an embedded JavaScript search client, which you access with the [`SearchClient`][] method on a `Site` object. To attach custom per-page metadata (such as thumbnails or computed values) to search results, create a [search metadata build hook][].

Hugo builds the index from page data, such as the title, description, keywords, content, and configured page parameters, not from the published HTML file. Hugo indexes only the pages that it renders in the format specified by the [`outputFormat`](#outputformat) setting, which is `html` by default, but it does not read the rendered files.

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

`excludeSelectors`
: {{< new-in 0.174.0 />}}
: (`[]string`) A slice of [selectors](#selectors) that match the HTML elements to omit from the index. Hugo omits each matching element, including everything within it, from the page content and summary. A value you set for `excludeSelectors` replaces the default value. If you set this to an empty slice, Hugo omits only the [elements that it never indexes](#excluded-pages-and-content).

`facets`
: (`[]string`) A slice of front matter keys whose values you can use to filter search results. Each key is either a [predefined field][] or a [page parameter][].

  {{< new-in 0.173.0 >}}
  Use the `params` prefix to identify a page parameter in the `facets` setting.
  {{< /new-in >}}

  To filter by a page parameter, include the `params` prefix, such as `params.tags`. To filter by a nested page parameter, use dot notation, such as `params.book.genres`.

`fields`
: (`map`) A map of the page data to index, where each key is one of the field names below or a page parameter, and each value is a weight that determines how much a match in that field contributes to the ranking of a search result.

  Use these field names to index the corresponding page data:

  `content`
  : The text of the rendered content, returned by the [`Content`][] method.

  `description`
  : The value returned by the [`Description`][] method.

  `headings`
  : The link titles of the page's ancestor sections and, when you index the `content` field or enable the `fragments` setting, the page's headings. If you do not index this field, Hugo does not index the link titles of the page's ancestor sections. When you also index the `content` field, Hugo indexes the page's headings as part of the `content` field.

  `keywords`
  : The values returned by the [`Keywords`][] method.

  `linktitle`
  : The value returned by the [`LinkTitle`][] method. Hugo indexes this field only when the page's link title differs from its title.

  `summary`
  : The text of the summary, returned by the [`Summary`][] method.

  `title`
  : The value returned by the [`Title`][] method.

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

`fragments`
: (`bool`) Whether to index each section of a page separately, splitting the rendered content at each heading or description term that has an `id` attribute. Hugo adds an `id` attribute to description terms only when you enable the [`parser.autoDefinitionTermID`][] setting. Default is `false`.

  When you enable this setting, Hugo indexes the text of each section heading as the title of the section, using the weight of the `title` field. If you do not index the `title` field, Hugo indexes the text of each section heading with the weight of the `headings` field, or with the weight of the `content` field if you do not index the `headings` field.

`includes`
: (`slice`) A slice of [page matchers](#page-matchers) that select the pages to include in the index. If you omit `includes`, Hugo selects pages of kind `home`, `page`, and `section`.

`outputFormat`
: (`string`) The name of the [output format](g) to index. If Hugo does not render any pages in this output format, it does not generate the index, and does not report an error. Default is `html`.

`path`
: (`string`) The directory, relative to the root of each site, where Hugo publishes the search index and the search client. Default is `_search`.

`positions`
: (`bool`) Whether to store word positions in the index to support phrase search and proximity ranking. Default is `true`.

## Excluded pages and content

The best way to exclude something from the search index depends on what you want to exclude:

- To exclude an entire page from the search index only, use the [`excludes`](#excludes) setting, which accepts a slice of [page matchers](#page-matchers).
- To exclude part of a page, use the [`excludeSelectors`](#excludeselectors) setting, which accepts a slice of [selectors](#selectors). Hugo omits the matching elements from the page content and summary, but not from other data such as the title and description.

The `list` and `render` [build options][] also exclude a page from the search index, but only as a side effect of excluding the page from collections or not rendering it. Do not use them when your only goal is to hide a page from search.

Hugo indexes a page only if it meets all of these conditions:

- The page matches the [`includes`](#includes) setting, or you omit `includes` and the page kind is `home`, `page`, or `section`. By default, Hugo does not index taxonomy and term pages.
- The page does not match the `excludes` setting.
- The `list` build option is `always`, which is the default. Hugo does not index a page when this value is `local` or `never`, even if it publishes the page.
- The `render` build option is `always`, which is the default. Hugo does not index a page when this value is `link` or `never`.
- Hugo renders the page in the output format specified by the [`outputFormat`](#outputformat) setting. For example, Hugo does not index a page if the `outputs` field in its front matter omits that format.

Matching the `includes` setting does not override the other conditions.

Text can be missing from the index even though Hugo indexes the page:

- Hugo does not index text that exists only in a _base_, _page_, or _partial_ template, such as a header, footer, or sidebar. Hugo does index the output of shortcodes and render hooks, because it is part of the page content.
- Hugo does not index text within an element that matches the `excludeSelectors` setting, unless the text also appears in other indexed data.
- Hugo never indexes text within `noscript`, `script`, `style`, `svg`, and `template` elements in the page content and summary, regardless of the `excludeSelectors` setting.
- Hugo does not index the values of HTML attributes in the page content and summary, such as the `alt` attribute of an image.
- Hugo indexes only the data that you configure in the [`fields`](#fields) setting.

Omitting a field from the `fields` setting does not always keep its text out of the index files. For example, Hugo can still use the description, summary, or content to create the [snippet][] for each search result.

## Page matchers

The `includes` and `excludes` settings each accept a slice of page matchers. A page matches the slice if it matches any page matcher in the slice. A page that matches the `includes` slice must also meet the other [conditions for indexing](#excluded-pages-and-content).

{{% include "/_common/page-matcher.md" %}}

## Selectors

Use selectors in the `excludeSelectors` setting to omit parts of a page from the index, such as code blocks or a complex table. The syntax is a subset of the CSS selector syntax:

Selector|Matches
:--|:--
`pre`|Elements with the given name
`.highlight`|Elements with the given class
`#changelog`|The element with the given `id` attribute
`[data-foo]`|Elements with the given attribute
`[data-foo="bar"]`|Elements with the given attribute and value

You can combine these to match elements that meet every condition, such as `div.highlight`. The build fails if you use any other CSS selector syntax, such as `div > pre`, `a:hover`, or a comma-separated list. To match any one of several selectors, add each one to the slice.

With the default configuration, Hugo omits elements that have a `data-hugo-search-exclude` attribute. The attribute has no effect when you add it to a base or page template, because Hugo looks for these elements only in the page content and summary.

To omit a single element, add the attribute to the element in a [shortcode](g) or [render hook](g) template, or use a [Markdown attribute](g) in your content. This example requires that you [enable Markdown attributes for block elements][]:

```md {file="content/example.md"}
Size|Price
:--|:--
Small|10
Large|20
{data-hugo-search-exclude=true}
```

Hugo matches the attribute regardless of its value, so `data-hugo-search-exclude=false` also omits the element.

This configuration omits all code blocks in addition to the elements that have the attribute:

{{< code-toggle file=hugo >}}
[search]
excludeSelectors = ['[data-hugo-search-exclude]', 'pre']
{{< /code-toggle >}}

When you omit a heading, Hugo still indexes the content that follows it. To omit an entire section, wrap it in an element that matches a selector.

> [!NOTE]
> These selectors affect the search index only. The omitted content remains visible on the published page.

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

[`Content`]: /methods/page/content/
[`Description`]: /methods/page/description/
[`Keywords`]: /methods/page/keywords/
[`LinkTitle`]: /methods/page/linktitle/
[`SearchClient`]: /methods/site/searchclient/
[`Summary`]: /methods/page/summary/
[`Title`]: /methods/page/title/
[`cleanDestinationDir`]: /configuration/build/#clean-destination-directory
[`parser.autoDefinitionTermID`]: /configuration/markup/#parserautodefinitiontermid
[build options]: /content-management/build-options/
[enable Markdown attributes for block elements]: /content-management/markdown-attributes/#block-elements
[localized settings]: /configuration/languages/#localized-settings
[page parameter]: /content-management/front-matter/#parameters
[predefined field]: /content-management/front-matter/#fields
[search metadata build hook]: /build-hooks/search-meta/
[snippet]: /methods/site/searchclient/#search
