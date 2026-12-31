---
title: Deploy to GitLab Pages
description: Deploy your project to GitLab Pages.
---

Use these instructions to enable continuous deployment from a GitLab repository to GitLab Pages.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://gitlab.com/users/sign_up) a GitLab account.
1. [Log in](https://gitlab.com/users/sign_in) to your GitLab account.
1. [Create](https://gitlab.com/projects/new) a GitLab repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitLab repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitLab repository.

## Base URL

The `build.sh` script sets the base URL to the value of the `CI_PAGES_URL` variable, overriding the [`baseURL`][] in your project configuration. If you use a custom domain, remove the `--baseURL` flag from the script and set `baseURL` in your project configuration to your custom domain.

## Procedure

Step 1
: Create a `.gitlab-ci.yml` file in the root of your project, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

  ```yaml {file=".gitlab-ci.yml" path="code/gitlab-ci.yml" copy=true}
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
: Commit the changes to your local Git repository and push to your GitLab repository.

Step 5
: From your GitLab repository, navigate to **Build** > **Pipelines** to follow the CI pipeline building your page.

Step 6
: When the pipeline has passed, your new website is available at `https://<YourUsername>.gitlab.io/<your-hugo-site>/`.

In the future, whenever you push a change from your local Git repository, GitLab Pages will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with GitLab Pages, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://docs.gitlab.com/user/project/pages/introduction/#custom-error-codes-pages
[Custom domain setup]: https://docs.gitlab.com/user/project/pages/custom_domains_ssl_tls_certification/
[General documentation]: https://docs.gitlab.com/user/project/pages/
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
