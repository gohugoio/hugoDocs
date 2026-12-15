---
title: Sub
description: Returns the duration computed by subtracting TIME2 from TIME1.
keywords: []
params:
  functions_and_methods:
    returnType: time.Duration
    signatures: [TIME1.Sub TIME2]
---

## Usage

The `Sub` method on a [`time.Time`][] value returns the [duration](g) computed by subtracting `TIME2` from `TIME1`. If `TIME2` is after `TIME1`, the duration is negative. Use the [duration methods][] to express the result in a given unit, such as hours.

## Examples

```go-html-template
{{ $t1 := time "2023-01-27T23:44:58-08:00" }}
{{ $t2 := time "2023-01-26T22:34:38-08:00" }}

{{ $t1.Sub $t2 }} → 25h10m20s
{{ $t2.Sub $t1 }} → -25h10m20s
```

Expressing the duration in hours:

```go-html-template
{{ $t1 := time "2023-01-27T23:44:58-08:00" }}
{{ $t2 := time "2023-01-26T22:34:38-08:00" }}

{{ ($t1.Sub $t2).Hours }} → 25.17222222222222
```

[`time.Time`]: /quick-reference/data-types/#dates-and-times
[duration methods]: /methods/duration/
