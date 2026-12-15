---
title: AddDate
description: Returns the given time.Time value plus the given number of years, months, and days.
keywords: []
params:
  functions_and_methods:
    returnType: time.Time
    signatures: [TIME.AddDate YEARS MONTHS DAYS]
---

## Usage

The `AddDate` method on a [`time.Time`][] value returns the given time plus the given number of `YEARS`, `MONTHS`, and `DAYS`. To subtract, pass negative numbers. To add a [duration](g), such as a number of hours, use the [`Add`][] method.

If the resulting day does not exist in the resulting month, the method normalizes the result by carrying the extra days into the next month. For example, adding one month to January 31 produces February 31, which the method normalizes to March 3 in 2023 or to March 2 in 2024, a leap year.

## Examples

```go-html-template
{{ $t := time "2022-01-01" }}

{{ $t.AddDate 0 0 1 | dateFormat "2006-01-02" }} → 2022-01-02
{{ $t.AddDate 0 1 1 | dateFormat "2006-01-02" }} → 2022-02-02
{{ $t.AddDate 1 1 1 | dateFormat "2006-01-02" }} → 2023-02-02
{{ $t.AddDate -1 -1 -1 | dateFormat "2006-01-02" }} → 2020-11-30
```

Normalizing a day that does not exist in the resulting month:

```go-html-template
{{ $t := time "2023-01-31" }}
{{ $t.AddDate 0 1 0 | dateFormat "2006-01-02" }} → 2023-03-03

{{ $t := time "2024-01-31" }}
{{ $t.AddDate 0 1 0 | dateFormat "2006-01-02" }} → 2024-03-02

{{ $t := time "2024-02-29" }}
{{ $t.AddDate 1 0 0 | dateFormat "2006-01-02" }} → 2025-03-01
```

[`Add`]: /methods/time/add/
[`time.Time`]: /quick-reference/data-types/#dates-and-times
