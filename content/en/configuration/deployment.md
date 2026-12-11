---
title: Configure deployment
linkTitle: Deployment
description: Configure deployments to Amazon S3, Azure Blob Storage, or Google Cloud Storage.
keywords: []
---

## Usage

The `deployment` key controls how the `hugo deploy` command deploys your site to Amazon S3, Azure Blob Storage, or Google Cloud Storage. This configuration is only relevant when running `hugo deploy`, as described in [deploy with Hugo][].

## Settings

This is the default configuration:

{{< code-toggle config=deployment />}}

`confirm`
: (`bool`) Whether to prompt for confirmation before deploying. Default is `false`.

`dryRun`
: (`bool`) Whether to simulate the deployment without any remote changes. Default is `false`.

`force`
: (`bool`) Whether to re-upload all files. Default is `false`.

`invalidateCDN`
: (`bool`) Whether to invalidate the CDN cache listed in the deployment target. Default is `true`.

`maxDeletes`
: (`int`) The maximum number of files to delete, or `-1` to disable. Default is `256`.

`order`
: (`[]string`) An ordered slice of [regular expressions](g) that determines upload priority (left to right). Files not matching any expression are uploaded last in an arbitrary order.

`target`
: (`string`) The target deployment [`name`](#name). Default is the first target.

`workers`
: (`int`) The number of concurrent workers to use when uploading files. Default is `10`.

### Targets

Use the `targets` key to define a slice of deployment targets, such as "staging" or "production". Each target accepts these settings:

`cloudFrontDistributionID`
: (`string`) The CloudFront Distribution ID, applicable if you are using the Amazon Web Services CloudFront CDN. Hugo invalidates the CDN when deploying this target.

`exclude`
: (`string`) A [glob pattern](g) matching files to exclude when deploying to this target. Local files failing the include/exclude filters are not uploaded, and remote files failing these filters are not deleted.

`googleCloudCDNOrigin`
: (`string`) The Google Cloud project and CDN origin to invalidate when deploying this target, specified as `<project>/<origin>`.

`include`
: (`string`) A [glob pattern](g) matching files to include when deploying to this target. Local files failing the include/exclude filters are not uploaded, and remote files failing these filters are not deleted.

`name`
: (`string`) An arbitrary name for this target.

`stripIndexHTML`
: (`bool`) Whether to map files named `<dir>/index.html` to `<dir>` on the remote (except for the root `index.html`). This is useful for key-value cloud storage, such as Amazon S3, Google Cloud Storage, and Azure Blob Storage, to align canonical URLs with object keys. Default is `false`.

`url`
: (`string`) The [destination URL](#destination-urls) for deployment.

### Matchers

Use the `matchers` key to define a slice of matchers, each applying settings to files whose paths match the given pattern. Each matcher accepts these settings:

`cacheControl`
: (`string`) The caching attributes to use when serving the blob, as defined by the [`Cache-Control`][] HTTP header.

`contentEncoding`
: (`string`) The encoding used for the blob's content, if any, as defined by the [`Content-Encoding`][] HTTP header.

`contentType`
: (`string`) The media type of the blob being written, as defined by the [`Content-Type`][] HTTP header.

`force`
: (`bool`) Whether to re-upload matching files. Useful when other route-determined metadata, such as `contentType`, has changed. Default is `false`.

`gzip`
: (`bool`) Whether to gzip matching files before upload. When `true`, Hugo sets the content encoding to `gzip`, overriding the [`contentEncoding`](#contentencoding) setting. Default is `false`.

`pattern`
: (`string`) A [regular expression](g) used to match paths. Paths are converted to use forward slashes (`/`) before matching.

## Destination URLs

Set the [`url`](#url) of each target to a URL in one of these formats:

Service|URL example
:--|:--
Amazon Simple Storage Service (S3)|`s3://my-bucket?region=us-west-1`
Azure Blob Storage|`azblob://my-container?storage_account=my-account`
Google Cloud Storage (GCS)|`gs://my-bucket`

With Google Cloud Storage you can target a subdirectory:

```text
gs://my-bucket?prefix=a/subdirectory
```

You can also deploy to storage servers compatible with Amazon S3 such as:

- [Ceph][]
- [MinIO][]
- [SeaweedFS][]

For example, the `url` for a MinIO deployment target might resemble this:

```text
s3://my-bucket?endpoint=https://my.minio.instance&awssdk=v2&use_path_style=true&disable_https=false
```

## Examples

This example defines production and staging targets, and applies cache and compression settings to matching files:

{{< code-toggle file=hugo >}}
[deployment]
  order = ['.jpg$', '.gif$']
  [[deployment.matchers]]
    cacheControl = 'max-age=31536000, no-transform, public'
    gzip = true
    pattern = '^.+\.(js|css|svg|ttf)$'
  [[deployment.matchers]]
    cacheControl = 'max-age=31536000, no-transform, public'
    gzip = false
    pattern = '^.+\.(png|jpg)$'
  [[deployment.matchers]]
    contentType = 'application/xml'
    gzip = true
    pattern = '^sitemap\.xml$'
  [[deployment.matchers]]
    gzip = true
    pattern = '^.+\.(html|xml|json)$'
  [[deployment.targets]]
    url = 's3://my_production_bucket?region=us-west-1'
    cloudFrontDistributionID = 'E1234567890ABCDEF0'
    exclude = '**.{heic,psd}'
    name = 'production'
  [[deployment.targets]]
    url = 's3://my_staging_bucket?region=us-west-1'
    exclude = '**.{heic,psd}'
    name = 'staging'
{{< /code-toggle >}}

[Ceph]: https://ceph.com/
[MinIO]: https://www.minio.io/
[SeaweedFS]: https://github.com/chrislusf/seaweedfs
[`Cache-Control`]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control
[`Content-Encoding`]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding
[`Content-Type`]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type
[deploy with Hugo]: /host-and-deploy/deploy-with-hugo/
