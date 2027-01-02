---
title: Deploy to Vercel
description: Deploy your project to Vercel.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://vercel.com/signup) a Vercel account.
1. [Log in](https://vercel.com/login) to your Vercel account.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create a `vercel.json` file in the root of your project.

  ```json {file="vercel.json" path="code/vercel.json" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 2
: Create a `build.sh` file in the root of your project, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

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
: In the upper right corner of the Vercel dashboard, press the **Add New** button and select "Project" from the drop down menu.

  ![screen capture](img/vercel-01.png)

Step 6
: Press the "Continue with GitHub" button.

  ![screen capture](img/vercel-02.png)

Step 7
: Press the **Authorize Vercel** button to allow the Vercel application to access your GitHub account.

  ![screen capture](img/vercel-03.png)

Step 8
: Press the **Install** button to install the Vercel application.

  ![screen capture](img/vercel-04.png)

Step 9
: Select the GitHub account where you want to install the Vercel application.

  ![screen capture](img/vercel-05.png)

Step 10
: Authorize the Vercel application to access all repositories or only select repositories, then press the **Install** button.

  ![screen capture](img/vercel-06.png)

  Your browser will be redirected to the Vercel dashboard.

Step 11
: Press the **Import** button to the right of the name of your GitHub repository.

  ![screen capture](img/vercel-07.png)

Step 12
: On the "New Project" page, leave the settings at their default values and press the **Deploy** button.

  ![screen capture](img/vercel-08.png)

Step 13
: When the deployment completes, press the **Continue to Dashboard** button at the bottom of the page.

  ![screen capture](img/vercel-09.png)

Step 14
: On the "Production Deployment" page, click on the link to your published site.

  ![screen capture](img/vercel-10.png)

Step 15
: In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the URL of your published site as shown below, then commit and push the change to your GitHub repository. If you later add a custom domain, update this value.

  {{< code-toggle file=hugo >}}
  baseURL = 'https://hosting-vercel-sable.vercel.app/'
  locale  = 'en-US'
  title   = 'Hosting Test - Vercel'
  {{< /code-toggle >}}

In the future, whenever you push a change from your local Git repository, Vercel will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Vercel, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://vercel.com/docs/routing/custom-404-pages
[Custom domain setup]: https://vercel.com/docs/domains/working-with-domains/add-a-domain
[General documentation]: https://vercel.com/docs
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
