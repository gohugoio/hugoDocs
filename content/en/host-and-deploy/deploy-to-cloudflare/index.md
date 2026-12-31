---
title: Deploy to Cloudflare
description: Deploy your project to Cloudflare.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://dash.cloudflare.com/sign-up) a Cloudflare account.
1. [Log in](https://dash.cloudflare.com/login) to your Cloudflare account.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create a `wrangler.jsonc` file in the root of your project.

  ```jsonc {file="wrangler.jsonc" path="code/wrangler.jsonc" copy=true}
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
: In the upper right corner of the Cloudflare [dashboard][], press the **Add** button and select "Workers" from the drop down menu.

  ![screen capture](img/cloudflare-01.png)

Step 6
: Verify your account if prompted.

  ![screen capture](img/cloudflare-02.png)

Step 7
: On the "Create a Worker" page, under the "Ship something new" heading, press the **Connect GitHub** button.

  ![screen capture](img/cloudflare-03.png)

Step 8
: Select the GitHub account where you want to install the Cloudflare Workers and Pages application.

  ![screen capture](img/cloudflare-04.png)

Step 9
: Authorize the Cloudflare Workers and Pages application to access all repositories or only select repositories, then press the **Install & Authorize** button.

  ![screen capture](img/cloudflare-05.png)

Step 10
: On the "Create a Worker" page, under the "Select a repository" heading, select the repository to deploy, then press the **Next** button.

  ![screen capture](img/cloudflare-06.png)

Step 11
: On the "Create a Worker" page, under the "Set up your application" heading, perform the following steps:

  1. Provide a **Project name**.
  1. Leave the **Build command** blank and ensure the **Deploy command** is `npx wrangler deploy`.
  1. Expand the **Advanced settings** panel.
  1. In the **Variable name** field, enter `SKIP_DEPENDENCY_INSTALL`.
  1. In the **Variable value** field, enter `true`.
  1. Press the **Deploy** button.

Step 12
: Wait for the site to build and deploy, then press the **Visit** button in the upper left corner of your screen.

  ![screen capture](img/cloudflare-07.png)

Step 13
: In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the URL of your published site as shown below, then commit and push the change to your GitHub repository. If you later add a custom domain, update this value.

  {{< code-toggle file=hugo >}}
  baseURL = 'https://hosting-cloudflare-worker.joe-mooring.workers.dev/'
  locale  = 'en-US'
  title   = 'Hosting Test - Cloudflare'
  {{< /code-toggle >}}

In the future, whenever you push a change from your local Git repository, Cloudflare will rebuild and deploy your site.

## Build cache

The build script shown in [Step 2](#step-2) sets Hugo's [`cacheDir`][] to the path required by Cloudflare's build cache, which is disabled by default. To enable the Cloudflare build cache, you must complete two steps.

First, your project must have both a `package.json` and `package-lock.json` file in the project root. If you have only a package.json file, run `npm install` to create the corresponding `package-lock.json` file. If your project does not require any Node.js packages, create both files by running `npm init -y && npm install`.

Second, you must enable the build cache in your project dashboard.

1. Navigate to Workers & Pages Overview on the [dashboard][].
1. Find your Workers project.
1. Go to **Settings** > **Build** > **Build cache**.
1. Press the **Enable** button.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Cloudflare Workers, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/#custom-404-pages
[Custom domain setup]: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
[General documentation]: https://developers.cloudflare.com/workers/
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[dashboard]: https://dash.cloudflare.com/
[remote]: https://git-scm.com/docs/git-remote
