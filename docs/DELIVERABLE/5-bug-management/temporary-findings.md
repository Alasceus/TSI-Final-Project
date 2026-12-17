# Temporary Findings

A waiting list for everything that went wrong during testing, without a cause or a severity. When all tests are done, each finding is
checked and reported as a GitHub Issue (decision D-001, bug tracking), and this file is deleted.

| Found in | Tester | Expected | What happened |
|---|---|---|---|
| S1-UF1-TC-4 | WRP | A field with only spaces is refused | Accepted |
| S2-UB4-TC-5 | BAW | An amount of `-1` is refused | Accepted by the server; the recipe page blocks it |
| S3-UB2-TC-3 | BAW | `1 can (400 g) tomatoes`: food "tomatoes" | Food "(400 g) tomatoes" |
| S3-UB2-TC-4 | BAW | `1 (400 g) can tomatoes`: unit "can", food "tomatoes" | Unit "(400", food "g) can tomatoes" |
| S3-UB2-TC-5 | BAW | `1 cup butter (cold) (cubed)`: food "butter" | Food "butter (cold)" |
| S3-API1-TC-2 | JPK | `1 can (400 g) tomatoes`: unit and food are separate | Food "(400 g) tomatoes", but the script passes |
| S3-API1-TC-3 | JPK | The parsed ingredients are saved (200) | Error 500; not yet run in Postman |
| S3-API1, whole script | JPK | Uses its own test recipe | Uses the first recipe it finds |
| S3-PLW1 | JCE | The parser's first page announces the review | It said "No ingredients to review", then asked for one; seen twice |
