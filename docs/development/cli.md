---
nav: Using the CLI
description: The CLI allows for local development, using libraries, and more.
---

# Using the command line interface

The web editor built into the Plugin Studio is quick and convenient, but as you work on larger or more complex plugins you may want to adopt a more traditional software development workflow. Building plugins on your local machine has some advantages:

- You can use your own code editing tools, such as Visual Studio Code.
- You can use your own version control system, such as GitHub.
- You can use popular [JavaScript libraries][libraries], such as those in NPM.
- You can write tests to ensure that you don't introduce bugs as you make changes.

<!-- cspell:disable-next-line -->
Local development is enabled through the plugins CLI, `shp` (short for **S**uper**h**uman **p**lugin, and pronounced like "ship"). It comes bundled with the Plugins SDK and makes it easy to build and manage plugins from the command line.


## Getting started

The easiest way to get started is to follow the tutorial [Get started on your local machine][quickstart_cli], which will walk you through the setup and basic usage of the CLI.

[View Tutorial][quickstart_cli]{ .md-button }


### Requirements {: #requirements}

The CLI requires that you have `node` and `npm` installed. We also recommend developing with TypeScript, in which case, make sure that you have TypeScript and `ts-node` installed.

The CLI makes use of the NPM package `isolated-vm` to provide emulation of the plugins execution environment. This package has its [own requirements][isolated_vm_requirements] that you may also need to install. If these requirements aren't met the SDK will still install, but `shp execute` will run plugins directly in Node instead of the emulated runtime.


### Installing {: #install}

The plugins CLI comes bundled with the Plugins SDK. There are a few options for how to install it.


#### Single-project install (recommended)

It's easier to manage dependencies and avoid version conflicts across projects if you create an npm project for your plugin and install the SDK and other dependencies locally.

Create a new project directory if you haven't already and initialize your project:

```sh
# Initialize npm and follow prompts.
npm init

# Install the Plugins SDK locally in your project
npm install --save @superhuman/plugins-sdk
```

You can now access the CLI within this directory, using the command `npx shp`.


#### Global install

Alternatively you can install the SDK globally and access the CLI everywhere:

```sh
npm install --global @superhuman/plugins-sdk
```

You can now access the CLI in any directory by typing the command `shp`.


### Create a plugin definition

Run `npx shp init` to initialize an empty project with the recommended settings and dependencies. To scaffold an agent instead of a connector, run `npx shp init --agent`.

[View command reference][cli_init]{ .md-button }


## Running code locally

!!! connector "Connectors only"

    This section applies only to connectors. Agents can't run locally. They only run after you upload them and install them on the server, and you can talk to an installed agent with [`shp agent chat`](#chat-with-an-agent).

Once published, your plugin functionality will be executed on the platform's servers after being invoked from a doc. During the development process, you can call your formulas directly from the command line, to simulate this process for rapid development. When you're nearing the end of authoring your plugin, you can upload your plugin and run it in production to verify it works as intended.

Running locally lets you invoke a single formula or sync and see the value or rows it returns.

### Running formulas

The plugins CLI helps you execute formulas, via the `shp execute` sub-command. You can run `shp execute --help` at any time to refresh yourself on usage. The syntax is:

```sh
npx shp execute path/to/index.ts <formula> [params..]
```

So for example, if your plugin definition was in `src/index.ts` and you wanted to call a function named "Hello" that takes one argument, you'd run:

```sh
npx shp execute src/index.ts Hello "World"
```

This will execute the formula and print the output to the terminal.

[View command reference][cli_execute]{ .md-button }


### Passing parameters

To pass parameters to a formula when using `shp execute`, include them as separate arguments after the formula name. Like with all Superhuman formulas, parameters are passed positionally.

```sh
npx shp execute src/index.ts MyFormula "one" "two" "three"
```

!!! tip "Wrap arguments in quotes"
    If your arguments have spaces or special characters in them, make sure to put them in quotation marks when specifying them on the command line.

The CLI will look at your plugin definition to determine the types of your parameters and will interpret your arguments accordingly. For example, if your formula takes a string and you pass `123` as an argument on the command line, it will know to interpret that as a string. But if your formula takes a number, it will interpret `123` as a number before executing the formula.

