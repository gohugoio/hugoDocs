---
title: Configure front matter
linkTitle: Front matter
description: Configure which sources Hugo uses to set the date, expiry date, last modification date, and publish date of each page.
---

## Usage

The `frontmatter` key determines which sources Hugo uses to set the date, expiry date, last modification date, and publish date of each page. Each source is a predefined date [field](g), an [alias](#aliases) of a predefined date field, a [page parameter](g), or a [token](#tokens).

You can define these settings separately for each language, as described in [localized settings][].

## Settings

This is the default configuration:

{{< code-toggle config=frontmatter />}}

`date`
: (`[]string`) The ordered list of sources for the value returned by the [`Date`][] method on a `Page` object.

`expiryDate`
: (`[]string`) The ordered list of sources for the value returned by the [`ExpiryDate`][] method on a `Page` object.

`lastmod`
: (`[]string`) The ordered list of sources for the value returned by the [`Lastmod`][] method on a `Page` object.

`publishDate`
: (`[]string`) The ordered list of sources for the value returned by the [`PublishDate`][] method on a `Page` object.

Hugo uses the first source that provides a date, skipping any field or page parameter that is missing or empty. For example, with the default configuration, the `ExpiryDate` method returns the `expirydate` value if it exists, otherwise it returns `unpublishdate`. If a field or page parameter contains a value that Hugo cannot parse as a date, the build fails.

The setting names are case-insensitive. Hugo ignores any other key in the `frontmatter` configuration without reporting an error, so check the spelling of each setting name.

## Page parameters

To use a [page parameter][] as a date source, include the `params` prefix, such as `params.myDate`. To use a nested page parameter, use dot notation, such as `params.event.start`.

A predefined date field, such as `date`, always refers to the field at the top level of front matter. To use a page parameter with the same name, include the `params` prefix, such as `params.date`.

When Hugo uses a page parameter as a date source, it converts the value of that page parameter to a [`time.Time`][] value. For example, with `date = ['params.myDate', 'date']`, `.Params.myDate` returns a `time.Time` value. Hugo does not convert a nested page parameter, such as `params.event.start`, a page parameter that it does not use as a date source, or a page parameter of a page created by a [content adapter][].

## Aliases

Some of the front matter fields have aliases.

Front matter field|Aliases
:--|:--
`expiryDate`|`unpublishdate`
`lastmod`|`modified`
`publishDate`|`pubdate`, `published`

The default front matter configuration includes these aliases. When you list a front matter field in your own configuration, Hugo also adds its aliases immediately after it. For example, with `publishDate = ['publishDate']`, Hugo also checks the `pubdate` and `published` fields.

## Tokens

Use these [tokens](g) in the `date`, `expiryDate`, `lastmod`, and `publishDate` settings:

`:default`
: The default ordered sequence of date fields.

`:fileModTime`
: The file's last modification timestamp.

`:filename`
: Extracts the date from the file name, provided the file name begins with a date in one of the following formats:

  - `YYYY-MM-DD`
  - `YYYY-MM-DD-HH-MM-SS` {{< new-in 0.148.0 />}}

  Within the `YYYY-MM-DD-HH-MM-SS` format, any character, including a space, can separate the date and time values, such as `2025-02-01T14-30-00`.

  Hugo resolves the extracted date to the [`timeZone`][] defined in your project configuration, falling back to UTC. Hugo also derives the page [`slug`][] from the remaining file name, unless the page already defines a `slug` in its front matter.

  For example, if you name your file `2025-02-01-article.md`, Hugo sets the date to `2025-02-01` and the slug to `article`.

  For a [page bundle](g), Hugo extracts the date and slug from the name of the bundle directory instead of the file name. For example, with `content/posts/2025-02-01-article/index.md`, Hugo sets the date to `2025-02-01` and the slug to `article`.

  Hugo infers the slug only when `:filename` is the winning date source. If an earlier entry in the list provides a valid date, Hugo skips `:filename`. For example, with `date = ['date', ':filename']`, a page that defines `date` in its front matter uses that value, and Hugo does not infer the slug from the file name.

`:git`
: The Git author date for the file's last revision. To enable access to the Git author date, set [`enableGitInfo`][] to `true`.

For pages created by a [content adapter][], Hugo uses only the sources named `date`, `expiryDate`, `lastmod`, or `publishDate`, in the order listed, and skips any other source, such as these tokens, an alias, or a page parameter such as `params.myDate`.

## Examples

This example uses file names and file modification timestamps as date sources:

{{< code-toggle file=hugo >}}
[frontmatter]
date = [':filename', ':default']
publishDate = [':filename', ':default']
lastmod = ['lastmod', ':fileModTime']
{{< /code-toggle >}}

To determine `date` and `publishDate`, Hugo tries to extract the value from the file name, falling back to the default ordered sequence of date fields.

To determine `lastmod`, Hugo looks for a `lastmod` field in front matter, falling back to the file's last modification timestamp.

Using a page parameter as a date source:

{{< code-toggle file=hugo >}}
[frontmatter]
date = ['params.myDate', 'date']
{{< /code-toggle >}}

Define the page parameter under the `params` key in front matter:

{{< code-toggle file=content/example.md fm=true >}}
title = 'Example'
date = 2026-12-01T09:00:00-08:00
[params]
myDate = 2027-01-15T09:00:00-08:00
{{< /code-toggle >}}

With this configuration, the `Date` method returns the `myDate` page parameter if it exists, otherwise it returns `date`.

Using a page parameter as a date source, falling back to the default sequence of dates:

{{< code-toggle file=hugo >}}
[frontmatter]
date = ['params.myDate', ':default']
{{< /code-toggle >}}

With this configuration, the `Date` method returns the `myDate` page parameter if it exists, otherwise it returns the first valid date from `date`, `publishdate`, `pubdate`, `published`, `lastmod`, and `modified`.

[`Date`]: /methods/page/date/
[`ExpiryDate`]: /methods/page/expirydate/
[`Lastmod`]: /methods/page/lastmod/
[`PublishDate`]: /methods/page/publishdate/
[`enableGitInfo`]: /configuration/all/#enablegitinfo
[`slug`]: /content-management/front-matter/#slug
[`time.Time`]: /quick-reference/data-types/#dates-and-times
[`timeZone`]: /configuration/all/#timezone
[content adapter]: /content-management/content-adapters/
[localized settings]: /configuration/languages/#localized-settings
[page parameter]: /content-management/front-matter/#parameters
