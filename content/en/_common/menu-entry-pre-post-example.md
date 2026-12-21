---
params:
  comment: Do not remove front matter.
---

This example uses the following project configuration, which enables [emoji shortcodes][] and adds an emoji shortcode before and after each menu entry:

{{< code-toggle file=hugo >}}
enableEmoji = true

[[menus.main]]
name = 'About'
pageRef = '/about'
post = ':point_left:'
pre = ':point_right:'
weight = 10

[[menus.main]]
name = 'Contact'
pageRef = '/contact'
post = ':arrow_left:'
pre = ':arrow_right:'
weight = 20
{{< /code-toggle >}}

This template renders each entry, passing the `pre` and `post` properties to the [`transform.Markdownify`][] function to render the emoji shortcodes:

```go-html-template
<ul>
  {{ range site.Menus.main }}
    <li>
      {{ .Pre | markdownify }}
      <a href="{{ .URL }}">{{ .Name }}</a>
      {{ .Post | markdownify }}
    </li>
  {{ end }}
</ul>
```

Hugo renders this to:

```html
<ul>
  <li>
    &#x1f449;
    <a href="/about/">About</a>
    &#x1f448;
  </li>
  <li>
    &#x27a1;&#xfe0f;
    <a href="/contact/">Contact</a>
    &#x2b05;&#xfe0f;
  </li>
</ul>
```

[`transform.Markdownify`]: /functions/transform/markdownify/
[emoji shortcodes]: /quick-reference/emojis/
