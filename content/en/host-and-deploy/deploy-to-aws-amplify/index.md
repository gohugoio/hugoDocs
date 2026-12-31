---
title: Deploy to AWS Amplify
description: Deploy your project to AWS Amplify.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://aws.amazon.com/resources/create-account/) an AWS account.
1. [Log in](https://console.aws.amazon.com/) to your AWS account.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create an `amplify.yml` file in the root of your project, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

  ```yaml {file="amplify.yml" path="code/amplify.yml" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 2
: In the project configuration file in the root of your local Git repository, set the location of the image cache to the [`cacheDir`][] as shown below.

  {{< code-toggle file=hugo copy=true >}}
  [caches.images]
  dir = ':cacheDir/images'
  {{< /code-toggle >}}

  See [configure file caches][] for more information.

Step 3
: Commit and push the change to your GitHub repository.

  ```sh
  git add -A
  git commit -m "Create amplify.yml"
  git push
  ```

Step 4
: Log in to your AWS account, navigate to the [Amplify Console][], then press the  **Deploy an app** button.

Step 5
: Choose a source code provider, then press the **Next** button.

  ![screen capture](img/amplify-01.png)

Step 6
: Authorize AWS Amplify to access your GitHub account.

  ![screen capture](img/amplify-02.png)

Step 7
: Select your personal account or relevant organization.

  ![screen capture](img/amplify-03.png)

Step 8
: Authorize access to one or more repositories.

  ![screen capture](img/amplify-04.png)

Step 9
: Select a repository and branch, then press the **Next** button.

  ![screen capture](img/amplify-05.png)

Step 10
: On the "App settings" page, scroll to the bottom then press the **Next** button. Amplify reads the `amplify.yml` file you created in Steps 1-3 instead of using the values on this page.

Step 11
: On the "Review" page, scroll to the bottom then press the **Save and deploy** button.

Step 12
: When your site has finished deploying, press the **Visit deployed URL** button to view your published site.

  ![screen capture](img/amplify-06.png)

Step 13
: In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the URL of your published site as shown below, then commit and push the change to your GitHub repository. If you later add a custom domain, update this value.

  {{< code-toggle file=hugo >}}
  baseURL = 'https://main.d13cr6yynbh5u8.amplifyapp.com/'
  locale  = 'en-US'
  title   = 'Hosting Test - AWS Amplify'
  {{< /code-toggle >}}

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with AWS Amplify, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Amplify Console]: https://console.aws.amazon.com/amplify/apps
[Custom 404 page]: https://docs.aws.amazon.com/amplify/hosting/userguide/redirect-rewrite-examples.html
[Custom domain setup]: https://docs.aws.amazon.com/amplify/latest/userguide/custom-domains.html
[General documentation]: https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
