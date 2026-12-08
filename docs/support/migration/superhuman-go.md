---
nav: Superhuman Go
description: Information on how to update an existing connector to work with Superhuman Go.
---

# Update your connectors to work with Superhuman Go

If you've already built a connector for Superhuman Docs, the good news is that it can also work in Superhuman Go.

{{screenshot("images/agent_upgrade.png", "A screenshot of the action confirmation UX.")}}

In the screenshot above, you can see a user accessing data from the [Weather connector][weather_pack], which hasn't had any code changes. The LLM knows all the formulas and actions in the connector, calls them as needed, and displays the results in a human-friendly way.

How well your connector works in :superhuman-go: Go can vary, so the main task is to test it there and update it as needed to ensure a great user experience.


## Recommended updates

There aren't strict requirements for your connector to work in :superhuman-go: Go, but there are common patterns. Below is a list of updates to consider.


### Remove doc-specific language

Connectors used to only run in :superhuman-docs: Docs, but now they can also run in :superhuman-go: Go. Update your connector to remove doc-specific language, including:

- Building block descriptions
    - "Syncs your tasks to your doc"
      {: .no}
    - "Sync your tasks"
      {: .yes}

- Parameter descriptions
    - "The time zone of your doc"
      {: .no}
    - "The current time zone"
      {: .yes}


### Add indexing to your sync tables

The data in your sync tables won't be available in :superhuman-go: Go unless you index them. You should set up indexing for sync tables that:

1. Have at least one free-text column (description, notes, body, etc.)
2. Have a link column

See the [Indexing guide][indexing] for more information on adding indexing features to your sync table, and the [Testing and monitoring][indexing_monitoring] section to verify it worked.


## Adding features for Superhuman Go only

During this process, you may need to adjust your connector to work better with the LLM. You'll want to avoid breaking the experience for existing users of your connector, and there are tactics to do so.


### Hidden formulas {: #hidden}

You can add a new formula just for the LLM to use by adding `isExperimental: true` to the definition. These won't be displayed to users in docs, but will be made available to the LLM to call.

```{.ts hl_lines="6-7"}
connector.addFormula({
  name: "GetWorkspaceId",
  description: "Gets the ID of the user's workspace.",
  parameters: [],
  resultType: sdk.ValueType.String,
  // Hide this in docs, but allow the LLM to use it.
  isExperimental: true,
  execute: async function (args, context) {
    // ...
  },
});
```


### LLM instructions

The LLM uses the formula and parameter descriptions to understand how to use them, but sometimes the LLM needs more information to call them reliably. You can provide an alternate description just for the LLM to use by setting the `instructions` field on the formula or parameter.

```{.ts hl_lines="4-9 15-19"}
connector.addFormula({
  name: "CreateContact",
  description: "Creates a new contact.",
  instructions: `
    Creates a new contact for a given customer.
    The contact should be an individual who works at the company.
    To save the contact information for the business as a whole, use the
    UpdateCustomer formula instead.
  `,
  parameters: [
    sdk.makeParameter({
      type: sdk.ParameterType.String,
      name: "name",
      description: "The name of the contact.",
      instructions: `
        The name of the contact.
        If available, provide the full name (first, middle, and last).
        Don't include prefixes and suffixes (Dr., Esq., etc.).
      `,
    }),
    // ...
  ],
  resultType: sdk.ValueType.String,
  execute: async function (args, context) {
    // ...
  },
});
```


### Alternate suggested parameter values

Since sync tables are limited to 10,000 rows in docs, you may have added parameters for limiting the scope of the sync, perhaps with a `suggestedValue` that populates a reasonable default. When used in Superhuman Go to [index data][indexing], however, the sync table can sync many more rows, and it would be better to use a different suggested value that includes a broader scope.

This can be done by setting the field [`ingestionSuggestedValue`][ingestionsuggestedvalue] on the parameter. This suggested value will only be used in the Superhuman Go setup UI.

```{.ts hl_lines="12"}
connector.addSyncTable({
  name: "Tickets",
  // ...
  formula: {
    // ...
    parameters: [
      sdk.makeParameter({
        type: sdk.ParameterType.DateArray,
        name: "created",
        description: "Include tickets created within the given time range.",
        suggestedValue: sdk.PrecannedDateRange.Last30Days,
        ingestionSuggestedValue: sdk.PrecannedDateRange.Last365Days,
      }),
    ],
    execute: async function (args, context) {
      // ...
    },
  },
});
```


### Source application detection

While uncommon, there may be times when you want to adjust the logic in your code depending on whether it's running in a doc or in Superhuman Go. You can do that by looking at the [InvocationSource][invocationsource] value in the [`context.invocationLocation.source`][source].

```ts
connector.addFormula({
  name: "SendEmail",
  // ...
  execute: async function (args, context) {
    // ...
    let emailFooter;
    let source = context.invocationLocation.source;
    switch (source) {
      case sdk.InvocationSource.Doc:
        emailFooter = "Sent from Superhuman Docs.";
        break;
      case sdk.InvocationSource.Go:
        emailFooter = "Sent from Superhuman Go.";
        break;
      default:
        throw new Error("Unknown invocation source: " + source);
    }
    // ...
  },
});
```


## Known limitations

Currently, some connector features don't work in Superhuman Go.

- [parameter `autocomplete`][autocomplete] - The LLM can't see the possible autocomplete values for a parameter. If the list of possible values is small, include them in the parameter description.
- [`vararg` parameters][vararg] - The LLM can't set `vararg` parameters. As a workaround, add a [hidden formula](#hidden) that uses a JSON string parameter instead.
- [`ConnectionRequirement.Optional`][connection_requirement_optional] - If user auth is defined, users will need to sign in before they can use the connector at all.
- [Two-way sync][two_way_sync] - Connectors can't edit records using two-way sync. As a workaround, add an [action formula][actions] that can update a record.


[indexing]: ../../connectors/features/sync-tables/indexing/index.md
[indexing_monitoring]: ../../connectors/features/sync-tables/indexing/index.md#testing-and-monitoring
[vararg]: ../../connectors/features/parameters/index.md#vararg
[two_way_sync]: ../../connectors/features/sync-tables/two-way.md
[actions]: ../../connectors/features/actions.md
[autocomplete]: ../../connectors/features/parameters/autocomplete.md
[connection_requirement_optional]: ../../reference/sdk/core/enumerations/ConnectionRequirement.md#optional
[weather_pack]: https://coda.io/packs/weather-1015
[invocationsource]: ../../reference/sdk/core/enumerations/InvocationSource.md
[source]: ../../reference/sdk/core/interfaces/InvocationLocation.md#source
[ingestionsuggestedvalue]: ../../reference/sdk/core/interfaces/ParamDef.md#ingestionsuggestedvalue
