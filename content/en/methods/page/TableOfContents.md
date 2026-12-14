---
title: TableOfContents
description: Returns a table of contents for the given page.
keywords: []
params:
  functions_and_methods:
    returnType: template.HTML
    signatures: [PAGE.TableOfContents]
---

## Usage

The `TableOfContents` method on a `Page` object returns a table of contents for the given page. The table of contents is a `nav` element that contains a nested list of links to the [ATX][] and [setext][] headings in the page content. By default, the list is an unordered list of the level 2 and level 3 headings. To change the levels or the list type, change the [table of contents settings][] in your project configuration.

Each link points to the `id` attribute of a heading, as described on the [`Fragments`][] method page. If a heading does not have an `id` attribute, its link points to an empty fragment (`#`). When a heading level is missing above a heading, the list contains an empty list item at the missing level. If the page content does not contain any headings, the method returns an empty `nav` element. If the page content contains headings only outside the configured levels, the method returns an empty `nav` element or a list of empty list items, depending on the heading levels.

The `TableOfContents` method returns the same HTML as the [`Fragments.ToHTML`][] method called with your table of contents settings. To set the levels or the list type in a template, use the `Fragments.ToHTML` method instead.

The `TableOfContents` method describes the page content rendered in the default scope. To render a table of contents of content rendered in a named scope, use the `ToHTML` method on the object returned by the [`Markup.Fragments`][] method.

The table of contents includes headings rendered by a _shortcode_ called with [Markdown notation][], but not headings rendered by a _shortcode_ called with [standard notation][].

## Examples

The examples below use this page content:

```md {file="content/example.md"}
## Section 1

### Section 1.1

### Section 1.2

## Section 2
```

This example renders the table of contents with the default settings:

```go-html-template
{{ .TableOfContents }}
```

Hugo renders this to:

```html
<nav id="TableOfContents">
  <ul>
    <li><a href="#section-1">Section 1</a>
      <ul>
        <li><a href="#section-11">Section 1.1</a></li>
        <li><a href="#section-12">Section 1.2</a></li>
      </ul>
    </li>
    <li><a href="#section-2">Section 2</a></li>
  </ul>
</nav>
```

Rendering the table of contents only if it contains at least one link:

```go-html-template
{{ with .TableOfContents }}
  {{ if strings.Contains . "<a " }}
    <aside>{{ . }}</aside>
  {{ end }}
{{ end }}
```

[ATX]: https://spec.commonmark.org/current/#atx-headings
[Markdown notation]: /content-management/shortcodes/#markdown-notation
[`Fragments.ToHTML`]: /methods/page/fragments/#tohtml
[`Fragments`]: /methods/page/fragments/
[`Markup.Fragments`]: /methods/page/markup/#fragments
[setext]: https://spec.commonmark.org/current/#setext-headings
[standard notation]: /content-management/shortcodes/#standard-notation
[table of contents settings]: /configuration/markup/#table-of-contents