```sh
# String
npx shp execute src/index.ts MyFormula "Hello"
# Number
npx shp execute src/index.ts MyFormula "42"
# Boolean
npx shp execute src/index.ts MyFormula "true"
# Date
npx shp execute src/index.ts MyFormula "1955-11-12T22:04:00-08:00"
# Image
npx shp execute src/index.ts MyFormula "https://codahosted.io/..."
# HTML
npx shp execute src/index.ts MyFormula "Hello <b>World</b>"
```

To pass array parameters, use a single argument for the parameter separating the values by a comma. For example, the argument `[1, 2, 3]` should be passed as `"1,2,3"`.

```sh
# StringArray
npx shp execute src/index.ts MyFormula "apple,banana,carrot"
# NumberArray
npx shp execute src/index.ts MyFormula "1,1,2,3,5,8"
# BooleanArray
npx shp execute src/index.ts MyFormula "true,false,true"
# DateArray
npx shp execute src/index.ts MyFormula "1985-10-26,1955-11-12"
```

!!! warning "Can't escape commas"
    It currently isn't possible to escape commas in `StringArray` parameter values. To test your formula with arrays of strings containing commas you'll need to either [write a test case][testing] or [upload](#upload) it to the platform's servers and try it in a real doc.


### Running syncs

The above examples shows how to execute a regular plugin formula. Executing a sync is almost identical:

```sh
npx shp execute path/to/index.ts <sync name> [params..]
```

So for example, if you had a sync called "Items", that took a start date as a parameter, you would execute this as:

```sh
npx shp execute src/index.ts Items "2020-12-15"
```

This will execute your sync formula repeatedly until there are no more results, and print the output array of all result objects to the terminal. See the [Sync tables guide][sync_tables] for more information about how and why sync formulas are invoked repeatedly for paginated results.

To run a sync for a dynamic sync table, use the `--dynamicUrl` parameter to specify which URL to sync from.

```sh
npx shp execute src/index.ts Items --dynamicUrl=https://example.com/api/table
```

!!! info "Sync indexing isn't emulated"

    You can execute a sync table locally, but you can't emulate the indexing pipeline used by :superhuman-go: Go.



#### Two-way sync

For sync tables that support two-way sync, you can run the `executeUpdate` function by appending `:update` to the name of the sync table.

```sh
npx shp execute path/to/index.ts <sync name>:update [params..] [updates json]
```

In addition to passing parameter values you must also include the value of the `updates` array as a JSON string.

```sh
npx shp execute src/index.ts Items:update "2020-12-15" \
  '[{"previousValue":{}, "newValue": {}, "updatedFields": []}]'
```

Writing JSON on the command line can be a bit tricky however, so we recommend you author it in a file instead. The example below loads the value from `updates.json`, making sure to remove line breaks.

```sh
npx shp execute src/index.ts Items:update "2020-12-15" \
  "$(cat updates.json | tr '\n' ' ')"
```


### Running metadata functions

More complicated plugins may have a lot of code outside of the core `execute` function, used to generate metadata like parameter autocomplete values. You can run those functions using the CLI as well, using the same `execute` command and including additional information after the name of the formula or sync table.

For example, to execute the autocomplete function for the parameter "language" in the formula "Hello" you could run the following:

```sh
npx shp execute src/index.ts Hello:autocomplete:language
```

You can pass a value for the search string as the first argument after the formula name.

```sh
npx shp execute src/index.ts Hello:autocomplete:language "Eng"
```

In some cases the autocomplete function depends on the value of previous parameters. You can pass those parameter values as a JSON string in the second argument after the formula name. In this example, the parameter "greeting" depends on the value of the "language" parameter.

```sh
npx shp execute src/index.ts Hello:autocomplete:greeting \
  "" '{"language": "en"}'
```

A similar pattern is used to call a variety of metadata functions, as shown in the list below.

```sh
# Parameter autocomplete
npx shp execute path/to/index.ts \
  <formula name>:autocomplete:<paramName> [query] [params JSON]
npx shp execute path/to/index.ts \
  <sync name>:autocomplete:<paramName> [query] [params JSON]

# Dynamic sync tables
npx shp execute path/to/index.ts <sync name>:listDynamicUrls [parentUrl]
npx shp execute path/to/index.ts <sync name>:searchDynamicUrls [query]
npx shp execute path/to/index.ts <sync name>:getName
npx shp execute path/to/index.ts <sync name>:getDisplayUrl
npx shp execute path/to/index.ts <sync name>:getSchema [unused] [params JSON]

# Authentication
npx shp execute path/to/index.ts Auth:getConnectionName
npx shp execute path/to/index.ts Auth:postSetup:setEndpoint:<stepName>
```


## Debugging locally

When you run your plugin locally with `shp execute`, any output from `console.log()` and the other [supported logging methods][logging] is printed to the terminal.


### HTTP request logs

To see the raw HTTP requests and responses your plugin makes, use Node's built-in HTTP debug logs by setting the `NODE_DEBUG=http` environment variable. You can do this for a single execution by adding it before the command:

```sh
NODE_DEBUG=http npx shp execute index.ts Hello "World"
```


### Using a debugger

You can connect a JavaScript debugger to your plugin code, which lets you set breakpoints, examine variables, and step through your code line by line. It requires a bit more setup than logging values but is much more flexible.

By default the `shp execute` command runs your plugin code in a limited JavaScript VM that emulates the plugins runtime. This VM lacks debugging capability, so you must run your plugin with the `--vm=false` flag to execute it in Node.js directly.

For example, to use the debugger in the VS Code IDE follow these steps:

1.  Add a `debugger;` statement to your code where you want to add a breakpoint. Setting a breakpoint in the IDE itself (the red dot in the gutter to the left of the line) works in some environments, but has known issues in others.
1.  Open a **JavaScript Debug Terminal** (run **Debug: Create JavaScript Debug Terminal** from the command palette).
1.  Run the `npx shp execute` command passing in the flag `--vm=false`. For example:

    ```npx shp execute --vm=false index.ts Hello "Eric"```


## Authentication {: #authentication}

The SDK will help you set up authentication in your development environment so that you can execute plugin formulas with authentication applied to them. This allows you to run your code end-to-end including making fetcher requests to external APIs.

The `shp auth` utility is used to set up authentication for a plugin. Run `shp auth --help` at any time for a refresher on how to use the utility. Mostly, it's as simple as running

```sh
npx shp auth path/to/index.ts
```

The utility will inspect your plugin definition to see what kind of authentication you have defined, and then it will prompt you to provide in the console the necessary token(s) or other parameters required by your authorization type. The resulting credentials you provide will be stored in a file `.coda-credentials.json` in the same directory as your plugin definition.

!!! info "Local OAuth2 flow"
    If you are using `OAuth2` authentication, after you provide the client ID and secret it will launch an OAuth flow in your browser. This flow runs a temporary, local server at `http://localhost:3000/oauth` to handle the redirect. You will need to ensure that your client ID is configured to allow this redirect URL.

The credentials will be automatically applied to your fetch requests when you execute a plugin from the CLI or a test. For more information on using the fetcher in tests, see the [Integration tests][integration] section.

[View command reference][cli_auth]{ .md-button }


## Uploading plugins {: #upload}

All of the commands shown so far have only affected your local machine. To get the plugin running on the platform's servers you'll need to use some of the commands below.


### Registering an API token {: #register}

All of the plugin upload commands work with the Superhuman Docs API to upload your plugin, and hence require an API token to identify you as the user. Simply run this command, and you'll be given a link to the Account page to create an API token, which you can then paste in the terminal. Your API token will be saved in a hidden local file named `.coda.json` in your current directory, to be used with future commands.

```sh
npx shp register
```

[View command reference][cli_register]{ .md-button }


### Creating a new plugin

When you've implemented your plugin and are ready to upload it for the first time, you'll need to create a new plugin on the platform's servers to get assigned a plugin ID. Run this command just once for each plugin you create:

```sh
npx shp create path/to/index.ts
```

This will create a new empty plugin on the platform's servers. It will print out the url of the Plugin Studio page in the Superhuman Docs UI, and store the newly-assigned plugin ID in a hidden file `.coda-pack.json` in the same directory as your plugin definition. (This allows you to put multiple plugin definitions in the same repo, as long as they're in different directories.) The ID in this file will be used in subsequent CLI commands for managing your plugin.

