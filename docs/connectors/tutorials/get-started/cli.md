---
nav: On your local machine
description: Build your first connector on your local machine using the CLI.
icon: octicons/terminal-16
---

# Get started on your local machine

Although it takes a little longer to get started, building connectors on your local machine has some advantages over the web-based editor:

- You can use your own code editing tools, such as [Visual Studio Code][vs_code].
- You can use your own version control system, such as [GitHub][github].
- You can use popular JavaScript libraries[^1], such as those in [NPM][npm].

[^1]: Not all libraries available on NPM are compatible with the Plugins SDK. See the [Using libraries][libraries] guide for more information.

Local development is enabled through the plugins CLI. Keep reading to learn how to install the CLI and use it to build a connector.


## Before you get started

Make sure you have `node` and `npm` available on your machine. These two tools often come bundled together, and more information on how to install them is available in the [npm docs][npm_install].

--8<-- "connectors/tutorials/get-started/.cli-before.md"


## Create a directory

Installing the SDK and creating a connector creates multiple files, so you'll want to make sure you are working in a clean directory.

```sh
mkdir my-plugin
cd my-plugin
```

## Initialize the connector

1. Initialize the project.

    ```sh
    npm init
    ```

1. Install the Plugins SDK.

    ```sh
    npm install --save @superhuman/plugins-sdk
    ```

    The Plugins SDK includes both the plugins CLI and the libraries and type definitions needed to build connectors.

1. Create the file structure for your connector.

    ```sh
    npx shp init
    ```

When it's complete you should see an `index.ts` file in your directory.


## Add code to the connector

Now that you've got the basic structure of a connector it's time to add some code. In this tutorial you'll be creating a simple "Hello World" connector with a single formula.

Replace the contents of `index.ts` with the following code, which adds a "Hello" formula:

=== "index.ts"
    ```ts
    --8<-- "samples/packs/hello_world/hello_world.ts"
    ```

Take a moment to read through the code and comments and get an understanding of how a formula is structured.


## Test the connector

--8<-- "connectors/tutorials/get-started/.cli-test.md"


--8<-- "connectors/tutorials/get-started/.cli.md"


[vs_code]: https://code.visualstudio.com/
[github]: https://github.com
[npm]: https://www.npmjs.com/
[libraries]: ../../../development/libraries.md
[npm_install]: https://docs.npmjs.com/downloading-and-installing-node-js-and-npm
[isolated_vm_requirements]: https://github.com/laverdet/isolated-vm#requirements
