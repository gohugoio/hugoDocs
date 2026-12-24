---
title: Documentation
description: Help us to improve the documentation by identifying issues and suggesting changes.
---

## Introduction

We welcome corrections and improvements to the documentation. The documentation lives in a separate repository from the main project. Submit your contribution to the repository that matches its purpose:

- For corrections and improvements to existing documentation, submit issues and pull requests to the [documentation repository][].
- For documentation of new features, include the documentation changes in your pull request to the [project repository][].

## Guidelines

Follow Google's [developer documentation style guide][] where practical. If this guide conflicts with Google's, follow this guide.

### Writing style

Adhere to these writing style conventions.

- Prefer active voice and present tense.

  No → With Hugo you can build a static site.\
  Yes → Build a static site with Hugo.

  No → This will cause Hugo to generate HTML files in the `public` directory.\
  Yes → Hugo generates HTML files in the `public` directory.

- Use second person instead of third person.

  No → Users should exercise caution when deleting files.\
  Better → You must be cautious when deleting files.\
  Best → Be cautious when deleting files.

- Minimize adverbs.

  No → Hugo is extremely fast.\
  Yes → Hugo is fast.

- Introduce lists and code examples with a complete sentence, not a fragment. Avoid lead-ins that lack a subject or verb:

  No → To copy the repository:\
  Yes → Use the `git clone` command to copy the repository.

  Exception: within an `## Examples` section, use a short fragment to introduce each code block after the first, and to introduce the first code block of comparative examples. See [example lead-ins](#example-lead-ins).

- Use [Basic English][] where possible for a global audience.
- Prioritize current best practices over multiple options or historical information.
- Avoid parenthetical "e.g." expressions, em dashes, and semicolons.

  No → Use inline elements (e.g., `strong`, `em`) sparingly.\
  Yes → Use inline elements such as `strong` and `em` sparingly.

- Use a serial comma, also known as an Oxford comma, before the final "and" or "or" in a list of three or more items.

  No → Set the value to `auto`, `always` or `never`.\
  Yes → Set the value to `auto`, `always`, or `never`.

- Spell out units of measure in prose, and insert a space between the number and the unit. Hyphenate the measurement when it modifies a noun. Use abbreviations such as `px` only in code.

  No → Resize the image to 300px wide and add a 2 px border.\
  Yes → Resize the image to 300 pixels wide and add a 2-pixel border.

- Express a range of numbers as an [interval](g) in code format. For a closed interval, write "in the range" followed by the interval, or "typically in the range" for a suggested range that is not a limit. Do not link to the glossary term. For an open or half-open interval, name the interval type and link to the glossary term. In front matter descriptions, omit the code format.

  No → The value must be between 0 and 100.\
  Yes → The value must be in the range `[0, 100]`.\
  Yes → The gamma value, typically in the range `[0.5, 2]`.\
  Yes → ``Returns a number in the half-open [interval](g) `[0.0, 1.0)`.``

### Markdown

Adhere to these Markdown conventions:

- Use [ATX][] headings, not [setext][] headings. See [section headings](#section-headings) for the heading levels to use.
- Use [collapsed link references][] instead of full or shortcut references. For example:

  ```md {file="content/example.md"}
  This is a [link][].

  [link]: https://example.org
  ```

- Place link reference definitions at the end of the page, sorted with a case-sensitive line sort, such as the "Sort Lines Ascending, Case Sensitive" command in Visual Studio Code.

- When linking to another page on this site, set the link destination to the page's URL path, not its file path. Begin and end the path with a slash, and place any fragment after the trailing slash. For example:

  ```md {file="content/example.md"}
  See the [front matter][] and [aliases][] documentation.

  [front matter]: /content-management/front-matter/
  [aliases]: /content-management/front-matter/#aliases
  ```

- Use [inline links][] to link to fragments on the same page. For example:

  ```md {file="content/example.md"}
  This is a link to a [fragment](#fragment).
  ```

- Use inline links within the inner content of shortcodes such as `deprecated-in` and `new-in`, which you call using post-render notation. The inner content is rendered separately, so link reference definitions elsewhere on the page are not available to it.

- Use [fenced code blocks][] instead of [indented code blocks][].
- Use hyphens, not asterisks, for unordered [list items][].
- Prefix each ordered list item with `1.` instead of numbering the items sequentially.
- Do not use bold text for emphasis. If the information needs emphasis, consider a [callout](#callouts).
- Do not mix [raw HTML][] within Markdown.
- Do not use the `&nbsp;` HTML entity in prose to prevent line breaks. Use it only to fill an empty table cell.
- Do not use bold text in place of a heading or description term (`dt`).
- Do not use Hugo's `ref` or `relref` shortcodes.
- Do not use footnotes. Place the information in the text, or link to it within a sentence.
- Do not place a list immediately after a heading. Always precede it with a sentence.
- Remove consecutive blank lines.
- Remove trailing spaces.

### Links

Add a link only when readers are likely to need the destination to complete the task or understand the topic at hand. Every link invites readers to leave the page, so a page with fewer, well-chosen links is easier to follow.

Follow these guidelines when adding links:

- Link to a page, including a glossary term, once per page at its first occurrence. On reference pages, where readers often arrive at a fragment instead of the top of the page, you may link to it once per level 2 section. This guideline applies only to the links you write. Content inserted by a shortcode, such as a glossary definition inserted by the [`glossary-term`](#glossary-term) shortcode or a snippet inserted by the [`include`](#include) shortcode, may link to a page that you also link to.
- Do not link to common technologies and formats that readers already know, such as HTML, CSS, JSON, or Markdown, unless the link points to a specification that the text depends on.
- Write link text that describes the destination. Do not use "details," "here," "this page," or "this link" as link text.
- Do not place links in headings.
- Format all of the link text or none of it. Do not combine formatted text, such as code, bold, or italic, with unformatted text in the same link. Move the unformatted text outside the link, or remove the formatting.

  No → ``Call any of the [`Site` methods][] from any template.``\
  Yes → `Call any of the [Site methods][] from any template.`\
  Yes → ``Call the [`Site`][] method from any template.``

- Prefer linking within a sentence to adding a separate sentence that begins with "See."

  No → `Hugo can resize images. See [image processing][].`\
  Yes → `Hugo can [resize images][] when you build your project.`

- Link to primary sources, such as official documentation and specifications, instead of articles or blog posts.
- Do not link to related pages at the end of a page. The "See also" sidebar displays [related content](#related-content).

Choose links based on the type of page you are writing:

Tutorial
: A tutorial teaches through a series of steps that produce a working result. Link to prerequisites at the beginning and to next steps at the end. Do not link to other pages within the steps, because each link pulls readers out of the lesson.

Guide
: A guide gives goal-oriented directions to complete a specific task. Link to prerequisites, and to the reference entries for the settings, functions, and methods used in each step. Do not link to explanations that readers do not need to complete the task.

Concept
: A concept page explains how something works and why. Link to related concepts, and to the reference entries that the explanation depends on.

Reference
: A reference page describes Hugo's components, such as commands, settings, functions, and methods. Link to other reference entries, such as data types and related functions or settings. Link to a concept page for background instead of explaining the concept in the entry.

### Section headings

Do not use formatting, such as backticks, bold, or italic, in section headings.

- Use only heading levels 2 through 4. Do not use a level 1 heading, because Hugo renders the page title as the level 1 heading. Do not use a level 5 or level 6 heading. If the content needs more levels, divide it into separate sections or pages.
- Do not skip heading levels. For example, do not place a level 4 heading directly under a level 2 heading.
- Use sentence-style capitalization.
- Keep them concise.
- Do not create a single subsection under a section. Either add more subsections or remove the heading. This also applies to a single level 2 heading on an otherwise unheaded page: either add a second level 2 heading, or remove it and let the content flow as body text.
- Precede the first subheading under a heading with a sentence introducing the subsections, unless the heading text alone makes the subsections' purpose obvious.

Use these headings for sections that serve a common purpose across pages:

`## Template selection`
: Summarizes how Hugo selects a template for the feature described on the page, then links to the [template lookup order][] page. Do not repeat the lookup rules.

`## Override the embedded template`
: Describes how to replace an embedded template with a custom template. Use `## Override the embedded templates` when the section covers more than one embedded template. Link to the template lookup order page only when the template follows the lookup rules, such as RSS templates.

### File paths and names

Wrap directory names, file names, and file paths in backticks.

### Directory names

Refer to [component](g) directories by their names within the unified file system: the `archetypes`, `assets`, `content`, `data`, `i18n`, `layouts`, and `static` directories. Refer to the publish directory as the `public` directory. Mention the corresponding configuration setting, such as `contentDir` or `publishDir`, only when describing the setting itself.

When it does not matter where a file comes from, do not list its possible sources, such as the project, its mounts, or its modules. Refer to the component directory instead.

### Shortcode names

Wrap shortcode names in backticks. Link to the shortcode page using the name as the link text, not the word "shortcode":

```md {file="content/example.md"}
Use the [`highlight`][] shortcode to render syntax-highlighted code.

[`highlight`]: /shortcodes/highlight/
```

### Glossary

[Glossary][] terms are defined on individual pages, providing a central repository for definitions, though these pages are not directly linked from the site.

Definitions must be complete sentences, with the first sentence defining the term. Italicize the first occurrence of the term and the first occurrence of any referenced glossary terms for consistency.

Link to glossary terms using this syntax: `[term](g)`

Term lookups are case-insensitive, ignore formatting, and support singular and plural forms. For example, all of these variations link to the same glossary term:

```md {file="content/example.md"}
[global resource](g)
[Global Resource](g)
[Global Resources](g)
[`Global Resources`](g)
```

To link to a glossary term using another form of the term, such as `chaining` for `chain`, add that form to the `params.variants` field in the [front matter](#front-matter) of the glossary entry.

Use the [`glossary-term`](#glossary-term) shortcode to insert a term definition:

```md {file="content/example.md"}
{{%/* glossary-term "global resource" */%}}
```

### Terminology

Link to glossary terms as described in [links](#links), and use terms consistently. Pay particular attention to:

- "client side" (noun), "client-side" (adjective)
- "command line" (noun), "command-line" (adjective)
- "Exif" (not "EXIF")
- "file name" (two words)
- "flag" (instead of "option" for command-line flags)
- "front matter" (two words, except when referring to the configuration key)
- "home page" (two words)
- "map" (instead of "dictionary")
- "Markdown" (capitalized)
- "multihost" (one word) and "single-host" (hyphenated), both lowercase, as in "a multihost project" or "a single-host project." Do not write "multilingual multihost," because every multihost project is multilingual. Write "multilingual single-host" only when the statement does not apply to a project with one language.
- "Node.js" (first mention per page), "Node" (subsequent mentions), "node" (for the executable), "npm" (always lowercase)
- "open source" (noun), "open-source" (adjective)
- "[post-render notation](g)" (for calls such as `{{</* foo */>}}`) and "[pre-render notation](g)" (for calls such as `{{%/* foo */%}}`)
- "print" (to write a value to the output, such as with an action like `{{ .Title }}`)
- "render" (to convert a template, page, or Markdown to output)
- "server side" (noun), "server-side" (adjective)
- "standalone" (noun or adjective)
- "stylesheet" (one word)
- "website" (one word)

Distinguish between a [project](g) and a [site](g). A project is the collection of files used to generate one or more sites, where each site is a unique combination of language, role, and version. Use "project" when referring to the project directory, the project configuration, or the build as a whole, such as "when building your project." Use "site" when referring to a single site, the `Site` object, or the website that you deploy and that visitors see, such as "deploy your site." Some configuration settings are site-specific, so "site configuration" is sometimes correct.

When the distinction is unclear, rewrite the sentence to name the specific thing instead, such as a directory, a file, or the build. If that is not practical, use "site."

No → The published site will have this structure:\
Yes → The `public` directory will have this structure:

No → Some templates are executed many times during a site build.\
Yes → Some templates are executed many times during a build.

When describing the [multidimensional content model][], follow these conventions:

- Use "dimension" to refer to language, version, or role. Use "content dimension" only when "dimension" alone would be unclear.
- Write "sites matrix" and "sites complements" in lowercase, preceded by an article, such as "a sites matrix" or "the sites complements." The plural of "sites matrix" is "sites matrices." Do not write "site matrix" or "site complements."
- Use "dimension matcher" for the value of each key within a sites matrix or sites complements, such as `'>= v2.0.0'`. Use "glob slice" only for settings that accept glob patterns without comparisons, such as the `files` setting of a mount.
- Use code formatting, such as `sites.matrix`, only when referring to the configuration key itself.

No → Define the site matrix in front matter.\
Yes → Define a sites matrix in front matter.

Use "[build artifacts](g)" when referring to the output of a build as a whole, such as "Hugo writes the build artifacts to the `public` directory." When referring to specific files or their contents, name them instead, such as "the rendered HTML files." Use "published site" only when referring to the deployed website.

Distinguish between a [module](g) and a [theme](g). A theme is a module that provides a complete set of components defining a site's layout, presentation, and behavior. Use "module" when a statement applies to any module, such as when describing templates, configuration merging, or mounts. Use "theme" only when a statement applies to themes specifically, such as when describing how to choose or install a theme, or the `theme` configuration setting.

Do not pair the terms, because pairing them implies that a theme is not a module.

No → If your project, modules, or themes define custom render hooks, Hugo uses those instead.\
Yes → If your project or its modules define custom render hooks, Hugo uses those instead.

When readers may not realize that a theme is a module, write "modules, including themes" at the first mention on the page. Use "module" after that.

Do not use "module" to refer to the project, even though you define project mounts under the `module` configuration key.

Use "[template](g)" when referring to a template, not "layout," even though templates reside in the `layouts` directory. Use "layout" only when referring to the `layouts` directory, the [`layout`][] front matter field, the [`Layout`][layout_method] method on a `Page` object, a date/time layout string, the custom layout and standard layout identifiers in a template's file name, or the visual arrangement of elements on a page.

No → Unless you provide a custom layout, Hugo uses its embedded alias template.\
Yes → Unless you provide a custom template, Hugo uses its embedded alias template.

Distinguish between a [field](g) and a [parameter](g). A field is a key that Hugo defines at the top level of front matter, such as `title` or `date`. A parameter is a key that you define under the `params` key, either in front matter or in the project configuration. Use "predefined field" when you need to contrast a field with a parameter, and use "page parameter" or "site parameter" when the context does not make clear which one you mean. Do not write "custom date" or "date parameter." Write "a date in a page parameter" instead.

Do not use "reserved field," "built-in field," or "standard field." Do not write "custom" or "user-defined" before "parameter," because every parameter is user-defined. Other uses of "custom," such as "custom template" or "custom output format," are fine. Do not refer to a parameter as a field, and do not use "parameter" to refer to a predefined field, such as `draft`, or a configuration setting, such as `baseURL`.

No → The `title` field is reserved, while `author` is a custom field.\
Yes → The `title` field is a predefined field, while `author` is a page parameter.

To define "page parameter," "site parameter," or "predefined field" at its first occurrence on a page, link to the glossary, such as `[page parameter](g)`. "Page parameter" and "site parameter" share one glossary entry, so link only the first one that appears. Link to the [list of fields][] or the [parameters section][] of the front matter page, or to the [site parameters][] page, only when readers need the list or the instructions there, such as when a setting accepts the name of a field or parameter.

### Products and executables

Distinguish between a product or project and its command-line executable.

- Can you buy it, download it, or read about it? It is a product or project: capitalize it and use plain text. For example: Hugo, Rclone, Docker.
- Can you run it, type it in a terminal, or install its package? It is a tool or executable: use lowercase and wrap it in backticks. For example: `hugo`, `rclone`, `docker`.

Context|Meaning|Example
:--|:--|:--
Product or project|The framework, website, or community|"Welcome to the Hugo community."
Documentation|The official guides or site|"Read the Rclone documentation."
CLI or binary|The command you run, or its path|"Run `hugo server` to preview your site."
Package|The software installed on a system|"Ensure `rclone` is installed."

### Go packages

Wrap Go package names in backticks, and follow each name with the word "package."

- Refer to a package in the Go standard library by its import path, preceded by "Go's."

  No → Hugo parses the template with the `html/template` package.\
  Yes → Hugo parses the template with Go's `html/template` package.

- Refer to a third-party package by its owner and repository name, omitting the host.

  No → Hugo uses the `chroma` Go package.\
  Yes → Hugo uses the `alecthomas/chroma` package.

Link to the package's repository. If readers need the type definitions, such as the fields and methods of a returned value, link to the package's documentation on pkg.go.dev instead.

### Template types

When you refer to a template type, italicize it:

```md {file="content/example.md"}
When creating a _taxonomy_ template, do this...
```

However, if the template type is also a link, do not italicize it to avoid distracting formatting:

```md {file="content/example.md"}
When creating a [taxonomy][] template, do this...
```

Do not italicize the template type in a title, heading, or front matter description.

## Front matter

This site uses the front matter fields listed in the table below.

The `title` and `description` fields are required.

{{< code-toggle file=content/example.md fm=true >}}
title: The title
description: The description
{{< /code-toggle >}}

If quotation marks are required, prefer single quotes to double quotes when possible.

Field|Description|Required
:--|:--|:--
`title`|The page title|:heavy_check_mark:
`linkTitle`|A short version of the page title|&nbsp;
`description`|A complete sentence describing the page|:heavy_check_mark:
`keywords`|An array of search terms. See [search terms](#search-terms).|&nbsp;
`publishDate`|Applicable to news items: the publication date|&nbsp;
`params.alt_title`|An alternate title: used in the "See also" sidebar if provided|&nbsp;
`params.comment`|Applicable to shared content snippets: the only field, set to `Do not remove front matter.` See [shared content](#shared-content).|&nbsp;
`params.functions_and_methods.aliases`|Applicable to function and method pages: an array of alias names|&nbsp;
`params.functions_and_methods.returnType`|Applicable to function and method pages: the data type returned|&nbsp;
`params.functions_and_methods.signatures`|Applicable to function and method pages: an array of signatures|&nbsp;
`params.hide_in_this_section`|Whether to hide the "in this section" panel|&nbsp;
`params.isFunctionOrMethod`|Reserved for use by the project configuration: set to `true` on function and method pages by a cascade. Do not set this field in front matter.|&nbsp;
`params.label`|Applicable to second-level section pages such as concepts, guides, references, and tutorials: a lowercase 3-letter code to identify the section, used in the `related` partial|&nbsp;
`params.minversion`|Applicable to the quick start page: the minimum Hugo version required|&nbsp;
`params.permalink`|Reserved for use by the news content adapter|&nbsp;
`params.reference`|Applicable to glossary entries: the URL of a page with additional information, either the logical path of a page on this site, optionally followed by a fragment, or an absolute URL|&nbsp;
`params.topics`|An array of topics used to identify related content. See [related content](#related-content).|&nbsp;
`params.show_publish_date`|Whether to show the `publishDate` when rendering the page|&nbsp;
`params.variants`|Applicable to glossary entries: an array of other forms of the term, in lowercase, that link to the entry, such as `chaining` for `chain`. Do not include singular and plural forms, which link to the entry automatically.|&nbsp;
`weight`|The page weight|&nbsp;
`aliases`|Previous URLs used to access this page|&nbsp;
`expiryDate`|The expiration date|&nbsp;

Use the `hugo new content` command to create a new page with the correct front matter. Hugo selects an archetype from the `archetypes` directory based on the top-level section, with dedicated archetypes for the `functions`, `methods`, and `news` sections. Specify the path relative to the `content/en` directory:

```sh
hugo new content functions/strings/ToUpper.md
```

To create a glossary entry, use the `--kind` flag to select the `glossary` archetype:

```sh
hugo new content --kind glossary quick-reference/glossary/page-kind.md
```

### Page titles

Do not use formatting, such as backticks, bold, or italic, in the `title` field in front matter.

- Use sentence-style capitalization.
- Keep them concise.

### Page descriptions

Do not use formatting, such as backticks, bold, or italic, in the `description` field in front matter.

When writing the page `description`, use imperative present tense when possible. For example:

{{< code-toggle file=content/en/functions/cast/_index.md fm=true >}}
title: Cast functions
description: Use these functions to cast a value from one data type to another.
{{< /code-toggle >}}

### Related content

When available, the "See also" sidebar displays related pages using Hugo's [related content][] feature, based on the `params.topics` field in front matter. To keep the topics consistent, the build validates each topic against `data/topics.yaml`. If a topic is not found, the build alerts you, and you must either change the topic or update the data file. This validation improves the quality of related content.

{{< code-toggle file=content/example.md fm=true >}}
title: Use modules
description: Use modules to manage the content, layout, presentation, and behavior of your site.
params:
  topics: [module,mount]
{{< /code-toggle >}}

If the title in the "See also" sidebar is ambiguous or the same as another page, you can define an alternate title in the front matter:

{{< code-toggle file=content/example.md fm=true >}}
title = 'Long descriptive title'
linkTitle = 'Short title'
[params]
alt_title = 'Whatever you want'
{{< /code-toggle >}}

Use of the alternate title is limited to the "See also" sidebar.

> [!NOTE]
> Think carefully before setting the `alt_title`. Use it only when necessary.

### Search terms

The search index includes the `keywords` field in front matter, and gives a match in this field more weight than a match in the description or content. Use the `keywords` field to add terms that readers might search for, but that do not appear in the title, such as abbreviations or other names for the subject of the page. Enter each term in lowercase. For example:

{{< code-toggle file=content/en/troubleshooting/faq.md fm=true >}}
title: Frequently asked questions
description: Find answers to the questions that new users ask most often.
keywords: [faq]
{{< /code-toggle >}}

The build does not validate these terms, and the "See also" sidebar does not use them. Do not repeat words from the title, because a match in the title already ranks the page higher.

## Redirects

When you move or rename a page, create a redirect from the old URL to the new URL so that existing links and bookmarks continue to work. When you delete a page, do not create a redirect unless another page covers the same topic. When you build the project, Hugo generates a `_redirects` file that Netlify uses to redirect visitors.

Create each redirect using either the `aliases` front matter field or the redirects data file, as described below. Both methods produce the same result.

> [!WARNING]
> Define each redirect in either the `aliases` front matter field or the redirects data file, but not both. The build fails if you define the same old URL more than once, or if an old URL is the URL of an existing page.

### Aliases

Add the old URL to the [`aliases`][] front matter field of the page that visitors should be redirected to. Begin each alias with a slash (`/`). For example:

{{< code-toggle file=content/en/section/new-name.md fm=true >}}
title: New name
aliases: [/section/old-name]
{{< /code-toggle >}}

Hugo redirects each alias to the page's URL. If you later move or rename the page, its aliases move with it.

### Data file

Add a record to the `assets/data/redirects.csv` file. For example:

```csv {file="assets/data/redirects.csv"}
"source","destination","date_added"
"/section/old-name","/section/new-name/","2026-10-10"
```

Each record has these fields:

`source`
: (`string`) The old URL. Begin the value with a slash (`/`) and omit the trailing slash. Otherwise, the build fails.

`destination`
: (`string`) The URL of the page that visitors should be redirected to. Begin and end the value with a slash (`/`). The build fails if the value does not begin and end with a slash, or if it is not the URL of an existing page.

`date_added`
: (`string`) The date you added the record, in `YYYY-MM-DD` format. Maintainers use this field to identify and remove aged redirects.

Keep the records sorted by `source`.

## Search index

The [search settings][] in the project configuration determine which pages appear in the search index. Hugo indexes each page that matches a page matcher in `search.includes`, unless the page also matches a page matcher in `search.excludes`.

To add a page to the search index or remove it, edit the `search.includes` or `search.excludes` page matchers in `hugo.toml`. Set the `path` keyword to a [glob pattern](g) that matches the page's [logical path](g). For example, this setting removes a page from the search index:

{{< code-toggle file=hugo >}}
[search]
  [[search.excludes]]
    path = '/section/page-name'
{{< /code-toggle >}}

## Guide pages

Guide pages are goal-oriented directions that help readers complete a specific task, such as deploying a site or adding a menu. Write each guide from the perspective of what the reader wants to achieve, not what a feature can do, and assume that the reader already understands the basics. Guide pages follow specific conventions for the title, the front matter description, and the page structure.

### Scope {#guide-scope}

Limit each guide to a single task. If a guide branches into tasks with different goals, such as building a site on your computer and building a site with a CI/CD service, create a separate guide for each task.

Include explanation or reference material in a guide only when readers need it to complete the task or to decide whether the task applies to them. Limit this material to what the procedure uses, such as the flags in a command that the procedure runs. Place general explanations on a concept page and complete lists of settings, options, or behaviors on a reference page, then link to those pages from the guide.

### Titles {#guide-titles}

Begin the `title` of a guide with a verb in the imperative mood that names the task. For example:

- `Deploy to GitHub Pages`
- `Deploy with Rclone`

Do not use a noun phrase that names a product or feature, such as `Docker` or `Menus`.

### Descriptions {#guide-descriptions}

For guide pages, write the front matter `description` in imperative present tense. For example:

- `Deploy your project to GitHub Pages.`
- `Deploy your site to a web server with Rclone.`

### Structure {#guide-structure}

Open the body of a guide page with a sentence that describes the task, without a heading. For example: "Use these instructions to deploy your site to a web server with Rclone."

Then structure the body with these level 2 headings, in this order:

1. Context sections: Optional. Short sections that readers need before they begin, such as constraints that determine whether the task applies. Use a heading that describes the content.
1. `## Prerequisites`: Optional. A numbered list of the tasks that readers must complete before they begin.
1. `## Procedure`: Required. A sequence of steps that completes the task.
1. Additional sections: Optional. Information about the commands, settings, or flags that the procedure uses, or variations that apply to some readers. Use a heading that describes the content.
1. `## Related resources`: Optional. A list of links to external documentation, such as a service provider's official documentation. Do not list pages on this site. The "See also" sidebar displays [related content](#related-content).

When related guides share a context or additional section, use the same heading on each page, such as `## Deployment constraints` and `## Command-line flags` on each deployment guide.

Introduce the `## Prerequisites` list with a complete sentence such as "Complete the following tasks before continuing:"

Under `## Procedure`, describe each step using a definition list. Label each term `Step 1`, `Step 2`, and so on, and begin each description with a verb in the imperative mood. Describe one action per step where practical. Indent code blocks, callouts, and other content within a step by two spaces so that they remain part of the step.

````md {file="content/example.md"}
## Procedure

Step 1
: Create a `deploy.sh` file in the root of your project.

  ```sh {file="deploy.sh" copy=true}
  #!/usr/bin/env sh
  hugo build --gc --minify
  ```

Step 2
: Make the script executable.

  ```sh
  chmod u+x deploy.sh
  ```
````

When a step differs by operating system or platform, nest a definition list within the step, with one term for each operating system or platform. Indent the nested content by four spaces:

````md {file="content/example.md"}
Step 1
: Create the Hugo cache directory.

  Linux
  : ```sh {copy=true}
    mkdir -p $HOME/.cache/hugo_cache
    ```

  macOS
  : ```sh {copy=true}
    mkdir -p $HOME/Library/Caches/hugo_cache
    ```
````

## Reference pages

Reference pages are information-oriented technical descriptions of Hugo's components and how to use them, such as commands, settings, functions, and methods. Readers consult reference pages while they work instead of reading them from start to finish, so describe each component accurately, completely, and consistently. Describe how something behaves, and use examples to illustrate its usage, but leave task instructions to guide pages and background explanations to concept pages.

The types of reference pages described below follow specific conventions for the front matter description and the page structure. Other reference pages do not have a prescribed structure. Follow the general guidelines, and use similar existing pages as a model.

### Data types

Data types appear in the `returnType` front matter field, in parentheses at the beginning of a description, and in tables that describe properties. Use Go type notation for scalar types and slices of scalars, such as `string`, `int`, `float64`, `[]string`, and `[][]string`. Use `map` for a map, and `slice` for a slice of maps, describing its elements in the description. Use `any` only when a value can be of any type. When a value accepts a fixed set of types, list them, such as (`bool` or `string`). Use "array" only to describe TOML, YAML, or JSON syntax, such as the array form of a setting.

In the `returnType` field, use the data type that the [`fmt.Printf`][] function prints with the `%T` verb, with these exceptions:

- If the value is an internal implementation of a Hugo interface, use the interface, such as `page.Page` instead of `hugolib.pageState`, or `page.Site` instead of `page.siteWrapper`.
- If the data type depends on the arguments, use `any`, or `[]any` for a slice, unless the function or method returns a predictable data type, such as `page.Pages` or `time.Time`.
- Omit the pointer prefix, such as `hstore.Scratch` instead of `*hstore.Scratch`.
- Use `map` for a map, as described above, except for named map types such as `hmaps.Params`.
- If the function or method does not return a value, or returns only an error, leave the field empty.

Add each Hugo object that readers commonly use to the table of Hugo objects on the data types page.

Use `float64` for every floating-point value, not `float` or `float32`, even if Hugo uses another floating-point type internally. Do not list `int` as an alternative to `float64`. Hugo converts an integer to a floating-point number where one is expected, as described on the [data types page][].

Describe the data type that an argument is meant to accept, not every data type that Hugo converts to it. Do not say that an `int` argument accepts a `float64`, `string`, `bool`, or `nil`, even if Hugo converts the value without an error.

Do not describe an input that readers are unlikely to pass, whether Hugo converts it or rejects it, such as a string or a number passed where a page is expected. Mention a failure only when readers are likely to make the mistake, such as passing a duration string like `"1h"` where a `time.Duration` value is expected.

No → (`int`) The maximum number of entries to return. You can also pass a floating-point number without a fractional part, such as `2.0`.\
Yes → (`int`) The maximum number of entries to return.

No → If the given page is not in the page collection, the method returns `-1`. Passing a value that is not a `Page` object, such as a string or a number, causes the build to fail.\
Yes → If the given page is not in the page collection, the method returns `-1`.

### Caching

Mention that Hugo caches a result only when the cache affects what readers do or what they get. Mention a cache when:

- The cache persists across builds, such as a file cache.
- Readers can configure or clear the cache. Link to the setting.
- The cache changes the output, such as when later calls return the first result or have no effect.
- The cache affects which function, method, or approach readers choose.

Do not mention a cache that only avoids repeating work within a single build, such as the cache that Hugo uses to sort a page collection.

### Function and method pages

Function and method pages are reference pages that describe Hugo's template functions and the methods available on Hugo's objects. They follow specific conventions for the front matter description and the page structure.

#### Descriptions {#function-and-method-descriptions}

For function and method pages, start the front matter `description` with "Returns" to describe the value returned, or with "Reports whether" if the returned value is a boolean. If a function or method is used primarily for its side effects, describe the action it performs instead, using third-person present tense. For example:

- `Returns a slice containing the elements after the first N elements of the given slice.`
- `Reports whether the given page is in the given section.`
- `Logs a WARNING from a template.`

Use "given" to refer to the object on which a method is called, such as "the given page," "the given pager," or "the given site." Use "current page" or "current site" only to refer to the page or site being rendered, such as in an example that calls a method on the dot (`.`) or on the result of the global `site` function.

No → `Returns the last modification date of the current page.`\
Yes → `Returns the last modification date of the given page.`

#### Structure {#function-and-method-structure}

Structure the body of a function or method reference page with these level 2 headings, in this order:

1. `## Usage`: Required. Prose describing behavior, return value, and edge cases.
1. `## Arguments`: Optional. A definition list describing the arguments.
1. `## Options`: Required if the signature includes `OPTIONS`, otherwise omit. A definition list describing each option.
1. `## Examples`: Required. Code blocks demonstrating the function or method.

Do not add other level 2 headings.

Open the `## Usage` section with a complete sentence that names the function or method by its canonical form, wrapped in backticks. Use the canonical form even when an alias exists.

No → The `eq` function reports whether the first argument is equal to any of the subsequent arguments.\
Yes → The `compare.Eq` function reports whether the first argument is equal to any of the subsequent arguments.

When naming a method, also name the type of the object on which it is called, wrapped in backticks. Write "object" after a Hugo type, such as `Page` or `Menu`, and "value" after a Go type, such as `time.Time` or `time.Duration`.

No → The `Limit` method returns the given menu, limited to the specified number of entries.\
Yes → The `Limit` method on a `Menu` object returns the given menu, limited to the specified number of entries.\
Yes → The `Hours` method on a `time.Duration` value returns the given duration as a floating-point number of hours.

This opening sentence typically overlaps with the front matter `description`. This is expected and intentional. Do not avoid or rephrase this overlap.

When prose names an argument placeholder taken verbatim from the function's signature, wrap it in backticks. This does not apply when the argument is described in plain English instead of by its placeholder name.

No → If CONTROL is truthy the function returns ARG1, otherwise it returns ARG2.\
Yes → If `CONTROL` is truthy the function returns `ARG1`, otherwise it returns `ARG2`.

Name an argument placeholder for what it means. Use `LIMIT` for a maximum, and describe it as "the maximum number of" the items. Use `N` for an exact count, and describe it as "the number of" the items.

No → `PAGES.Limit N` with the description "The number of pages to return."\
Yes → `PAGES.Limit LIMIT` with the description "The maximum number of pages to return."\
Yes → `collections.After N SLICE` with the description "The number of elements to skip."

Describe the return value within `## Usage` when the front matter `description` and `returnType` are not sufficient, such as when the value depends on the arguments or the returned object has methods that the reader needs. Do not create a separate heading for the return value.

Include `## Arguments` when an argument needs more than the `## Usage` prose to describe it. For example, include it when an argument accepts more than one data type, accepts a constrained set of values, or is optional with behavior that is not obvious when omitted. Otherwise, describe the arguments in the `## Usage` prose.

Under `## Arguments`, describe each argument in signature order using a definition list. Wrap each term in backticks, and begin each description with the data type in parentheses. If the page also includes `## Options`, describe the `OPTIONS` argument briefly and link to the `## Options` section. Use the same format to describe each option under `## Options`.

```md {file="content/example.md"}
## Arguments

`SLICE`
: (`slice`) The slice to filter.

`OPERATOR`
: (`string`) The comparison operator. Default is `eq`.

`OPTIONS`
: (`map`) See [options](#options).
```

Refer to each member of a returned object as a method, even if Go defines it as a field. The distinction does not change how readers use the object in a template, and many readers are not programmers. When readers need the methods of a returned object, introduce them in `## Usage` with "Use these methods on the `OBJECT` object:" followed by a definition list. Wrap each term in backticks, and begin each description with the data type in parentheses, followed by "Returns" or "Reports whether."

```md {file="content/example.md"}
Use these methods on the `DirFile` object:

`Dir`
: (`string`) Returns the directory component, including the final slash.

`File`
: (`string`) Returns the file name component.
```

Under `## Examples`, use one or more `go-html-template` code blocks to demonstrate the function or method. Call the documented function by its canonical form, and call any other function by its alias, as described in [code examples](#code-examples).

Introduce each code block as described in [example lead-ins](#example-lead-ins). Do not repeat the function's name in a lead-in:

````md {file="content/example.md"}
## Examples

```go-html-template
{{ compare.Eq 1 1 }} → true
{{ compare.Eq 1 2 }} → false
```

Comparing numbers of different types:

```go-html-template
{{ compare.Eq 1 1.0 }} → true
```
````

In code examples, the value after the arrow (`→`) is the value returned by the function or method. When an example shows how Hugo escapes the returned value, show the raw HTML output instead, and say so in the lead-in:

````md {file="content/example.md"}
Comparing `string` and `template.HTML` input, showing the raw HTML output:

```go-html-template
{{ "<b>Lilo &amp; Stitch</b>" | transform.Plainify }} → Lilo &amp;amp; Stitch
{{ "<b>Lilo &amp; Stitch</b>" | safeHTML | transform.Plainify }} → Lilo &amp; Stitch
```
````

### Shortcode pages

Shortcode pages are reference pages that describe Hugo's embedded shortcodes. They follow specific conventions for the front matter description and the page structure. To use a shortcode within this documentation, see [shortcodes](#shortcodes).

#### Descriptions {#shortcode-descriptions}

For shortcode pages, write the front matter `description` in imperative present tense, naming the shortcode at the end. For example:

- `Insert a QR code into your content using the qr shortcode.`
- `Insert syntax-highlighted code into your content using the highlight shortcode.`

#### Structure {#shortcode-structure}

Structure the body of a shortcode page with these level 2 headings, in this order:

1. `## Usage`: Required. Prose describing behavior, configuration, and edge cases.
1. `## Arguments`: Optional. A definition list describing the arguments.
1. `## Options`: Required if an argument accepts options, otherwise omit. A definition list describing each option.
1. `## Examples`: Required. Code blocks demonstrating the shortcode.

Do not add other level 2 headings. Place related topics, such as privacy settings or styling, under `## Usage`. If `## Usage` contains two or more such topics, give each topic a level 3 heading. If it contains only one, do not add a heading, because a single subsection violates the [section heading](#section-headings) rules.

Open the `## Usage` section with a complete sentence that names the shortcode, wrapped in backticks. For example: "The `qr` shortcode encodes the given text into a QR code and renders the resulting image." Callouts, such as a note that the shortcode is obsolete, belong within `## Usage`, not before it. End the `## Usage` section with a tip describing how to override the embedded shortcode.

Under `## Arguments`, state in prose whether the shortcode accepts positional arguments, named arguments, or both. If it accepts both, add "Do not mix positional and named arguments." Then describe each argument using a definition list: list positional arguments in order, then named arguments alphabetically. Wrap each term in backticks, and begin each description with the data type in parentheses.

Under `## Examples`, show each shortcode call in an `md` code block with the `file` attribute set to `content/example.md`, escaping the call as described in [escaping shortcode syntax](#escaping-shortcode-syntax). Follow each call with its result, using one of these lead-ins:

- If the shortcode renders visible content, such as an image, a video, or highlighted code, follow the call with "Your browser displays this:" and the same call, unescaped, so that the page displays the result.
- Otherwise, follow the call with "Hugo renders this to:" and an `html` code block showing the output.

Introduce each example as described in [example lead-ins](#example-lead-ins).

### Render hook pages

Render hook pages are reference pages that describe each type of Markdown render hook. They follow specific conventions for the front matter description and the page structure. A separate page explains how render hooks work, how Hugo selects them, and how the `Page` and `PageInner` methods differ. Do not repeat that material on the page for each render hook. Link to it instead.

#### Descriptions {#render-hook-descriptions}

For render hook pages, write the front matter `description` in imperative present tense, using this pattern: "Create ELEMENT render hook templates to override the rendering of Markdown ELEMENTS to HTML." For example:

- `Create link render hook templates to override the rendering of Markdown links to HTML.`
- `Create table render hook templates to override the rendering of Markdown tables to HTML.`

#### Structure {#render-hook-structure}

Structure the body of a render hook page with these level 2 headings, in this order:

1. `## Usage`: Required. Prose describing the Markdown syntax that the render hook renders, and any configuration that the syntax requires.
1. `## Context`: Required. A definition list describing the template context.
1. `## Template selection`: Required. A summary of the template name and the type identifiers that the render hook accepts.
1. `## Embedded render hook`: Required if Hugo includes an embedded render hook for the element, otherwise omit. Prose describing what the embedded render hook does and when Hugo uses it.
1. `## Examples`: Required. Code blocks demonstrating the render hook.

Do not add other level 2 headings. If `## Usage` contains two or more topics, such as basic and extended syntax, give each topic a level 3 heading.

Open the `## Usage` section with a complete sentence that names the render hook and links to the page that explains render hooks. For example: "A link render hook is a Markdown render hook that overrides the conversion of Markdown links to HTML," with "Markdown render hook" as the link text.

Under `## Context`, introduce the list with "ELEMENT render hook templates receive the following [context](g):" and describe each method alphabetically using a definition list. Wrap each term in backticks, and begin each description with the data type in parentheses. Describe `PageInner` with the same sentence on every page, linking to the explanation of `Page` and `PageInner` for details. When the context includes nested objects, such as table cells, describe their methods within `## Context`, introduced with "Use these methods on each OBJECT:".

Under `## Template selection`, name the template file, state that Hugo selects it using the [template lookup order][], and give an example that includes an output format identifier, such as `render-link.rss.xml`. If the render hook accepts a type in the file name, such as `render-codeblock-mermaid.html`, state that Hugo falls back to the base template for all other types, and show a type-specific template alongside the base template in a `tree` code block. Do not repeat the lookup rules.

End the `## Embedded render hook` section with a tip describing how to override the embedded render hook. For example: "To override Hugo's embedded link render hook, copy the source code to a file with the same name in the `layouts/_markup` directory." Link "source code" to the embedded template using the [`eturl`](#eturl) shortcode. If a configuration setting can prevent the override, say so in the tip.

Under `## Examples`, open with a template that reproduces Hugo's default rendering of the element, if possible, introduced with "To create a render hook that does the same thing:". Place each template in a `go-html-template` code block with the `file` attribute set to the template path and the `copy` attribute set to `true`. Introduce each subsequent example with a short lead-in that begins with "To" and ends with a colon, such as "To render standalone images within `figure` elements:". If you cannot reproduce the default rendering, introduce the first example as described in [example lead-ins](#example-lead-ins).

### Configuration pages

Configuration pages are reference pages that describe Hugo's configuration settings. Each configuration category, such as `build` or `markup`, has its own page. A separate page lists every top-level key. Configuration category pages and the all settings page follow specific conventions for the front matter description and the page structure. The introduction to the configuration section is a concept page, and these conventions do not apply to it.

#### Descriptions {#configuration-descriptions}

For configuration category pages, write the front matter `description` in imperative present tense, beginning with "Configure" and describing what the settings control. Do not repeat the title. For example:

No → `Configure file caches.`\
Yes → `Configure the file caches that Hugo uses to store data between builds.`

For the all settings page, write the front matter `description` as a noun phrase that describes the page: `The complete list of Hugo configuration settings.`

#### Structure {#configuration-structure}

Structure the body of a configuration category page with these level 2 headings, in this order:

1. `## Usage`: Required. Prose describing what the category controls, its scope, and where to define it.
1. `## Base settings`: Optional. A definition list describing the general settings that control the category, such as `defaultContentLanguage`.
1. `## Settings`: Required unless the category has no predefined keys, such as `params`, or its keys are described in topic sections, such as the map form, array form, and `target` sections of the cascade and permalinks pages. The default configuration followed by a definition list describing each key, and a level 3 section for each nested key that has its own default configuration or several settings of its own.
1. Topic sections: Optional. Behavior that does not fit in the sections above, such as evaluation rules or sort order. Use a heading that describes the content.
1. `## Examples`: Optional. Examples that combine several settings or show a complete configuration.

Do not add other level 2 headings. When related pages share a topic section, use the same heading on each page, such as `## Map form`, `## Array form`, and `## Target` on the cascade and permalinks pages. Use these headings for common topics:

- `## Tokens`: A definition list of the tokens that a setting accepts, introduced with a sentence that names the setting, such as "Use these tokens in the `dir` setting:". Do not include a data type in the description of a token.
- `## Sort order`
- `## Environment variables`
- `## Template selection`, as described in [section headings](#section-headings)

Do not add a section that describes how to define the settings of a category separately for each language. The languages page describes localized settings and lists the settings that you can localize. If the category appears in that list, end the `## Usage` section with this sentence instead, linking to the localized settings section of the languages page:

```md {file="content/example.md"}
You can define these settings separately for each language, as described in [localized settings][].

[localized settings]: /configuration/languages/#localized-settings
```

Do not add sections that give step-by-step instructions to complete a task, such as creating a custom output format. Place task instructions on a guide page, and link to it.

Open the `## Usage` section with a complete sentence that names the top-level key, wrapped in backticks. Place glossary terms, scope callouts, and links to concept pages within `## Usage`. If the entire category is new, place the `new-in` shortcode on the first line of the page body, before the first heading.

Under `## Settings`, when the category or key has a default configuration, introduce it with "This is the default configuration:" followed by the `code-toggle` shortcode with the `config` argument. You may add a brief qualifier before the colon when it helps readers, such as "This is the default configuration, matching the table above:". Then describe each key alphabetically using a definition list. Wrap each term in backticks, begin each description with the data type in parentheses, and end it with the default value, such as "Default is `false`." Use a dotted term, such as `http.urls`, for a nested key that does not have its own section. Do not describe a key that has its own section, because each term and heading creates an anchor, and the duplicate anchor breaks links to the section. When the category contains entries that you name, such as languages or output formats, introduce the list with "Each ENTRY accepts these settings:".

Describe each data type as described in [data types](#data-types).

After the data type, begin the description of a boolean setting with "Whether to," such as "Whether to enable the extension." Begin the description of a setting that selects when something happens with "When to," and list its values, such as "When to use the embedded image render hook. One of `fallback`, `always`, or `never`." When a setting is deprecated, has no effect, or must warn readers before they use it, describe that instead.

List the valid values of a setting in a separate sentence that begins with "One of," such as "One of `lossy` or `lossless`." If you list only some of the valid values, write "Common values include" instead, and link to the complete list.

Under `## Base settings`, introduce the default values with "This is the default configuration:" followed by the `code-toggle` shortcode with the `file` argument. The base settings are root keys, so the `config` argument cannot render them.

Prefer the `config` argument, which renders the current default values. If the rendered configuration would include nested keys described in their own sections, and would be too long to read easily, you may write the default configuration by hand using the `file` argument instead. Use the values that Hugo uses by default.

When each key is a name that you choose, such as a page kind, a section name, or a media type, and each value is a single value or a slice rather than a map of settings, describe the keys and values in prose instead of a definition list.

Describe every key on the configuration page, even when another page also discusses the setting, so that readers do not have to leave the page to understand a setting. On other pages, such as the page for a shortcode or an embedded template, link to the setting on the configuration page instead of describing it.

If the setting has no default value, or if the default value is an empty string, an empty slice, or an empty map, omit the default value unless the empty value has a specific effect, such as disabling a feature. In that case, describe the effect instead.

If the default value is a slice or a map, or varies by entry, and the default configuration on the page shows it, omit the default value. These values are easier to read in the default configuration than in a sentence. Examples include the date sources on the front matter page and the `maxAge` value of each file cache. Do not add a sentence that only refers readers to the default configuration. If entries that you create have a default value, state it, such as "Default is `alternate` for output formats that you create." If the default configuration includes an entry whose values differ from the defaults of entries that you create, state the default for entries that you create, such as "Default is `false` for polling configurations that you define."

If Hugo replaces a value of `0` or an empty value with another value at build time, state the effective value before the default value, such as "If this value is `0s`, Hugo uses 500 milliseconds. Default is `0s`."

If a description continues after its first paragraph, such as with a list, a table, a code example, or a callout, end the first paragraph with the default value, and place the additional content in subsequent paragraphs.

Describe a deprecated key with two description lines: the `deprecated-in` shortcode, followed by a sentence that links to the replacement, such as ``Use the [`files`](#files) setting instead.`` Use the version number without a leading `v`. If the key has no replacement, describe its current behavior instead, such as "This setting has no effect."

When a definition list term repeats a term or heading elsewhere on the page, Hugo appends a numeric suffix to the `id` attribute of the later one, such as `#quality-1`. Hugo cannot assign a custom `id` attribute to a definition list term. Link to the suffixed `id` when necessary, and rely on the link checker to report broken links if the order changes. When a heading repeats a term, you may give the heading a custom `id` attribute, as described in [Markdown attributes][].

Describe each key of the category under `## Settings`, so that readers find every key in one section. Give each nested key that has its own default configuration or several settings of its own a level 3 section, after the definition list. Use the key name in sentence case as the heading, such as `### Build stats` or `### Mounts`. Give a key nested within such a key a level 4 section, such as `#### CSS` for the `minify.tdewolff.css` key. Under each nested key section, follow the same conventions as `## Settings`.

The markup page is an exception, because its nested keys are nested too deeply to fit within heading levels 2 through 4. On the markup page, use `## General settings` for the keys of the `markup` category itself, and give each nested key, such as `goldmark`, a level 2 section.

Under `## Examples`, do not repeat examples shown in earlier sections. Introduce each example as described in [example lead-ins](#example-lead-ins).

#### All settings page

Structure the body of the page that lists every top-level key with these level 2 headings, in this order:

1. `## General settings`: Required. A definition list describing each top-level key that is not a configuration category.
1. `## Configuration categories`: Required. A definition list of configuration category keys, each linking to its category page.
1. Detail sections: Optional. More information about a general setting that needs more than its list entry, using the setting name in sentence case as the heading, such as `## Cache directory`.

Do not add other level 2 headings.

Under `## General settings`, describe each key alphabetically using a definition list. Wrap each term in backticks, begin each description with the data type in parentheses, and end it with the default value, following the default value conventions described in [structure](#configuration-structure). When a general setting has a detail section, link to that section from its description.

Under `## Configuration categories`, describe each key alphabetically using a definition list. Wrap each term in backticks, and write each description as `See [configure CATEGORY][].` Do not include the data type. The category page describes it.

When a general setting also appears under `## Base settings` on a category page, keep the two descriptions consistent. Follow the [shared content](#shared-content) guidelines to decide whether to create a snippet.

## Code examples

Use short, focused code examples. When including template code examples, follow these conventions.

- Indent with two spaces.
- Insert a space after an opening action delimiter.
- Insert a space before a closing action delimiter.
- Do not add whitespace removal syntax to action delimiters unless required. For example, inline elements like `img` and `a` require whitespace removal on both sides.
- On a function's reference page, call that function by its canonical form. Everywhere else, call a function by its alias if it has one. Aliases make examples shorter and easier to read. For example, on the `compare.Eq` page:

  No → `{{ eq (dict "a" 1) (dict "a" 1) }}`\
  No → `{{ compare.Eq (collections.Dictionary "a" 1) (collections.Dictionary "a" 1) }}`\
  Yes → `{{ compare.Eq (dict "a" 1) (dict "a" 1) }}`

- In prose, including the lead-in sentence for a code example, refer to a function by its canonical form, even when the code example uses its alias.

  No → Comparing the result with and without `safeHTML`:\
  Yes → Comparing the result with and without `safe.HTML`:

- Use the global `site` function to access the `Site` object instead of the `Site` method on a `Page` or `Shortcode` object. Use the `Site` method only on pages that document it, or when the example requires the site of a page other than the current page, such as within a `range` over translations.

  No → `{{ .Site.Title }}`\
  Yes → `{{ site.Title }}`

- Do not update version references to third-party libraries embedded within Hugo, such as the KaTeX display engine used by the `transform.ToMath` function, unless the embedded library version changes in Hugo's source code.

This example follows these conventions:

````md {file="content/example.md"}
```go-html-template
{{ if eq $foo $bar }}
  {{ printf "%s is %s" $foo $bar }}
{{ end }}
```
````

### Example lead-ins

These guidelines apply to the `## Examples` section of any page, including the [reference pages](#reference-pages) described above. The section for each type of reference page may add specific lead-ins.

A lead-in sentence before the first code block is optional, unless the examples are comparative as described below. Add one when readers need context to understand the example, such as the front matter or content structure that the example uses. Also add one when the example is complex enough that readers would otherwise have to work out what it does, such as an example that combines several functions or renders a list of pages. Write the lead-in as a complete sentence that describes what the example does:

```md {file="content/example.md"}
This example creates one page group from the first 10 regular pages and another from the last 10, then renders a heading and a list of links for each group:
```

Introduce each subsequent code block with a short lead-in ending in a colon. The lead-in may be a fragment, such as "Comparing numbers of different types:". Do not restate the `## Usage` prose.

Examples are comparative when a subsequent example changes one aspect of the first, and its lead-in describes the change relative to the first example. For example, a lead-in that ends with "and its subdirectories" makes sense only if readers know that the first example excludes them.

Introduce the first code block of comparative examples with a short lead-in ending in a colon, so that readers know what the subsequent examples differ from. Write the lead-ins in parallel form, changing only the words that describe the difference:

````md {file="content/example.md"}
## Examples

Rendering every file with a `.jpg` extension in the `images` directory:

```go-html-template
{{ range resources.Match "images/*.jpg" }}
  <img src="{{ .RelPermalink }}" width="{{ .Width }}" height="{{ .Height }}" alt="">
{{ end }}
```

Rendering every file with a `.jpg` extension in the `images` directory and its subdirectories:

```go-html-template
{{ range resources.Match "images/**.jpg" }}
  <img src="{{ .RelPermalink }}" width="{{ .Width }}" height="{{ .Height }}" alt="">
{{ end }}
```
````

### Fenced code blocks

The code block render hook performs several language substitutions:

Given language|Substitution|Reason
:--|:--|:--
`html`, `gotmpl`|`go-html-template`|Consistent rendering
`bash`, `ksh`, `sh`, `shell`, `zsh`|`text`|Avoid highlighting quirks
`md`, `mkd`|`text`|Avoid highlighting quirks
`tree`|`text`|There isn't a `tree` lexer

Set the language to `go-html-template` when including template examples:

````md {file="content/example.md"}
```go-html-template
{{ if eq $foo "bar" }}
  {{ print "foo is bar" }}
{{ end }}
```
````

Set the language to `md` when including Markdown examples:

````md {file="content/example.md"}
```md
This is **bold** text.
```
````

Set the language to `sh` when including command-line examples:

````md {file="content/example.md"}
```sh
hugo server -D
```
````

Set the language to `tree` when documenting the output of the `tree` command:

````md {file="content/example.md"}
```tree
assets/
└── images/
    └── sunset.jpg
```
````

Use the `file` and `copy` attributes to include a file name header and copy-to-clipboard button.

````md {file="content/example.md"}
```go-html-template {file="layouts/_partials/foo.html" copy=true}
{{ if eq $foo "bar" }}
  {{ print "foo is bar" }}
{{ end }}
```
````

Use the `details`, `open`, and `summary` attributes to wrap the code block in an initially open `details` element with a custom summary.

````md {file="content/example.md"}
```go-html-template {details=true open=true summary="layouts/_partials/foo.html" copy=true}
{{ if eq $foo "bar" }}
  {{ print "foo is bar" }}
{{ end }}
```
````

Whitespace trimming is enabled by default. Use `trim=false` to preserve leading and trailing whitespace.

````md {file="content/example.md"}
```go-html-template {trim=false}

{{ if eq $foo "bar" }}
  {{ print "foo is bar" }}
{{ end }}

```
````

### Escaping shortcode syntax

Escape a shortcode call only when showing shortcode syntax as an example. Otherwise, call the shortcode using the unescaped form, such as `{{</* foo */>}}` or `{{%/* foo */%}}`.

Use this syntax to escape a shortcode call within examples:

```md {file="content/example.md"}
{{</*/* foo */*/>}}
{{%/*/* foo */*/%}}
```

### Project configuration

Use the [`code-toggle`](#code-toggle) shortcode to include project configuration examples:

```md {file="content/example.md"}
{{</* code-toggle file=hugo */>}}
baseURL = 'https://example.org/'
locale = 'en-US'
title = 'My Site'
{{</* /code-toggle */>}}
```

### Front matter examples

Use the [`code-toggle`](#code-toggle) shortcode to include front matter examples, setting the `fm` attribute to `true`:

```md {file="content/example.md"}
{{</* code-toggle file=content/posts/my-first-post.md fm=true */>}}
title = 'My first post'
date = 2023-11-09T12:56:07-08:00
draft = false
{{</* /code-toggle */>}}
```

Place page parameters under the [`params`][] key, including taxonomy fields such as `tags`. Hugo also accepts page parameters at the top level of front matter, but do not show them there. At the top level, use only predefined fields. For example:

```md {file="content/example.md"}
{{</* code-toggle file=content/books/book-1.md fm=true */>}}
title = 'Book 1'
[params]
author = 'John Smith'
tags = ['fiction']
{{</* /code-toggle */>}}
```

## Callouts

Use callouts, also known as admonitions, to visually emphasize important information.

Use callouts sparingly. Before adding a callout, ask whether the information belongs in the surrounding prose. Do not use a callout to repeat information found elsewhere on the same page, and do not place two callouts next to each other.

Use one of these three callout types. The callout type is case-insensitive.

`note`
: Information that changes how something behaves, or that readers would otherwise miss.

`tip`
: Optional advice, such as a tool, a shortcut, or a better approach.

`warning`
: The risk of data loss, a security problem, a failed build, a deprecated feature, or output that is wrong or that changes from one build to the next without an error or warning.

```md {file="content/example.md"}
> [!NOTE]
> Hugo does not classify an HTTP response with status code 404 as an error.
```

> [!NOTE]
> Hugo does not classify an HTTP response with status code 404 as an error.

```md {file="content/example.md"}
> [!TIP]
> You can write and test your regular expression using regex101.com.
```

> [!TIP]
> You can write and test your regular expression using regex101.com.

```md {file="content/example.md"}
> [!WARNING]
> Setting `_merge` to `deep` removes the protection provided by the default merge strategy.
```

> [!WARNING]
> Setting `_merge` to `deep` removes the protection provided by the default merge strategy.

## Shared content

The `content/en/_common` directory contains Markdown snippets that appear on more than one page. Hugo does not render or publish these files as pages. Use the [`include`](#include) shortcode to insert a snippet into a page. When you update a snippet, the change appears on every page that includes it.

A small amount of repeated text is acceptable. Create a snippet only when keeping the copies consistent becomes a maintenance burden:

- If the repeated text is one or two sentences and appears on only two pages, repeat it. A short duplicate is easier to read and edit than an include.
- If the repeated text is three or more sentences, create a snippet. Treat a repeated table, list, or code example as long text.
- If the same text appears on three or more pages, create a snippet, regardless of its length.

Follow these conventions when you create a snippet:

- Begin each file with front matter that contains only the `params.comment` field, set to `Do not remove front matter.` Without front matter, Hugo treats content that begins with certain characters, such as a list item or a horizontal rule, as front matter, and the build fails or the content is lost. The comment reminds others not to remove front matter that looks empty. It also causes GitHub to display the front matter as a table. A YAML comment, such as `# Do not remove front matter.`, would display as a heading instead.
- Keep the directory flat. Do not create subdirectories.
- Name each file with its subject first, followed by a descriptor if needed, so that related snippets sort together. For example, `image-filter-apply.md`, `image-processing-spec.md`, and `image-reflection-functions.md`.
- Write content that makes sense on every page that includes it. Avoid phrases such as "this page" or "the example above" that depend on the surrounding content.
- Define the link references used by a snippet within the snippet itself.

This snippet contains a callout that several deployment pages share:

```md {file="content/en/_common/gitignore-public.md"}
---
params:
  comment: Do not remove front matter.
---

> [!NOTE]
> Do not commit the contents of the `public` directory to your repository. Hugo recreates this directory when you build your project.
```

Use the `include` shortcode to insert the snippet into a page. Specify the path relative to the `content` directory, including the leading slash and the file extension:

```md {file="content/example.md"}
{{%/* include "/_common/gitignore-public.md" */%}}
```

## Shortcodes

These shortcodes are commonly used throughout the documentation. Other shortcodes are available for specialized use.

### code-toggle

Use the `code-toggle` shortcode to display examples of project configuration, front matter, or data files. This shortcode takes these arguments:

`config`
: (`string`) The section of `hugo.Data.docs.config` to render.

`copy`
: (`bool`) Whether to display a copy-to-clipboard button. Default is `false`.

`datakey`
: (`string`) The section of `hugo.Data.docs` to render.

`file`
: (`string`) The file name to display above the rendered code. Omit the file extension for project configuration examples.

`fm`
: (`bool`) Whether to render the code as front matter. Default is `false`.

`skipHeader`
: (`bool`) Whether to omit top-level keys when rendering a section of `hugo.Data.docs.config`.

```md {file="content/example.md"}
{{</* code-toggle file=hugo copy=true */>}}
baseURL = 'https://example.org/'
locale = 'en-US'
title = 'My Site'
{{</* /code-toggle */>}}
```

### deprecated-in

Use the `deprecated-in` shortcode to indicate that a feature is deprecated. To render a badge, use a [self-closing](g) shortcode call:

```md {file="content/example.md"}
{{</* deprecated-in 0.144.0 /*/>}}
```

To render a callout instead, include details between the opening and closing tags:

```md {file="content/example.md"}
{{</* deprecated-in 0.144.0 */>}}
Use the [`hugo.IsServer`](/functions/hugo/isserver/) function instead.
{{</* /deprecated-in */>}}
```

The shortcode triggers a build warning if the specified version is older than a [predefined threshold][], based on differences in major and minor versions. This serves as a reminder to remove the shortcode call and the associated content.

When deprecating a feature that has its own page, also set the `expiryDate` in front matter to two years from the date of deprecation. Include a brief comment to explain the setting:

```yaml
expiryDate: 2028-03-03 # deprecated 2026-03-03 in v0.157.0
```

### eturl

Use the embedded template URL (`eturl`) shortcode to insert an absolute URL to the source code for an embedded template. The shortcode takes a single argument, the base file name of the template without the file extension.

```md {file="content/example.md"}
This is a link to the [embedded alias template][].

[embedded alias template]: <{{%/* eturl alias */%}}>
```

The `eturl` shortcode looks up URLs in `data/embedded_template_urls.toml`.

### glossary-term

Use the `glossary-term` shortcode to insert the definition of the given glossary term.

```md {file="content/example.md"}
{{%/* glossary-term scalar */%}}
```

### include

Use the `include` shortcode to include content from another page. Call this shortcode using pre-render notation, with the `{{%/* */%}}` delimiters.

```md {file="content/example.md"}
{{%/* include "/_common/content-format-table.md" */%}}
```

Follow the [shared content](#shared-content) guidelines to decide when and how to create a snippet in the `_common` directory.

### new-in

Use the `new-in` shortcode to indicate a new feature. To render a badge, use a [self-closing](g) shortcode call:

```md {file="content/example.md"}
{{</* new-in 0.144.0 /*/>}}
```

To render a callout instead, include details between the opening and closing tags:

```md {file="content/example.md"}
{{</* new-in 0.144.0 */>}}
This is a new feature.
{{</* /new-in */>}}
```

The shortcode triggers a build warning if the specified version is older than a predefined threshold, based on differences in major and minor versions. This serves as a reminder to remove the shortcode call.

On a function or method page, place the shortcode where the new feature is documented. If the entire function or method is new, place it on the first line of the page body, before the first heading. If an argument, option, or section is new, place it with that argument, option, or section.

## GitHub workflow

This section assumes that you have a working knowledge of Git and GitHub, and are comfortable working on the command line.

Use this workflow to create and submit pull requests.

Step 1
: Fork the [documentation repository][].

Step 2
: Clone your fork.

Step 3
: Create a new branch with a descriptive name that includes the corresponding issue number, if any:

  ```sh
  git checkout -b restructure-foo-page-99999
  ```

Step 4
: Make changes.

Step 5
: Run `hugo server` to preview your changes.

Step 6
: Commit your changes with a descriptive commit message:

  - Provide a summary on the first line, 50 characters or less, followed by a blank line.
    - Begin the summary with one of `content`, `theme`, `config`, `all`, or `misc`, followed by a colon, a space, and a brief description of the change beginning with a capital letter.
    - Use imperative present tense.
  - Optionally, provide a detailed description where each line is 72 characters or less, followed by a blank line.
  - Optionally, add one or more "Fixes", "Closes", or "Updates" keywords, each on its own line, referencing the [issues][] addressed by this change. Use "Updates" for partial work that should not close the issue. Do not end these lines with a period.

  For example:

  ```sh
  git commit -m "content: Restructure the taxonomy page

  This restructures the taxonomy page by splitting topics into logical
  sections, each with one or more examples.

  Fixes #9999
  Closes #9998"
  ```

Step 7
: Push the new branch to your fork of the documentation repository.

Step 8
: Visit the [documentation repository][] and create a pull request (PR).

Step 9
: Wait for a project maintainer to review your PR. The maintainer may request changes. After the maintainer merges your PR, you may delete your branch.

[ATX]: https://spec.commonmark.org/current/#atx-headings
[Basic English]: https://simple.wikipedia.org/wiki/Basic_English
[Glossary]: /quick-reference/glossary/
[Markdown attributes]: /content-management/markdown-attributes/
[`aliases`]: /content-management/front-matter/#aliases
[`fmt.Printf`]: /functions/fmt/printf/
[`layout`]: /content-management/front-matter/#layout
[`params`]: /content-management/front-matter/#parameters
[collapsed link references]: https://discourse.gohugo.io/t/55714
[data types page]: /quick-reference/data-types/#scalars
[developer documentation style guide]: https://developers.google.com/style
[documentation repository]: https://github.com/gohugoio/hugoDocs/
[fenced code blocks]: https://spec.commonmark.org/current/#fenced-code-blocks
[indented code blocks]: https://spec.commonmark.org/current/#indented-code-blocks
[inline links]: https://discourse.gohugo.io/t/55714
[issues]: https://github.com/gohugoio/hugoDocs/issues
[layout_method]: /methods/page/layout/
[list items]: https://spec.commonmark.org/current/#list-items
[list of fields]: /content-management/front-matter/#fields
[multidimensional content model]: /content-management/content-dimensions/
[parameters section]: /content-management/front-matter/#parameters
[predefined threshold]: https://github.com/gohugoio/hugoDocs/blob/master/layouts/_partials/layouts/blocks/feature-state.html
[project repository]: https://github.com/gohugoio/hugo
[raw HTML]: https://spec.commonmark.org/current/#raw-html
[related content]: /content-management/related-content/
[search settings]: /configuration/search/
[setext]: https://spec.commonmark.org/current/#setext-heading
[site parameters]: /configuration/params/
[template lookup order]: /templates/lookup-order/
