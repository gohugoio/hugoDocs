---
title: Deploy to Firebase
description: Deploy your project to Firebase.
---

Use these instructions to enable continuous deployment from a GitHub repository. The same general steps apply for other Git providers such as GitLab or Bitbucket.

{{% include "/_common/gitignore-public.md" %}}

## Prerequisites

Complete the following tasks before continuing:

1. [Create](https://accounts.google.com/) a Google account.
1. [Log in](https://accounts.google.com/) to your Google account.
1. [Create](https://github.com/signup) a GitHub account.
1. [Log in](https://github.com/login) to your GitHub account.
1. [Create](https://github.com/new) a GitHub repository for your project.
1. [Create](https://git-scm.com/docs/git-init) a local Git repository for your project with a [remote][] reference to your GitHub repository.
1. Create a Hugo project within your local Git repository and test it with the `hugo server` command.
1. Commit the changes to your local Git repository and push to your GitHub repository.

## Procedure

Step 1
: Create a Firebase project.

  1. Visit the [Firebase console][].

  1. Click **Get started by setting up a Firebase project**.

      ![screen capture](img/firebase-01.png)

  1. Enter your project name and, if your Google account is associated with a Google Workspace or Cloud Identity organization, select a parent resource. Then press the **Continue** button.

      ![screen capture](img/firebase-02.png)

  1. Disable Gemini for this project, then press the **Continue** button.

      ![screen capture](img/firebase-03.png)

  1. Disable Google Analytics for this project, then press the **Create project** button.

      ![screen capture](img/firebase-04.png)

  1. When your Firebase project is ready, press the **Continue** button.

      ![screen capture](img/firebase-05.png)

  1. From the sidebar menu, choose **Settings** > **General** and note the Project ID. You will need the Project ID later in this procedure.

      ![screen capture](img/firebase-06.png)

  1. From the sidebar menu, choose **Settings** > **Service accounts**. At the bottom of the page, press the **Generate new private key** button, then press the **Generate key** button.

        ![screen capture](img/firebase-07.png)

  1. Download the generated JSON file to any location outside of your project directory.

Step 2
: Add the private key to GitHub Secrets.

  1. Go to your GitHub repository.
  1. Navigate to **Settings** > **Secrets and variables** > **Actions**.
  1. Click the **New repository secret** button.
  1. Enter `FIREBASE_SERVICE_ACCOUNT_KEY` for the Name.
  1. Paste the contents of the downloaded JSON file into the Secret field.
  1. Press the **Add secret** button.
  1. Delete the downloaded JSON file.

Step 3
: Create a `hugo.yaml` file in the `.github/workflows` directory, adjusting the tool versions and [build time zone](#build-time-zone) as needed. Set the `FIREBASE_PROJECT_ID` to the Project ID that you noted earlier in this procedure.

  ```yaml {file=".github/workflows/hugo.yaml" path="code/hugo.yaml" copy=true}
  # Content inserted from the page or global resource in the path attribute.
  ```

Step 4
: In the project configuration file in the root of your local Git repository, set the [`baseURL`][] to the assigned URL as shown below. The assigned URL is composed of the Project ID that you noted earlier in this procedure, followed by the `web.app` domain name.

  {{< code-toggle file=hugo >}}
  baseURL = 'https://hosting-firebase-17fe0.web.app/'
  locale  = 'en-US'
  title   = 'Hosting Test - Firebase'
  {{< /code-toggle >}}

Step 5
: In the project configuration file in the root of your local Git repository, set the location of the image cache to the [`cacheDir`][] as shown below.

  {{< code-toggle file=hugo copy=true >}}
  [caches.images]
  dir = ':cacheDir/images'
  {{< /code-toggle >}}

  See [configure file caches][] for more information.

Step 6
: Commit the changes to your local Git repository and push to your GitHub repository.

Step 7
: From GitHub's main menu, choose **Actions**. You will see something like this:

  ![screen capture](img/firebase-08.png)

Step 8
: When GitHub has finished building and deploying your site, the color of the status indicator will change to green.

  ![screen capture](img/firebase-09.png)

In the future, whenever you push a change from your local Git repository, GitHub will rebuild and deploy your site.

## Build time zone

{{% include "/_common/build-time-zone.md" %}}

## Related resources

For more information on hosting and managing your site with Firebase Hosting, consult the official documentation:

- [General documentation][]
- [Custom domain setup][]
- [Custom 404 page][]

[Custom 404 page]: https://firebase.google.com/docs/hosting/full-config#404
[Custom domain setup]: https://firebase.google.com/docs/hosting/custom-domain
[Firebase console]: https://console.firebase.google.com/
[General documentation]: https://firebase.google.com/docs/hosting
[`baseURL`]: /configuration/all/#baseurl
[`cacheDir`]: /configuration/all/#cachedir
[configure file caches]: /configuration/caches/
[remote]: https://git-scm.com/docs/git-remote
