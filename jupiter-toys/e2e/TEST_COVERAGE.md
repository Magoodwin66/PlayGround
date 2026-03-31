# E2E Test Coverage

This document summarizes every automated test currently implemented under `jupiter-toys/e2e/test`.

## Home Tests

### `Jupiter Toys home page › verifies the home page title`

- Spec file: `test/home.spec.ts`
- Workflow:
  - Opens the Jupiter Toys home page.
  - Waits for the page object to load.
  - Reads the browser title.
- Assertions:
  - The page title is `Jupiter Toys`.

## Purchase Workflow Tests

### `Jupiter Toys purchase workflows › calculates cart subtotals and total for a multi-item purchase`

- Spec file: `test/purchase.spec.ts`
- Workflow:
  - Opens the shop page.
  - Adds `Stuffed Frog`, `Fluffy Bunny`, and `Valentine Bear` in configured quantities.
  - Navigates to the cart.
  - Reviews each cart row and the cart total.
- Assertions:
  - Each product row exists in the cart.
  - Each row shows the expected unit price.
  - Each row shows the expected quantity.
  - Each row shows the expected subtotal.
  - The cart total matches the expected overall value.

### `Jupiter Toys purchase workflows › shows required field validation on checkout before submitting an order`

- Spec file: `test/purchase.spec.ts`
- Workflow:
  - Opens the checkout page directly.
  - Attempts to submit the order with all required inputs empty.
- Assertions:
  - Required checkout fields are marked invalid.
  - The required field validation state is shown for forename, email, address, card type, and card number.

### `Jupiter Toys purchase workflows › submits a successful order for items added to the cart`

- Spec file: `test/purchase.spec.ts`
- Workflow:
  - Opens the shop page.
  - Adds `Stuffed Frog` and `Fluffy Bunny` to the cart.
  - Opens the cart and continues to checkout.
  - Fills the required checkout details.
  - Submits the order.
- Assertions:
  - The cart total before checkout is `20.98`.
  - The processing state completes.
  - A successful order confirmation message is displayed.
  - The generated order number is displayed.

## Contact Form Tests

### `Jupiter Toys contact form › loads from navigation and shows the contact form fields`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the home page.
  - Navigates to the Contact page using the top navigation.
  - Loads the contact form.
- Assertions:
  - The contact page intro text is visible.
  - The contact form is visible.
  - The `forename`, `surname`, `email`, `telephone`, and `message` fields are visible.

### `Jupiter Toys contact form › shows required validation errors and blocks submit when mandatory fields are empty`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Starts Playwright tracing.
  - Submits the form with all required fields empty.
  - Captures a screenshot and trace artifact.
- Assertions:
  - Validation messages appear for `Forename is required`, `Email is required`, and `Message is required`.
  - Required fields are marked invalid.
  - The form remains on the contact page and success confirmation is not shown.

### `Jupiter Toys contact form › submits successfully with only required fields populated`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Starts Playwright tracing.
  - Fills only the required fields: forename, email, and message.
  - Submits the form.
  - Captures a screenshot and trace artifact.
  - Uses the `Back` link to return to the form.
- Assertions:
  - A success confirmation message is shown.
  - After returning, the form is visible again.
  - The key form fields are cleared after the successful submission flow.

### `Jupiter Toys contact form › shows validation when email is not in a valid format`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Enters a valid forename and message.
  - Enters an invalid email value such as `not-an-email`.
  - Submits the form.
- Assertions:
  - The `Please enter a valid email` validation message is displayed.
  - The email field is marked invalid.
  - The form submit is blocked and no success confirmation is shown.

### `Jupiter Toys contact form › accepts long forename and surname values without truncation`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Enters very long strings into the forename and surname fields.
- Assertions:
  - The forename value remains at length `300`.
  - The surname value remains at length `300`.
  - No truncation is applied by the UI for those inputs.

### `Jupiter Toys contact form › flags telephone input when non-numeric characters are entered`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Enters a telephone value containing alphabetic and special characters.
  - Moves focus away from the field to trigger validation.
- Assertions:
  - The telephone validation message is displayed.
  - The telephone field is marked invalid.

### `Jupiter Toys contact form › accepts a large message body and still submits successfully`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Enters a valid forename and email.
  - Enters a large message body of `5000` characters.
  - Submits the form.
- Assertions:
  - The message value remains at length `5000`.
  - The form still submits successfully.
  - A success confirmation message is displayed.

### `Jupiter Toys contact form › exposes labels for every contact form field`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Checks the rendered labels for every contact input.
- Assertions:
  - `forename` has an associated label.
  - `surname` has an associated label.
  - `email` has an associated label.
  - `telephone` has an associated label.
  - `message` has an associated label.

### `Jupiter Toys contact form › handles duplicate submit attempts without leaving the form in a broken state`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - Opens the Contact page.
  - Fills the required contact fields with valid data.
  - Performs a double-submit action.
- Assertions:
  - The success confirmation still appears.
  - The page does not remain in a broken or invalid submission state.

### `Jupiter Toys contact form › documents that network-failure simulation is unsupported for this client-side submit flow`

- Spec file: `test/contact.spec.ts`
- Workflow:
  - This test is intentionally skipped.
  - It documents a known limitation in the application design.
- Assertions:
  - No runtime assertion is executed.
  - The skipped note records that the contact submit flow is client-side only, so there is no outbound request to intercept for a true network-failure scenario.
