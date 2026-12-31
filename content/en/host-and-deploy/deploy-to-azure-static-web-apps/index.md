---
title: Deploy to Azure Static Web Apps
description: Deploy your project to Azure Static Web Apps.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://signup.live.com/) a Microsoft account.
1. [Create](https://azure.microsoft.com/free/) an Azure account.
1. [Log in](https://portal.azure.com/) to the Azure Portal.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create an Azure Static Web App.

  1. Go to [Static Web Apps][] in the Azure Portal.
  1. Press the **Create** button.

      ![screen capture](img/azure-01.png)

  1. Under **Project details**, select your Subscription and choose or create a Resource Group.

      ![screen capture](img/azure-02.png)

  1. Under **Static Web App details**, enter a Name for your site.

      ![screen capture](img/azure-03.png)

  1. Under **Hosting plan**, select **Free**.

      ![screen capture](img/azure-04.png)

  1. Under **Deployment details**, select **Other** as the deployment source, then press the **Review + create** button. This allows deployment using a GitHub Actions token without auto-generating default workflow files.

      ![screen capture](img/azure-05.png)

  1. Wait for the validation to complete, then press the **Create** button.

      ![screen capture](img/azure-06.png)

  1. Once the deployment is complete, press the **Go to resource** button.

      ![screen capture](img/azure-07.png)

  1. Copy the assigned URL to your clipboard.

      ![screen capture](img/azure-08.png)

  1. In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the assigned URL as shown below.

      {{< code-toggle file=hugo >}}
      baseURL = 'https://salmon-desert-04c512910.4.azurestaticapps.net/'
      locale  = 'en-US'
      title   = 'Hosting Test - Azure'
      {{< /code-toggle >}}

  1. Click the **Manage deployment token** link at the top of the page, and copy the deployment token to your clipboard.

      ![screen capture](img/azure-09.png)

Step 2
: Add the deployment token to GitHub Secrets.

  1. Go to your GitHub repository.
  1. Navigate to **Settings** > **Secrets and variables** > **Actions**.
  1. Click the **New repository secret** button.
  1. Enter `AZURE_STATIC_WEB_APPS_API_TOKEN` for the Name.
  1. Paste the deployment token into the Secret field.
  1. Press the **Add secret** button.

Step 3
: Create a `hugo.yaml` file in the `.github/workflows` directory, adjusting the tool versions and [build time zone](#build-time-zone) as needed.

  ```yaml {file=".github/workflows/hugo.yaml" path="code/hugo.yaml" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 4
: In the project configuration file in the root of your local Git repository, set the location of the image cache to the [`cacheDir`][] as shown below.

  {{< code-toggle file=hugo copy=true >}}
  [caches.images]
  dir = ':cacheDir/images'
  {{< /code-toggle >}}

  See [configure file caches][] for more information.

Step 5
: Commit the changes to your local Git repository and push to your GitHub repository.

Step 6
: From GitHub's main menu, choose **Actions**. You will see something like this:

  ![screen capture](img/azure-10.png)

Step 7
: When GitHub has finished building and deploying your site, the color of the status indicator will change to green.

  ![screen capture](img/azure-11.png)

In the future, whenever you push a change from your local Git repository, GitHub will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Azure Static Web Apps, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://learn.microsoft.com/en-us/azure/static-web-apps/configuration#response-overrides
[Custom domain setup]: https://learn.microsoft.com/en-us/azure/static-web-apps/custom-domain-external
[General documentation]: https://learn.microsoft.com/en-us/azure/static-web-apps/overview
[Static Web Apps]: https://portal.azure.com/#browse/Microsoft.Web%2FStaticSites
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