This command accepts optional flags for specifying a name and description for the plugin. You can change those later, along with the other Go listing fields, using [`shp settings update`](#settings).

```sh
npx shp create src/index.ts --name "My plugin" \
  --description "My plugin description."
```

[View command reference][cli_create]{ .md-button }


### Uploading a plugin version

As you make changes to your plugin, when you're ready to upload them so that you can try them in a real doc, use this command to upload a new version of your plugin based on your latest code.

```sh
npx shp upload path/to/index.ts
```

Once uploaded, as an editor of the plugin, you'll be able to install this specific version of your plugin in any of your docs, without affecting the live release version of your plugin that other users may be using, giving you an opportunity to test out your latest changes in your docs before making them live to users.

<!-- TODO: Un-hide this text when notes are displayed somewhere.
This command accepts an optional flag where you can provide notes about the contents of the version, helping you track changes from version to version.

```sh
npx shp upload path/to/index.ts --notes "Added the formula MyNewFormula."
```
-->

!!! info
    At this time, this command will not upload your source code, only your compiled plugin. You will not see your source code in the web editor as you would if you had used the web code editor to compose your plugin.

[View command reference][cli_upload]{ .md-button }


### Creating a release

When you've tested a plugin version and want to make that version live for users of your plugin, create a release. The plugin version that you release will become the version that is used by new installations of your plugin, and existing installations will gradually be upgraded to this version.

```sh
npx shp release path/to/index.ts <optional-version> \
  --notes "<Description of the release>"
```

If you don't pass a version argument, and don't explicitly set a version in your plugin definition, you will be prompted to use the latest version. The version must always be greater than that of any of your previous releases.  Each release must include notes that describe the changes, which are shown the plugin listing page.

Alternatively, you can create releases from within the Plugin Studio.

[View command reference][cli_release]{ .md-button }


### Updating plugin settings {: #settings}

Use `shp settings` to read and update the listing fields shown in :superhuman-go: Go and the Superhuman Store. Listing fields for :superhuman-docs: Docs and the Coda Gallery are edited in Plugin Studio.

To see the current settings, run:

```sh
npx shp settings get path/to/index.ts
```

[View command reference][cli_settings_get]{ .md-button }

To change them, pass one or more flags to `shp settings update`. Before it applies the change, the command prints the current values and asks you to confirm. Pass `--yes` to skip that prompt.

```sh
npx shp settings update path/to/index.ts --name "My plugin" \
  --tagline "A short summary."
```

You can set the name, icon, images, tagline, description, where the plugin is available, support email, terms of service URL, and privacy policy URL.

[View command reference][cli_settings_update]{ .md-button }


#### Choosing which agents can use a connector {: #allowed-agents}

A new connector can be used by any agent. To limit it to specific agents, set an allowlist of their plugin IDs with `--allowedAgents`. The IDs you pass replace the whole list. Pass the flag with no IDs to block every agent.

```sh
npx shp settings update path/to/connector/index.ts --allowedAgents 1234 5678
```

To clear the allowlist and let every agent use the connector, pass `--allowAllAgents`. The same flags work on `shp create` if you want the restriction in place from the start.

The confirmation prompt warns you about two of these changes. Making a public connector private deletes the knowledge it has already synced, and that can't be undone. Clearing the allowlist makes the connector public, so every agent can use it. `--yes` skips the prompt, including that warning.

See [Private connectors][private_connectors] for how an allowlisted connector appears when someone installs an allowed agent.


## Work with agents

There are specific commands that work with agents only.


### Install an agent

Install the latest uploaded version of your agent into your account:

```sh
npx shp agent install index.ts
```

The command prints the agent instance ID and a settings URL, such as `https://go.superhuman.com/builder/<agentInstanceId>`. Open that page to connect the connectors your agent uses.

To install a different uploaded version, pass `--version`. After you change the agent's tools or triggers, reinstall it with `--reinstall`:

```sh
npx shp agent install index.ts --version 3
npx shp agent install index.ts --reinstall
```

In non-interactive environments, such as CI, pass `--yes` to skip the confirmation prompts.

[View command reference][cli_agent_install]{ .md-button }


### Chat with an agent

Send a prompt to the installed agent, and the command prints its reply:

```sh
npx shp agent chat index.ts "What can you do?"
```

If the agent isn't installed yet, the command fails and tells you to run `shp agent install` first. The command waits up to 120 seconds for a reply. Pass `--timeout` with a number of seconds to change that.

Consecutive prompts share one chat, so a follow-up can refer to earlier messages. The CLI saves the chat ID for your user in `~/.coda-agent-chats.json`, which keeps it out of your repo. A saved chat that has been idle for more than 24 hours isn't continued by default. Pass `--new` to start a fresh chat, or `--chatId` to continue a specific one:

```sh
npx shp agent chat index.ts --new "Start over"
npx shp agent chat index.ts --chatId <chatId> "Pick up where we left off"
```

[View command reference][cli_agent_chat]{ .md-button }


### View agent logs

Show recent logs for the installed agent:

```sh
npx shp agent logs index.ts
```

The logs cover your own sessions. They include each tool call the agent made, with its inputs and outputs. Add `--tail` to keep polling for new logs for up to five minutes, or `--session` to show a single session:

```sh
npx shp agent logs index.ts --tail
npx shp agent logs index.ts --session <sessionId>
```

For the requests a tool call made, check the connector logs described in [Logging][logging].

[View command reference][cli_agent_logs]{ .md-button }


## Recommended file structure

When using the CLI to build a plugin you can split your code into multiple files, which can be really useful for large or complex plugins. You can organize your code however you like, as long as there is a file (typically named `index.ts`) that exports the definition as `connector`, or as `agent` for an agent.

Superhuman engineers have built dozens of plugins over the years, and have settled on the recommended file structure below:

* `helpers.ts` - A place to define helper functions used by your plugin.
* `index.ts` - The core plugin definition, where all of the formulas, sync tables, and other building blocks are added.
* `schemas.ts` - A place to define the schemas (structured data types) used by your plugin.
* `types.ts` - A place to define TypeScript types for the data used by your plugin.

To see this pattern in action check out the [CLI example plugins][github_examples] on GitHub.


## When to use Plugin Studio

Although a lot of plugin management can be done through the CLI, there are still some tasks that require you to visit the Plugin Studio web interface. These include:

- Setting the authorization credentials.
- Setting rate limits.
- Editing the listing shown in :superhuman-docs: Docs and the Coda Gallery.

Use [`shp settings`](#settings) for the listing shown in :superhuman-go: Go and the Superhuman Store.


## Migrating from the web editor

It's possible to start development of a plugin in the Plugin Studio web editor and later migrate to using the CLI. For example, to take advantage of an NPM library, which isn't possible in the web editor.

To migrate, first make sure you have the [required software](#requirements) installed. Then create a new directory for the plugin, [install the SDK](#install), and [register an API token](#register). Finally run `shp clone` passing in the URL of the plugin.

```sh
npx shp clone "https://docs.superhuman.com/p/123456"
```

This will initialize the directory with the recommended settings and dependencies, download your existing plugin code into `index.ts`, and create a `.coda-pack.json` file that links them together.

[View command reference][cli_clone]{ .md-button }

!!! info "Link only"
    If you've already setup your local project and just need to link it to the existing plugin use the `shp link` command instead. It will create the `.coda-pack.json` file and nothing else.

    ```sh
    npx shp link . "https://docs.superhuman.com/p/123456"
    ```

    [View command reference][cli_link]{ .md-button }

The next time you run `shp upload` your plugin will be updated to use the local code. You can always get back to the previous code you wrote in the Plugin Studio by visiting the [**History** tab][versions_history].


[libraries]: libraries.md
[logging]: logging.md
[quickstart_cli]: ../connectors/tutorials/get-started/cli.md
[sync_tables]: ../connectors/features/sync-tables/index.md
[integration]: testing.md#integration
[isolated_vm_requirements]: https://github.com/laverdet/isolated-vm#requirements
[testing]: testing.md#local
[versions_history]: versions.md#history
[github_examples]: https://github.com/superhuman/plugins-examples
[private_connectors]: ../agents/features/tools.md#private-connectors
[cli_init]: ../reference/cli/index.md#init
[cli_execute]: ../reference/cli/index.md#execute
[cli_auth]: ../reference/cli/index.md#auth
[cli_register]: ../reference/cli/index.md#register
[cli_create]: ../reference/cli/index.md#create
[cli_upload]: ../reference/cli/index.md#upload
[cli_release]: ../reference/cli/index.md#release
[cli_settings_get]: ../reference/cli/index.md#settings-get
[cli_settings_update]: ../reference/cli/index.md#settings-update
[cli_clone]: ../reference/cli/index.md#clone
[cli_link]: ../reference/cli/index.md#link
[cli_agent_install]: ../reference/cli/index.md#agent-install
[cli_agent_chat]: ../reference/cli/index.md#agent-chat
[cli_agent_logs]: ../reference/cli/index.md#agent-logs
