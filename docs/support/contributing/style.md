---
nav: Style guide
description: Rules and guidelines to be followed when writing documentation for the SDK.
---

# Documentation Style Guide

This documentation aims to follow the [Google Developer Documentation Style Guide][google_style]. This style is not strictly enforced, but should be deferred to when options are being debated.


## Writing prose

Write for developers who are learning the SDK. Explain what a feature does, when to use it, and what the reader should do next. Follow these patterns.


### Lead with the purpose and explain the outcome

Start with what the feature helps the reader or user do. When an instruction names a field or method, say what it is for in the same sentence. Either lead with the goal ("To do X, set `field`") or lead with the action and finish with the purpose ("Set `field` to do X"). Don't describe a field's type or shape without saying what it enables.

!!! success "Yes"

    To let users create a task from a document, mark the formula as an action by setting `isAction` to `true`.

    Set `isAction` to `true` to mark the formula as an action that creates, updates, or deletes data.

!!! failure "No"

    Set `isAction` to `true`. The field accepts a boolean value.


### Address the reader directly

Use "you" for the developer reading the docs, such as when giving instructions or describing what they can build. Refer to the people who use the connector or agent as "the user" or "users," and don't switch between the two for the same person.

!!! success "Yes"

    If you want users to enter their own endpoint URL, set `requiresEndpointUrl` to `true`.

!!! failure "No"

    If you set `requiresEndpointUrl` to `true`, you can enter your own endpoint URL.


### Use clear, natural language

Prefer active, present-tense sentences and concrete verbs. Write in a natural, approachable voice, and avoid clipped or robotic phrasing.

!!! success "Yes"

    When you upload the plugin, Superhuman hosts the agent and runs it for you.

    Go shows a citation that users can open in their browser.

!!! failure "No"

    Upon upload of the plugin, hosting and execution of the agent are handled by Superhuman.

    A citation is displayed, and opening of it in a browser is possible.


### Keep prose concise and scannable

Give each paragraph one main idea. Use lists for choices or parallel guidance, and tables when readers need to compare options.

!!! success "Yes"

    You can build a plugin in the browser or on your local machine.

    - In the browser, use Pack Studio without installing tools.
    - On your local machine, use your preferred editor and version control.

!!! failure "No"

    Pack Studio lets you build in a browser without installing tools, while local development lets you use your preferred editor and version control. Both options support testing before upload. Choose based on whether you prefer a quick setup or your existing local workflow.


### Connect related ideas with bridge language

When ideas are related, make the connection clear with words such as "because," "so," or "for example." Within a paragraph, do not use dashes, colons, or semicolons to imply the connection, and do not split related ideas into separate, disconnected sentences.

!!! success "Yes"

    Because actions can create records, Go asks the user to confirm an action before it runs.

!!! failure "No"

    Actions can create records. The user confirms the action before it runs.

    Actions can create records—the user confirms them before they run.


### Format list items with labels and descriptions

Use bulleted lists for related choices or parallel guidance. When list items have a short label, make it bold and follow it with a spaced hyphen (` - `) and a brief description.

!!! success "Yes"

    - **Rewrites** - Suggest replacement text for the user to apply.
    - **Comments** - Add context or a recommendation without changing the text.

!!! failure "No"

    - Rewrites suggest replacement text for the user to apply.
    - Comments add context or a recommendation without changing the text.


### Write action-oriented headings in sentence case

For a task, start the heading with a verb in the imperative that describes what the reader can do. For a concept, use a noun phrase. Avoid starting a heading with an "-ing" verb, because it translates inconsistently, unless the word is a name such as "Billing". Use sentence case, and capitalize only the first word and proper nouns.

!!! success "Yes"

    #### Customize the chat experience

!!! failure "No"

    #### Customizing the chat experience

    #### Chat Experience Customization


## Example code

To ensure a consistent experience for readers, the following style rules should be followed when writing example code. Many of these rules are enforced automatically by the linter for samples in the `documentation` directory, but small snippets of code inline in markdown files must be checked manually.

These style rules have been written to optimize the experience for novice developers and those new to JavaScript. The language has many advanced features and alternative syntaxes, but they often sacrifice readability for compactness. The decisions in this style guide will therefore differ from what's traditionally selected by engineering teams.


### Use a single SDK import

