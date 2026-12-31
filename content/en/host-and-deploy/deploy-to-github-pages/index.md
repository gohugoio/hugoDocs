---
title: Deploy to GitHub Pages
description: Deploy your project to GitHub Pages.
---

Use these instructions to enable continuous deployment from a GitHub repository to GitHub Pages.

{{% include "/_common/gitignore-public.md" %}}

## Types of sites

There are three types of GitHub Pages sites: project, user, and organization. Project sites are connected to a specific project hosted on GitHub. User and organization sites are connected to a specific account on GitHub.com.

See the [GitHub Pages documentation][] to understand the requirements for repository ownership and naming.

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Visit your GitHub repository. From the main menu choose **Settings** > **Pages**. In the center of your screen you will see this:

  ![screen capture](img/gh-pages-01.png)

  Change the **Source** to `GitHub Actions`. The change is immediate; you do not have to press a Save button.

  ![screen capture](img/gh-pages-02.png)

Step 2
: Create a `hugo.yaml` file in the `.github/workflows` directory, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

  ```yaml {file=".github/workflows/hugo.yaml" path="code/hugo.yaml" copy=true}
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
: Commit the changes to your local Git repository and push to your GitHub repository.

Step 5
: From GitHub's main menu, choose **Actions**. You will see something like this:

  ![screen capture](img/gh-pages-03.png)

Step 6
: When GitHub has finished building and deploying your site, the color of the status indicator will change to green.

  ![screen capture](img/gh-pages-04.png)

Step 7
: Click on the commit message as shown above. Under the deploy step, you will see a link to your live site.

  ![screen capture](img/gh-pages-05.png)

In the future, whenever you push a change from your local Git repository, GitHub Pages will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with GitHub Pages, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site
[Custom domain setup]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
[General documentation]: https://docs.github.com/en/pages
[GitHub Pages documentation]: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#types-of-github-pages-sites
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
