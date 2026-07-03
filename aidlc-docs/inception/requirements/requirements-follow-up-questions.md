# Requirements Follow-Up Questions

## Reason

The updated requirement answers define the primary use case as product review, require success messaging and a displayed feedback list, and request localStorage persistence plus delete and clear behavior. Two material decisions remain unresolved: captured fields and validation rules.

## Questions

Please answer these two items:

1. What fields should the form capture for a product review?

   A proposed minimal set is: reviewer name, product name, rating from 1 to 5, and review comment.

2. What validation rules should apply?

   A proposed minimal set is: all fields required, rating must be 1 to 5, reviewer/product names limited to 80 characters, review comment limited to 500 characters, and rendered feedback must be inserted safely without interpreting HTML.

## Already Captured Answers

- Target user/use case: product review.
- After submit: show both success message and stored feedback list.
- Management actions: delete individual feedback entries and clear all entries.
- Privacy/safety: avoid sensitive data fields.
- Acceptance criteria: feedback list displays, success message displays, feedback is stored in localStorage, feedback can be deleted, and all feedback can be cleared.