Import the entire SDK into a single variable named `sdk` instead of using multiple, narrow imports.

!!! success "Yes"

    ```ts
    import * as sdk from "@superhuman/plugins-sdk";
    ```

!!! failure "No"

    ```ts
    import {makeFormula} from '@superhuman/plugins-sdk';
    import {makeParameter} from '@superhuman/plugins-sdk';
    ```

Having all usages of the SDK prefixed with `sdk.{something}` makes it easier to distinguish what's part of the SDK and what's not. It also makes it easier to copy and paste code from other places without having to worry about adding imports.


### Use double quotes

Use double quotes whenever possible.

!!! success "Yes"

    ```ts
    description: "A Hello World example.",
    ```

!!! failure "No"

    ```ts
    description: 'A Hello World example.',
    description: `A Hello World example.`,
    ```

Double quotes are required for JSON and often shown in example responses, and so it makes sense to standardize on them.


### Prefer string concatenation

Prefer string concatenation over template strings for simple cases.

!!! success "Yes"

    ```ts
    let url = "http://example.com/thing/" + thingId;
    ```

!!! failure "No"

    ```ts
    let url = `http://example.com/thing/${thingId}`;
    ```

String concatenation is often easier to read and understand, and doesn't introduce an additional string delimiter. Template strings can be used if multiple variables are being inserted.


### Use `let` for variable declaration

Prefer `let` over `const`, even in cases where the value is never re-assigned.

!!! success "Yes"

    ```ts
    let url = "http://example.com";
    ```

!!! failure "No"

    ```ts
    const url = "http://example.com";
    ```

The distinction between `let` and `const` isn't always clear to newer coders, and the inflexibility of `const` can lead to more errors as users are playing around with code they copy and pasted.

!!! note "Exception: File-level constants"
    File-level constants such as enums and schemas, should use const.
    ```ts
    const MaxItems = 100;
    const MySchema = sdk.makeObjectSchema(...);
    ```


### Avoid the ternary operator

Use conditional blocks instead.

!!! success "Yes"

    ```ts
    let foo = "bar";
    if (isThing) {
      foo = "baz";
    }
    ```

!!! failure "No"

    ```ts
    let foo = isThing ? "bar" : "baz";
    ```

The ternary operator isn't widely known among newer coders, and the syntax is very opaque if you haven't seen it before.


### Avoid the spread operator

Prefer a more concrete manipulation of objects, when feasible.

!!! success "Yes"

    ```ts
    let result = response.body;
    result.foo = "bar";
    return result;
    ```

!!! failure "No"

    ```ts
    return {
      ...response.body,
      foo: 'bar',
    }
    ```

The syntax may not be familiar to newer coders, and more explicit assignments can make it clearer what's going on.


### Always set the key and value

Even when the key and value are the same, always set both explicitly.

!!! success "Yes"

    ```ts
    context.fetcher.fetch({
      method: "GET",
      url: url,
    });
    ```

!!! failure "No"

    ```ts
    context.fetcher.fetch({
      method: "GET",
      url,
    });
    ```

The shorthand notation that allows you to omit the value can be confusing to newer coders, especially when they need to adapt the code to work with different variable names.


### Avoid destructuring

Prefer to pull values out of objects and arrays more explicitly.

!!! success "Yes"

    ```ts
    let items = response.body.items;
    let pageToken = response.body.pageToken;
    ```

!!! failure "No"

    ```ts
    let {items, pageToken} = response.body;
    ```

The destructuring syntax may not be familiar to newer coders, and it can easily be confused with creating an object or array.

!!! note "Exception: Parameters values"
    Destructuring can be used to separate out the parameters of a formula, such as in the `execute` function.
    ```ts
    execute: async function([width, height], context) {
      // ...
    }
    ```


### Always include `async` and `context` in formula execute methods

Even when a formula doesn't require them, always declare the `execute` function as `async` and add `context` parameter.

!!! success "Yes"

    ```ts
    execute: async ([param], context) => {
      return "Hello World!";
    },
    ```

!!! failure "No"

    ```ts
    execute: ([param]) => {
      return "Hello World!";
    },
    ```

This makes it easier to add in `fetcher` calls later without needing to understand asynchronous programming. While there is a slight performance impact to making a function `async` unnecessarily, and unused variables are discouraged, the benefits outweigh the costs for new users.


### Don't declare schemas inline

Even if a schema is only used in one formula, declare it separately.

!!! success "Yes"

    ```ts
    const MySchema = sdk.makeObjectSchema({ ... });
    connector.addFormula({
      // ...
      schema: MySchema,
    });
    ```

!!! failure "No"

    ```ts
    connector.addFormula({
      // ...
      schema: sdk.makeObjectSchema({ ... });
    });
    ```

A formula definition can already be quite long, and adding a schema can make it even harder to parse. Additionally, schemas are often reused in a plugin (a formula and a sync table, for instance) so it is a best practice to separate them earlier.


### Use UpperCamelCase for schema variables

Name schema constants using UpperCamelCase, like you would for a class.

!!! success "Yes"

    ```ts
    const MySchema = sdk.makeObjectSchema({ ... });
    ```

!!! failure "No"

    ```ts
    const mySchema = sdk.makeObjectSchema({ ... });
    ```

Although not technically a class, schemas are similar enough and should be treated similarly.


### Use the `function` keyword for most functions

Define functions using the `function` keyword in most cases.

!!! success "Yes"

    ```ts
    connector.addFormula({
      // ...
      execute: function([a, b], context) {
        // ...
      },
    });
    ```

!!! failure "No"

    ```ts
    connector.addFormula({
      // ...
      execute: ([a, b], context) => {
        // ...
      },
    });

    // Also no
    connector.addFormula({
      // ...
      execute([a, b], context) {
        // ...
      },
    });
    ```

The `function` keyword makes it very clear to readers that you are defining a function. The arrow function syntax is not as obvious for newer coders, and the latter syntax is another form of object shorthand notation which is discouraged.

!!! note "Exception: Function as parameters"
    Arrow functions are allowed for anonymous functions used as parameters, like those used in `Array.filter()`, etc.
    ```ts
    let completed = items.filter(item => item.isComplete);
    ```


### Formula key order

The order of keys in the formula declaration should be:

```{.ts no_lint}
connector.addFormula({
  name: ...,
  description: ...,
  parameters: ...,
  resultType: ...,
  // If required.
  schema: ...,
  items: ...,
  isAction: ...,
  // Anything else.
  execute: ...,
});
```


### Object schema key order

The order of keys in an object schema declaration should be:

```{.ts no_lint}
const MySchema = sdk.makeObjectSchema({
  properties: ...,
  displayProperty: ...,
  idProperty: ...,
  featuredProperties: ...,
  // If required.
  identity: ...,
  // Anything else.
});
```


### 80 character max line length

Limit lines of code to 80 characters. Horizontal space is limited in the Packs Editor side panel and in the Documentation, and lines more than 80 characters can lead to scroll or wrapping that makes it harder to read.


## Documenting Docs and Go differences

Connectors often behave differently in :superhuman-docs: Docs and :superhuman-go: Go, sometimes requiring separate notes, instructions, screenshots, etc.

A few conventions keep this consistent:

- **Lead with the shared behavior.** Start a section with an intro sentence or two covering what's common to both products, then describe only the differences. Pull any information that applies to both out of the product-specific blocks and into that intro.
- **Put :superhuman-go: Go first.** Whenever the two are presented together, in content tabs or a bulleted list, order Go ahead of Docs.
- **Label with the icon and short name.** Refer to the products as `:superhuman-go: Go` and `:superhuman-docs: Docs`, including in tab titles and list items.

Choose the format based on the shape of the difference.

### Large differences

When each product needs more than a sentence, has its own steps, or has its own screenshots, use content tabs. This is the default for anything substantial. Screenshots that only apply to one product belong inside that product's tab.

```
=== ":superhuman-go: Go"

    For formulas the agent fills in the parameter values automatically.
    ...

