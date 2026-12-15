# AGENTS.md

Zoneless is an open-source, Stripe-compatible payments platform that uses USDC on Solana. Platforms like marketplaces can self-host their own instance.

This is an Nx monorepo with an Angular frontend (dashboard, checkout, connected-account onboarding, and docs), an Express API, and the Node, Python and PHP SDKs in [`sdks`](sdks).

Public product docs live in [`apps/docs`](apps/docs). Serve them with `npx nx serve docs`. Edit the TypeScript page trees, not generated Markdown.

## Design

The API, object shapes, webhook events, and dashboard flows should match Stripe. Before you build or change a feature, read what Stripe's documentation says of it: the [API reference](https://docs.stripe.com/api) for an endpoint, and the guides at [docs.stripe.com](https://docs.stripe.com) for how the feature behaves and what a person sees. Follow its structure, its behaviour and its names for things, in the API and in the dashboard. Write the words yourself: do not copy Stripe's text. Zoneless uses USDC, Solana wallets, and crypto instead of cards and bank accounts.

Prefer existing patterns in this repo over new ones. Do not add a dependency unless the work cannot be done with what is already here.

## Decisions

Do not stop to ask what Stripe's behaviour, this file or the code can settle. Do what Stripe does, and where you had to choose, choose, and say what you chose in the pull request.

These are settled, for a platform that hosts itself and for one on Zoneless Cloud:

- Money leaves a platform's wallet only in a transaction the platform has signed. Zoneless never holds a platform's funds, nor a key or an approval that could move them.
- So where Stripe sends money at once, the API creates the object in the status Stripe has for one that is waiting, builds the transaction for the platform to sign, and takes it back signed to broadcast. Copy [refunds](apps/api/src/modules/Refund.ts), with the helpers `processBatch` and `processAll` in each SDK, which find what waits, build, sign and broadcast, and take and return the same for every resource.
- The amount is taken from the platform's balance when the object is created, and put back if it fails or is cancelled. Totals count it, and its events are sent, from then. Until it is sent, its USDC is still in the wallet, so `GetBalanceDetails` in [`Balance.ts`](apps/api/src/modules/Balance.ts) has to count it, or a sync gives the amount back.
- A signed transaction is checked before it is sent to pay what it was built to pay, with `VerifySignedTransfers`. The object has succeeded only once that transaction lands, and failed only once it no longer can. While the network does not say, it is neither, and nothing goes back on the balance.
- The platform pays the network fee, in SOL, and it is not taken from the amount.
- Money that goes back to a customer goes to the wallet that paid.
- Payments are in USDC on Solana. Do not add another token, network or currency.

Ask before you change what an endpoint that exists answers to a request it accepts today, add a service someone has to run or pay for, or go against a rule above. You need not ask to refuse a value that Stripe refuses too, in the feature you are building: show the refusal in a conformance test, and mark the pull request as breaking. Ask once, with what you would do, and carry on with what does not depend on the answer.

## Building a feature

