---
title: Deploy to Render
description: Deploy your project to Render.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://dashboard.render.com/register) a Render account.
1. [Log in](https://dashboard.render.com/login) to your Render account.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create a `render.yaml` file in the root of your project, adjusting the tool versions and [build time zone](#build-time-zone) as needed. Set `name` to the name of your project, and set `repo` to the URL of your GitHub repository.

  ```yaml {file="render.yaml" path="code/render.yaml" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 2
: Create a `build.sh` file in the root of your project.

  ```sh {file="build.sh" path="code/build.sh" copy=true}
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
: On the Render [dashboard][], press the **Add new** button and select "Blueprint" from the drop-down menu.

  ![screen capture](img/render-01.png)

Step 6
: Press the **GitHub** button to connect to your GitHub account.

  ![screen capture](img/render-02.png)

Step 7
: Press the **Authorize Render** button to allow the Render application to access your GitHub account.

  ![screen capture](img/render-03.png)

Step 8
: Select the GitHub account where you want to install the Render application.

  ![screen capture](img/render-04.png)

Step 9
: Authorize the Render application to access all repositories or only select repositories, then press the **Install** button.

  ![screen capture](img/render-05.png)

Step 10
: On the "Create a new Blueprint Instance in My Workspace" page, press the **Connect** button to the right of the name of your GitHub repository.

  ![screen capture](img/render-06.png)

Step 11
: Enter a unique name for your Blueprint, then press the **Deploy Blueprint** button at the bottom of the page.

  ![screen capture](img/render-07.png)

Step 12
: Wait for the site to build and deploy, then click on the "Resources" link on the left side of the page.

  ![screen capture](img/render-08.png)

Step 13
: Click on the link to the static site resource.

  ![screen capture](img/render-09.png)

Step 14
: Click on the link to your published site.

  ![screen capture](img/render-10.png)

Step 15
: In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the URL of your published site as shown below, then commit and push the change to your GitHub repository. If you later add a custom domain, update this value.

  {{< code-toggle file=hugo >}}
  baseURL = 'https://hosting-render-pboz.onrender.com/'
  locale  = 'en-US'
  title   = 'Hosting Test - Render'
  {{< /code-toggle >}}

In the future, whenever you push a change from your local Git repository, Render will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Render, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]

[Custom domain setup]: https://render.com/docs/custom-domains
[General documentation]: https://render.com/docs/static-sites
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[dashboard]: https://dashboard.render.com/
[remote]: https://git-scm.com/docs/git-remote