=== ":superhuman-docs: Docs"

    In the formula editor parameters are entered as comma-separated values.
    ...
```

### Small differences

When each product's difference fits in a single short sentence, use a bulleted list. Format each item as the icon, the bold short name, a spaced hyphen, and the text.

```
- **:superhuman-go: Go** - The timezone comes from the user's Superhuman account.
- **:superhuman-docs: Docs** - The timezone comes from the document.
```

### Available in only one product

When an entire page or section covers a feature that only works on one product, use the custom `docs` or `go` admonition. Place it at the top, and keep the body short.

```
!!! docs "Docs only"

    Cards are only supported in :superhuman-docs: Docs.
```

When a one-product feature is only a single section sitting among two-product content, prefer content tabs instead, with the unsupported product's tab noting just that it isn't supported.

### Partial support in one product

When a feature mostly works the same but has a limitation on one product, use the `go` or `docs` admonition titled "Limited in Go" or "Limited in Docs". Place it at the bottom of the section, after the shared explanation.

```
!!! go "Limited in Go"

    Row references don't resolve in Go the way they do in Docs.
```

### In the reference documentation

When a difference is a plain fact about a field or method, add a brief caveat to its TypeScript doc comment rather than the generated markdown. Keep it to a single sentence and use plain text without icon shortcodes, since it also appears in IDE hovers.


## Markdown formatting

### Keep each paragraph on one source line

Do not insert line breaks to wrap Markdown text. The renderer wraps it to fit the page.

!!! success "Yes"

    ```md
    Pack Studio lets you build a plugin in your browser without installing tools.
    ```

!!! failure "No"

    ```md
    Pack Studio lets you build a plugin in your browser
    without installing tools.
    ```


### Separate Markdown blocks with blank lines

Use two blank lines before a heading. Leave one blank line between paragraphs and around lists and code blocks to make the Markdown structure clear.

!!! success "Yes"

    ````md


    ## Install the SDK

    Install the SDK with npm:

    ```sh
    npm install --save @superhuman/plugins-sdk
    ```


    ## Configure authentication

    Add the account settings your plugin needs.
    ````

!!! failure "No"

    ````md
    ## Install the SDK
    Install the SDK with npm:
    ```sh
    npm install --save @superhuman/plugins-sdk
    ```
    ## Configure authentication
    Add the account settings your plugin needs.
    ````


### Label fenced code blocks

Add the language after the opening fence so readers can identify and render the code correctly. Use labels such as `ts`, `sh`, or `json`.

!!! success "Yes"

    ````md
    ```ts
    let greeting = "Hello";
    ```
    ````

!!! failure "No"

    ````md
    ```
    let greeting = "Hello";
    ```
    ````


### Use reference-style links

Prefer reference-style links. Put the link text in the paragraph and collect every link destination at the bottom of the page, so the prose stays readable and each URL is defined once.

The exception is a link to another section of the same page. Use an inline link with the heading's anchor.

!!! success "Yes"

    ```md
    Read the [Fetcher guide][fetcher] to learn how to send requests.

    See the [images](#images) section below for restrictions.


    [fetcher]: ../features/fetcher.md
    ```

!!! failure "No"

    ```md
    Read the [Fetcher guide](../features/fetcher.md) to learn how to send requests.

    See the [images][images] section below for restrictions.


    [images]: #images
    ```


## Terminology

### When to use plugin vs agent/connector

Use "plugin" for the unit a developer builds and uploads, or when discussing topics that are common to all plugins. Prefer agent or connector when in the corresponding sections of the documentation, or when discussing the item the user installs and uses.

!!! info "Allowed uses of \"Pack\""

    Keep "Pack" only in the places below, where the product, the code, or the history still uses it. Everywhere else, use the current term.

    - **Product UI labels** - Keep the label exactly as the product shows it, such as Pack Studio, Pack maker tools, Create Pack, Untitled Pack, the **Packs** menu, and the **Pack admin** permission.
    - **Code identifiers** - Keep names the SDK and API expose, such as `PackDefinition`, `PackDefinitionBuilder`, `newPack()`, `ToolType.Pack`, `PackVersionDefinition`, etc.
    - **Files** - The settings file stays `.coda-pack.json`.
    - **Package name** - Keep the previous package name `@codahq/packs-sdk` when you describe what to migrate from.
    - **Links and URLs** - Keep URL paths, such as `/packsAuth/oauth2/` and `/apis/v1/packs/`, as well as `pack.new` and link text that quotes a page title.
    - **Published names** - Keep the titles of videos, webinars, and blog posts, and the "Making Packs" community category.
    - **Legacy term** - Keep "Pack" in quotation marks when you explain that it is the former name, as in "Many of them use the legacy term "Pack"."
    - **History** - Keep the wording in blog posts, the changelog, and migration guides for earlier SDK versions. These describe what the reader had before.


[google_style]: https://developers.google.com/style