The page on [Stripe parity](https://docs.zoneless.com/stripe-parity) lists every feature of Stripe, how much of it Zoneless has, and a score. It is the list of what is left to build, and a feature is done when the page says so. Build one in this order; the sections below say how each step is done.

1. **Pick it from the page.** A feature of the API has a name, such as Refunds. One outside the API has an `id`, such as `payments.refunds.refund-part-of-a-payment`, and names in `docs` the page of Stripe's documentation that describes it. Name it in the issue and in the pull request, and take one feature, or one part of one, for a pull request. Where a person can do it in Stripe's dashboard, the feature is not done until they can do it in ours: build that too, or say first in the pull request that it is missing.
2. **Write what Stripe does as tests.** Put [conformance tests](#conformance-with-stripe) of the behaviour in the folder of the feature, and run them against Stripe's test mode. A test that fails there is wrong: change it until it passes. Then run them against the API with `npx nx e2e api-e2e`, and write with `Gap` in place of `it` each one the API fails, for the reason you expect. What the API does already stays an `it`. Skip the run against the API when it has none of the feature's endpoints, since every test fails.
3. **Build it** until the same tests pass against the API, and change each `Gap` to `it`. Declare the endpoints and fields in the [spec](#openapi-spec). Add a parameter in the pull request that acts on it, not before.
4. **Run every `generate` command**, in this order: `npx nx run openapi:generate` for the spec, `npx nx run node-sdk:generate`, `npx nx run python-sdk:generate` and `npx nx run php-sdk:generate` for the SDKs, `npx nx run docs:generate-reference` for the reference, then `npx nx run api-e2e:conformance-stripe` and `npx nx run docs:generate-parity` for the parity page.
5. **Change what is written by hand.** Take out of the [parity catalogue](libs/openapi/src/lib/ParityCatalog.ts) the `gaps` you closed. For what a person can now see or do without code, change the status of its features [outside the API](#parity-page). A change to the API alone can make a note there untrue: search the notes for the parameter or the object you changed.
6. **Run the checks, then open the pull request.** CI runs `npm run format:check`, `npx nx run-many --target=lint --all`, `npx nx run-many --target=test --all`, `npx nx run python-sdk:check`, `npx nx run php-sdk:check`, and `npx nx e2e api-e2e` twice, the second time with `E2E_FORM_BODIES=true`. Run them first. CI builds every project as well: when you change a template of the dashboard or a shared type, run `npx nx run web:build:development`, since no test reads the templates. The tests fail if an SDK, the reference or the page is behind the code, or if a conformance test has not passed against Stripe as it is now.

You will find things that are wrong and are no part of what you are building. Do not fix them in the same pull request, and do not leave one with a note in the description as its only record, which is lost once the pull request merges. Where the API differs from Stripe, add a `Gap` test of the difference, which puts it on the parity page. Open an issue for anything else. Then link each under "Found along the way" in the description. One that could be used against a deployment is never written in public, in an issue, a pull request or a commit message. If the fix is small, make it in a pull request of its own that says what changes and not how it could be used. Otherwise report it in private with the command in [SECURITY.md](SECURITY.md#from-the-command-line). If you can do neither, tell the person you are working for, and write it nowhere.

The run against Stripe needs a test-mode key. Any Stripe account has one, and an account costs nothing. If you cannot use one, write the tests all the same, write no record for them, and say in the pull request that the tests have not run against Stripe. The docs tests fail until a maintainer runs them. The tests of connected accounts also need Connect switched on in that Stripe account, and Accounts v1 support allowed under its API policies.

## Code

- Write DRY TypeScript that matches the existing formatting, folder structure, and code structure
- PascalCase for function names, camelCase for variables (SDK resource methods follow Stripe's naming)
- Prefer `const` over `let`; use `async`/`await`
- Standalone Angular components with signals for state
- Zod for API request validation
- Refuse a request with `AppError.From`, which takes an entry of `ERRORS` in [`Errors.ts`](apps/api/src/utils/Errors.ts), then a message of its own if the entry's does not say enough, then Stripe's `code` where Stripe has one
- Load an object a request names with its module's `GetOwned` method, as in `customerModule.GetOwnedCustomer(id, platformAccountId)`, which refuses one that is missing and one that is another's as not found
- Add a new module to [`Modules.ts`](apps/api/src/Modules.ts), which builds each one once
- Unit tests of the API are in [`apps/api/src/__tests__`](apps/api/src/__tests__), a file for each module
- Reuse styles from the styles folder
- Remove unused code
- When you build a feature, take out what stood in for it in the same pull request: a parameter that is read and discarded with `void`, the `TODO` beside it, and the sentence in the `gaps` of the parity catalogue
- Comments only where the code cannot say it clearly

## Changes

Keep diffs small and focused. Add tests for behaviour you change. Do not produce one large untested patch.

To run one file of tests, name it after the project: `npx nx test api Payout.spec`, or `npx nx e2e api-e2e list-cursors.spec`. Do not select tests with `--testPathPattern`: it is ignored, and every test runs. A run that finds no tests fails.

When you change how money moves (checkout, balances, transfers, payouts), run `npx nx e2e api-e2e` and extend [`apps/api-e2e`](apps/api-e2e) to cover the new behaviour.

The API reads a request body as JSON or as a form, the way Stripe's clients send theirs. A form's values are text, and [`ValidateRequest`](apps/api/src/middleware/ValidateRequest.ts) turns them into what the route's schema says they are, so give a route that reads a body a schema. It reads the parameters of a DELETE from the query string too, where Stripe's clients put them. CI runs the end-to-end tests a second time with every body sent as a form: `E2E_FORM_BODIES=true npx nx e2e api-e2e`.

An empty value unsets a field, as on Stripe. Mark a request field that can be unset `.nullable()` in its schema: the API then reads an empty string for it as null, in a form and in JSON, and the module writes null, or an empty list where the object's list cannot be null. An update merges `metadata` into what the object has: write it with `MergeMetadata` from [`Util.ts`](apps/api/src/modules/Util.ts), which keeps the keys that are not given and removes one given an empty value.

When you change a public API, update the docs and every SDK in the same PR.

Human process, PR size, and how to pick work are in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Conformance with Stripe

[`apps/api-e2e/src/conformance`](apps/api-e2e/src/conformance) holds tests of behaviour Zoneless shares with Stripe. Each is written with Stripe's own client, from `ConformanceClient`, and has to pass twice: against the API, in the end-to-end run, and against Stripe's test mode, which shows the test says something true of Stripe.

Put a test there only when it describes what Stripe does too. A test of what Zoneless alone has, such as wallets, signing a payout, a test helper or an extension, stays in [`src/api`](apps/api-e2e/src/api) and is never run against Stripe. Keep one test of a behaviour: when a test here covers what a test in `src/api` checks, take the one in `src/api` out.

A test goes in the folder of its feature on the page on Stripe parity: `invoices` for Invoices, `checkout-sessions` for Checkout Sessions. Give it one level of `describe`, and word each title so that the two read as a sentence, since the page shows them as one: `An invoice item created for a draft invoice` and `adds its amount to what the invoice is due`. The folder is the name the [parity catalogue](libs/openapi/src/lib/ParityCatalog.ts) gives the feature, in lowercase with a hyphen between its words, and the docs tests fail for a folder that is no feature's.

After you add or change a test in that folder, run `npx nx run api-e2e:conformance-stripe`, then `npx nx run docs:generate-parity`. The first runs the tests against Stripe and writes which passed, the text they had, and the endpoints and parameters they gave, to a record beside each test, such as `trial.stripe.json` for `trial.spec.ts`; do not edit those files. To run some of the tests and not all, name their folders or files, with a space between them: `CONFORMANCE_TESTS="customers prices" npx nx run api-e2e:conformance-stripe`. A test that is not run keeps its record. The page counts a parameter as checked when a test that passes against Stripe has given it, and works its score out from that: for each endpoint of Stripe, those that do not apply too, half for the share of Stripe's parameters the API takes and half for the share of those that are checked. So a test raises the score by giving an endpoint the parameters that matter to what it checks. The docs tests fail for a test that has not passed against Stripe since it last changed. A change to its layout or to a comment does not count, and nor does a `Gap` that becomes an `it`. The run needs a test-mode key of Stripe as `STRIPE_TEST_KEY`, in the shell or in `apps/api-e2e/.env`, which git ignores, and it refuses a live key. If a test fails against Stripe, the test is wrong: change it, not the API. Do not store what Stripe returns. Where Stripe's documentation does not say what it does, find out from its test mode: write the test with what you expect and let the run correct it, or run a test you then delete with its record. Check what a request returns where you can, since an object read again just after it changed can still be as it was. Give `limit: 100` when you look for an event among those of a whole run, and send no more than ten requests at once. Stripe keeps what a run archives, so where it wants a value no other object has, such as the ID of a product or a lookup key, end the value with `Date.now()`. A test states what should be true, and both sides are checked against it. Use `CURRENCY` for a currency, which is not the same on the two. Where the two rightly differ, leave the difference out of the test and check what is true of both: Stripe enters a card payment in the balance as a `charge`, and a payment from a wallet is a `payment`.

Start a test of what follows a payment from `Pay`, from `Subscribe` for a subscription whose first payment has been taken, or from `Refund` for a refund that has been sent. All are beside `ConformanceClient`. The two sides take a payment in different ways, Stripe from a test card and the API through a Checkout Session that its test mode completes, so the helpers pay on each, and what they send is not counted as checked. `Fund` gives the platform a balance it can spend, and `ConnectedAccount` an account that has not been onboarded. Read with `Eventually` what Stripe fills in a moment after a request, such as the balance transaction of a charge. When a file of tests ends, a run against Stripe deletes the customers it created there and archives the products.

Write a test of what the API does not do yet with `Gap` in place of `it`. It has to pass against Stripe and fail against the API, and the page lists it as a difference. When you carry the behaviour out, the end-to-end run fails to tell you: change `Gap` to `it`, and run `npx nx run docs:generate-parity`. The record of the run against Stripe stands, since a `Gap` is an `it` there. Record a difference from Stripe as a `Gap`, not as a sentence. A sentence in the `gaps` of the [parity catalogue](libs/openapi/src/lib/ParityCatalog.ts) is only for a difference no test can show against Stripe, and it names the reason, one of `PARITY_GAP_REASONS` in [`Parity.ts`](libs/openapi/src/lib/Parity.ts): it shows on the page a buyer pays on, or as time passes, or in an email, for example. The page prints the reason with the sentence. If none of the reasons is true of a difference, a test can show it. Take a sentence out when a test covers it.

## OpenAPI spec

[`libs/openapi/openapi.json`](libs/openapi/openapi.json) is generated. Do not edit it by hand. Requests come from the Zod schemas in [`libs/shared-schemas`](libs/shared-schemas), responses from the types in [`libs/shared-types`](libs/shared-types), and endpoints from [`libs/openapi/src/lib/operations`](libs/openapi/src/lib/operations).

Field descriptions live in the source: `.describe()` on Zod fields and JSDoc on shared types. Every request and response field in the spec needs one; the tests fail otherwise. List schemas take their paging and `created` parameters from [`ListSchema.ts`](libs/shared-schemas/src/lib/ListSchema.ts). Use [`MetadataSchema`](libs/shared-schemas/src/lib/MetadataSchema.ts) for `metadata` and [`AddressSchema.ts`](libs/shared-schemas/src/lib/AddressSchema.ts) for addresses and shipping details. Mark fields Stripe does not have with a `@zoneless_extension` JSDoc tag on shared types, or `'x-zoneless-extension': true` in `.meta()` on Zod fields. Mark one value of an enum that Stripe does not have with a `@zoneless_extension_value name` tag, or `'x-zoneless-extension-values': ['name']` in `.meta()`. On shared types, tag a whole number with `@integer` and a Unix timestamp with `@timestamp`, since TypeScript has one number type. Describe the values of an enum with `'x-enumDescriptions'` in `.meta()`, or with a `@value name description` tag for each on a shared type. When a request field is required only in some cases, say when with `'x-zoneless-required'` in `.meta()`, for example `'Required unless product_data is provided'`.

When you change a route, schema, or type for a resource declared in `operations`, update its operations and run `npx nx run openapi:generate`. Not every resource is declared yet; copy [`customers.ts`](libs/openapi/src/lib/operations/customers.ts) to add one, and list it in [`Operations.spec.ts`](libs/openapi/src/lib/operations/Operations.spec.ts). Routes that exist only for the dashboard go in that file's `internal` list instead of the spec. A route file with no endpoint in the spec goes in its `UNDECLARED_ROUTE_FILES`. Set `extension: true` on an operation Stripe does not have. Set `connectedAccount` on an operation whose route reads the `Zoneless-Account` header. The API reads `Stripe-Account` as another name for that header, and the spec declares it beside it. Every request that reads or writes an object takes `expand`: merge [`ExpandableSchema`](libs/shared-schemas/src/lib/ExpandableSchema.ts) into the schema of an operation that has one, and an operation that declares no schema is given it. The API applies the parameter to every response in [`ExpandResponses`](apps/api/src/middleware/ExpandResponses.ts) and refuses a field that cannot be expanded before the route runs, so a route does nothing for it. Name the fields of an object that can be expanded with `RegisterExpansions`, a nested one by its path, as in `transfer_data.destination`. A field that holds the ID of an object an account other than the platform can own takes its expansion from [`ReferenceExpansions`](apps/api/src/modules/ReferenceExpansions.ts), which gives an account only what it could retrieve. Type such a field as the ID or the object, and read it with `IdOf` or `ExpandableId`. List a query parameter in `bracketArrays` when its route reads `name[]=a&name[]=b` rather than a comma-separated value. Set `idempotent: false` on a POST route mounted outside the idempotency middleware. Where Stripe serves an endpoint at a second path, as it does the people of an account at `/people`, name the pair in [`AlternativePaths.ts`](libs/shared-types/src/lib/AlternativePaths.ts): the API then answers at both, and the spec declares both.

When you add an event type, describe it in [`Webhooks.ts`](libs/openapi/src/lib/Webhooks.ts) with the type it carries in `data.object`. Give it `extension: true` if Stripe does not send it. Declare an event of Stripe's that Zoneless has no cause to send as well, and say so in its description: a webhook endpoint that names an event we do not declare is refused.

Which error an SDK raises for a response is declared once, in [`SdkErrors.ts`](libs/openapi/src/lib/SdkErrors.ts). The spec carries it, each SDK's generator writes it into that SDK, and the page on errors lists it. Change it there, then run every `generate` command.

To see where the API differs from Stripe, run `npx nx run openapi:compare-stripe`. It writes a report to `dist/openapi/stripe-parity.md`.

## Node SDK

[`sdks/node`](sdks/node) has the shape of Stripe's Node SDK: `subscriptions.create()`, `checkout.sessions.create()`, `accounts.createPerson()`. Its resource classes are generated from the OpenAPI spec into [`src/generated`](sdks/node/src/generated); do not edit files that start with `// File generated from the OpenAPI spec`. Every method takes its IDs, then its parameters, then the options of the request. Return types come from `@zoneless/shared-types`, and request types are the `*Input` aliases in `Inputs.ts`, expanded from `@zoneless/shared-schemas`.

After changing the spec, run `npx nx run node-sdk:generate`. `npx nx test node-sdk` fails when the generated files are out of date. It also calls the method of every operation in the spec and checks the request it sends. `npx nx e2e api-e2e` runs the SDK against the API in [`node-sdk.spec.ts`](apps/api-e2e/src/api/node-sdk.spec.ts).

The tests also make each call through Stripe's own SDK, a dev dependency, and compare the two requests, so a method name or an argument order Stripe does not have fails them. They compare the errors the two SDKs throw for the same response as well. An endpoint flagged as an extension in the spec is left out.

What the spec has no place for is written by hand in [`src/resources`](sdks/node/src/resources): a class there with the name of a generated one extends it, as [`Payouts.ts`](sdks/node/src/resources/Payouts.ts) does with the helpers that sign a batch. The HTTP client, the paging of lists, the error classes, the webhook verifier and the `Zoneless` class are hand-written too.

Docs Node snippets are generated from the same method names, so they match the SDK.

## Python SDK

[`sdks/python`](sdks/python) has the same shape as Stripe's Python SDK, so that a Stripe integration switches by changing its import and client constructor. Its services, parameter types and resource classes are generated from the OpenAPI spec; do not edit files that start with `# File generated from the OpenAPI spec`. It covers every operation in the spec. What a service has beyond its endpoints is written by hand in a class the generated service inherits, as [`_payout_service_helpers.py`](sdks/python/zoneless/_payout_service_helpers.py) is for the helpers that sign a batch; they need the `solana` extra.

After changing the spec, run `npx nx run python-sdk:generate`, then `npx nx run python-sdk:check`. CI runs the check, so a spec change that is not followed by `generate` fails there. `npx nx e2e api-e2e` also runs [`sdks/python/e2e`](sdks/python/e2e) against the API. The tests compare the SDK against Stripe's own, so a name or signature Stripe does not have fails them. If the API is meant to differ from Stripe's there, flag the field as an extension in the spec, or add it to [`known_differences.py`](sdks/python/tests/known_differences.py). Setup is in the [README](sdks/python/README.md). To release the SDK to PyPI, change `VERSION` in [`_version.py`](sdks/python/zoneless/_version.py); the Publish workflow publishes a version that is not on PyPI yet.

## PHP SDK

[`sdks/php`](sdks/php) has the same shape as Stripe's PHP SDK: `$client->customers->all()`, `$client->accounts->createPerson()`, `\Zoneless\Checkout\Session`, `\Zoneless\Exception\InvalidRequestException`. Its services and resource classes are generated from the OpenAPI spec; do not edit files that start with `// File generated from the OpenAPI spec`. It covers every operation in the spec. The client, the requests, the objects, the exceptions and the webhook verifier are written by hand. So is what a service has beyond its endpoints: a trait named for the service, which the generated class uses, as [`PayoutServiceTrait.php`](sdks/php/lib/Service/PayoutServiceTrait.php) is for the helpers that sign a batch. They sign the transactions of [`payout-signing.json`](sdks/node/src/__tests__/fixtures/payout-signing.json) into the same bytes as the Node SDK.

After changing the spec, run `npx nx run php-sdk:generate`, then `npx nx run php-sdk:check`. CI runs the check. `npx nx e2e api-e2e` also runs [`sdks/php/e2e`](sdks/php/e2e) against the API, on a machine that has PHP. The tests call every method and compare its request with the spec, and compare the library with Stripe's own, a dev dependency: a method, an argument or an exception Stripe does not have fails them. An endpoint flagged as an extension in the spec is left out. The check needs PHP and Composer; the [README](sdks/php/README.md) says how to run it in Docker without them. Composer installs the SDK from [zonelessdev/zoneless-php](https://github.com/zonelessdev/zoneless-php), a mirror of `sdks/php` that the Publish PHP SDK workflow pushes to: do not commit there. To release the SDK, change `VERSION` in [`Zoneless.php`](sdks/php/lib/Zoneless.php); the workflow tags a version the mirror has no tag for, and Packagist reads the tag.

## API docs

Document every public endpoint for the resource that exists in [`apps/api/src/routes`](apps/api/src/routes). Open the matching [Stripe API reference](https://docs.stripe.com/api) page and follow its structure (object, endpoints, parameters, examples). The route, Zod schema in [`libs/shared-schemas`](libs/shared-schemas), and type in [`libs/shared-types`](libs/shared-types) decide which fields exist — do not invent card or bank objects.

The reference pages are generated from the OpenAPI spec into [`data/generated`](apps/docs/src/app/pages/docs/data/generated). Do not edit those files. Change the spec's sources, then run `npx nx run openapi:generate` and `npx nx run docs:generate-reference`. What the spec cannot work out is written beside it: an operation's `notes`, `example`, `returns` and `stripeDocsUrl` in [`operations`](libs/openapi/src/lib/operations), and the resource's description, notes and sample object in [`resources`](libs/openapi/src/lib/resources). The generator writes the cURL, Node, Python and PHP examples from the one `example`. A second paragraph in a field's description, or a `@remarks` tag on a shared type, becomes a note under the field. Which attributes a page shows before "More attributes" is set in [`reference-layout.ts`](apps/docs/scripts/reference-layout.ts), which also holds the sections about SDK helpers that are added to a page, and the fields a page shows of an object that has many it leaves out. The page that lists the types of events comes from [`Webhooks.ts`](libs/openapi/src/lib/Webhooks.ts).

To add the pages of a new resource:

1. Declare its operations (see [OpenAPI spec](#openapi-spec)), each with an `example`, `returns` and `stripeDocsUrl`
2. Add `libs/openapi/src/lib/resources/<resource>.ts` with its description and a sample object typed as the shared type, and list it in [`resources/index.ts`](libs/openapi/src/lib/resources/index.ts). Copy [`customers.ts`](libs/openapi/src/lib/resources/customers.ts)
3. Run the two generate commands
4. Re-export the generated file from [`data/index.ts`](apps/docs/src/app/pages/docs/data/index.ts), add its subsection to the appropriate API section in [`data/connect.ts`](apps/docs/src/app/pages/docs/data/connect.ts), and map the slug in [`docs-catalog.ts`](apps/docs/src/app/pages/docs/docs-catalog.ts)

Guides are written by hand, in [`data`](apps/docs/src/app/pages/docs/data). Copy a similar one. Do not write by hand a guide's example that is one request to the API: declare it in [`guide-examples.ts`](apps/docs/scripts/guide-examples.ts), run `npx nx run docs:generate-reference`, and give the code block `tabs: GUIDE_EXAMPLES['its-name']`. The generator then writes it in cURL and for every SDK.

Keep copy close to Stripe, but not identical. Shorten wordy Stripe prose. Write as Zoneless, not as a Stripe comparison. Mention Stripe rarely.

A page marks a field required, nullable or expandable where the schema or type says so. A field the API can expand is typed as the ID or the object, as in `string | Customer | null`. A field Stripe does not have is flagged in the spec, and its description is prefixed with "Zoneless extension:" on the page. Give an endpoint Stripe does not have a `Zoneless extension:` note.

A Node or PHP example calls the method that SDK has for the operation, and a test fails if the SDK lacks it. Use different timestamps, names, and IDs than Stripe's samples.

## Parity page

The docs page on [Stripe parity](apps/docs/src/app/pages/docs/data/stripe-parity.ts) lists every feature of Stripe's API, of its v1 and v2 versions, and how much of it Zoneless has. Its data is generated from the same comparison into [`data/parity`](apps/docs/src/app/pages/docs/data/parity); do not edit that file. [`ParityCatalog.ts`](libs/openapi/src/lib/ParityCatalog.ts) names the features, the endpoints each is made of, and which Zoneless will not have. The comparison sees what an endpoint takes and returns, not what the API does with it. What the API does differently is shown by the [conformance tests](#conformance-with-stripe), and the catalogue lists as a feature's `gaps`, a sentence each, the differences no test can show against Stripe. When you add or remove an endpoint, change the catalogue if a feature gains one, and run `npx nx run docs:generate-parity`; the docs tests fail when the page is behind the spec or the catalogue. When that file conflicts with `main`, merge `main` and run the command again: do not settle the conflict by hand. When you carry out what a gap describes, take its sentence out. Do not add a parameter or a field that nothing acts on. The command compares with the commit of Stripe's spec named in [`stripe-spec.ts`](libs/openapi/scripts/stripe-spec.ts), which it downloads once, so the page does not change with the day it is generated. To compare with a later one, change the commit there and run the command. Give it `--args="--refresh"` to compare with Stripe's latest, which is not for a page you commit. The Deploy Docs workflow runs it with `--refresh` before it builds, so the published page is compared with Stripe's latest spec at each deploy.

The same page lists what Stripe offers outside its API: what a person does or sees in the dashboard, on a hosted page or in an email. No spec lists these, so they are written by hand in [`data/parity/product`](apps/docs/src/app/pages/docs/data/parity/product), a file for each area, drawn up from Stripe's documentation and its dashboard. Each feature has an `id`, a status and, where Zoneless has part of it, a note of what it has and lacks. When you build something a person sees or does without code, such as a screen, a setting, an email or a part of a hosted page, find its feature there and change its status and note; add the feature if it is not there. Change a status to supported in the pull request that builds the feature, and put a screenshot of it in the description.

Call a feature by its `id` in an issue, a pull request and a test, as in `invoicing.invoice-editor.automatic-draft-saving`. An `id` is the area, the group and the feature, in lowercase words. Never change one, even when the name of the feature or of its group changes, and give a feature you add one of its own. A feature Zoneless lacks, or has part of, lists in `needs` the capabilities it waits on, the most essential first: each is the `id` of an entry in [`capabilities.ts`](apps/docs/src/app/pages/docs/data/parity/product/capabilities.ts), such as `email` or `pdf`, and the page counts how many features each would bring. Take `needs` out of a feature when you mark it supported, and take a capability out of the `needs` of the features that still wait on others once it is built. The page fetches these files when it is shown, so they are no part of what every docs page loads: import them only from [`product-parity.ts`](apps/docs/src/app/components/product-parity/product-parity.ts) and from scripts.

## Commits and pull requests

- Commit messages and PR titles use [Conventional Commits](./CONTRIBUTING.md#commit-messages), for example `feat: add payout failure webhook`. The PR title becomes the squash commit on `main`.
- Fill out the PR template. In the description, say what changed and why in a sentence or two. Leave out how you did it and the choices you made along the way.

## This file

Add a sentence here only for what an agent cannot learn from the code, or from a check that fails, at the moment it needs it. Before you add one, try a lint rule or a test whose failure says what to do, then a comment on the function. Write a rule that holds from now on, not a record of what a pull request changed. When a rule you add makes an older sentence untrue or unneeded, change or remove that sentence in the same pull request.
