---
title: Deploy to Codeberg Pages
description: Deploy your project to Codeberg Pages.
---

Use these instructions to enable continuous deployment from a Codeberg repository to Codeberg Pages.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://codeberg.org/user/sign_up) a Codeberg account.
1. [Log in](https://codeberg.org/user/login) to your Codeberg account.
1. [Create](https://codeberg.org/repo/create) a Codeberg repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your Codeberg repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your Codeberg repository.

## Procedure

Step 1
: Visit your Codeberg repository. Go to **Settings** > **Units** > **Overview**. Enable **Actions** and press the **Save Settings** button.

  ![screen capture](img/cb-pages-01.png)

Step 2
: Create a `hugo.yaml` file in the `.forgejo/workflows` directory, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

  ```yaml {file=".forgejo/workflows/hugo.yaml" path="code/hugo.yaml" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 3
: In the project configuration file in the root of your local Git repository, set the location of the image cache to the [`cacheDir`][] as shown below.

  {{< code-toggle file=hugo copy=true >}}
  [caches.images]
  dir = ':cacheDir/images'
  {{< /code-toggle >}}

  See [configure file caches][] for more information.

Step 4
: Commit the changes to your local Git repository and push to your Codeberg repository.

Step 5
: From Codeberg's main menu, choose **Actions**. You will see something like this:

  ![screen capture](img/cb-pages-02.png)

Step 6
: When Codeberg has finished building and deploying your site, the color of the status indicator will change to green.

  ![screen capture](img/cb-pages-03.png)

Step 7
: Click on the commit message as shown above. Under the "Print base URL" step, you will see a link to your live site.

  ![screen capture](img/cb-pages-04.png)

In the future, whenever you push a change from your local Git repository, Codeberg Pages will rebuild and deploy your site.

## Base URL

Codeberg Pages site URLs take one of three forms:

Site type|URL|Notes
:--|:--|:--
Project site|`https://owner.codeberg.page/repo/`|Default; no workflow changes needed
User/organization site|`https://owner.codeberg.page/`|Repository must be named `pages`
Custom domain|`https://custom-domain.org/`|Requires additional workflow changes; see below

The `HUGO_BASEURL` environment variable in the example workflow targets a project site, automatically computing the URL from the repository owner's username and repository name. For other configurations, adjust the workflow as described below.

For a user/organization site, set `HUGO_BASEURL` to:

```text
https://${{ forgejo.event.repository.owner.username }}.codeberg.page/
```

For a custom domain, set `HUGO_BASEURL` to:

```text
https://custom-domain.org/
```

And add the `server` parameter to the Deploy step:

```yaml
with:
  site: ${{ env.HUGO_BASEURL }}
  server: codeberg.page
  token: ${{ forgejo.token }}
  source: public/
```

See the [Codeberg documentation][] for more information.

## Choosing a runner

Codeberg offers three [hosted runners][], each with a corresponding `-lazy` variant that may have longer queue times but helps balance load on shared infrastructure. The example workflow above uses `codeberg-small` for these reasons:

Runner|Notes
:--|:--
`codeberg-tiny`|The 2-minute maximum runtime is insufficient for image processing. Hugo caches processed images, but the initial run to prime that cache can exceed this limit.
`codeberg-small`|A reasonable middle ground for projects with a moderate amount of image processing. Queue times can exceed 30 minutes under heavy load. If your deployment is not time-sensitive, consider using `codeberg-small-lazy` instead.
`codeberg-medium`|Demand for these runners is high, making queue times impractical for routine deployments.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Codeberg Pages, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Codeberg documentation]: https://docs.codeberg.org/codeberg-pages/forgejo-actions/
[Custom 404 page]: https://docs.codeberg.org/codeberg-pages/advanced-usage/#custom-error-page-for-404s
[Custom domain setup]: https://docs.codeberg.org/codeberg-pages/using-custom-domain/
[General documentation]: https://docs.codeberg.org/codeberg-pages/
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[hosted runners]: https://codeberg.org/actions/meta#available-runners
[remote]: https://git-scm.com/docs/git-remote
